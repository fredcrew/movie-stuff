import connectDb from "@/lib/dbConnect";
import { NextResponse } from "next/server";
import userModel from "@/models/userModel";
import userRated from "@/models/RatedFilmsModel";
import jwt from "jsonwebtoken";
const secret = process.env.JWT_SECRET;
import cryptoJS from "crypto-js";
import getProfilePictureUrl from "@/Functions/profilePicture";
const key = process.env.ENCRYPTION_KEY;

const genreNames = {
  28: "Action",
  12: "Advent",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
  10759: "Action & Advent",
  10762: "Kids",
  10763: "News",
  10764: "Reality",
  10765: "Sci-Fi & Fantasy",
  10766: "Soap",
  10767: "Talk",
  10768: "War & Politics",
};

function getTopDirectorsAndCast(ratedModel) {
  const directorCount = {};
  const castCount = {};

  ratedModel.forEach((review) => {
    const { director, cast, PosterPath } = review;

    if (director?.name) {
      if (!directorCount[director.name]) {
        directorCount[director.name] = {
          name: director.name,
          count: 0,
          posterPaths: [],
          profile_path: director.profile_path || null,
        };
      }
      directorCount[director.name].count += 1;
      directorCount[director.name].posterPaths.push(PosterPath);
    }

    if (cast && Array.isArray(cast)) {
      cast.forEach((member) => {
        if (member?.name) {
          if (!castCount[member.name]) {
            castCount[member.name] = {
              name: member.name,
              count: 0,
              posterPaths: [],
              profile_path: member.profile_path || null,
            };
          }
          castCount[member.name].count += 1;
          castCount[member.name].posterPaths.push(PosterPath);
        }
      });
    }
  });

  const topDirectors = Object.values(directorCount)
    .sort((a, b) => b.count - a.count)
    .slice(0, 12);

  const topCast = Object.values(castCount)
    .sort((a, b) => b.count - a.count)
    .slice(0, 12);

  return {
    topDirectors,
    topCast,
  };
}

function getWatchedByYear(ratedModel) {
  const byYear = {};
  const currentYear = new Date().getFullYear();
  let countThisYear = 0;

  const reversed = [...ratedModel].reverse();

  reversed.forEach((review) => {
    if (review.updatedAt) {
      const year = new Date(review.updatedAt).getFullYear();
      if (!byYear[year]) byYear[year] = 0;
      byYear[year] += 1;
    }
  });

  for (let review of reversed) {
    const year = new Date(review.updatedAt).getFullYear();
    if (year === currentYear) {
      countThisYear += 1;
    } else {
      break;
    }
  }

  const sortedByYear = Object.entries(byYear)
    .map(([year, count]) => ({ year: parseInt(year, 10), count }))
    .sort((a, b) => b.year - a.year);

  return {
    sortedByYear,
    countThisYear,
  };
}

function getWatchedByMonth(ratedModel) {
  const monthCounts = Array(12).fill(0);

  ratedModel.forEach((review) => {
    if (review.updatedAt) {
      const month = new Date(review.updatedAt).getMonth();
      monthCounts[month] += 1;
    }
  });

  return monthCounts.map((count, index) => ({
    month: new Date(0, index).toLocaleString("default", { month: "long" }),
    count,
  }));
}

function getAveragePerWeek(ratedModel) {
  if (!ratedModel || ratedModel.length === 0) {
    return 0;
  }

  const dates = ratedModel
    .map((review) => new Date(review.updatedAt))
    .filter((date) => !isNaN(date));

  if (dates.length === 0) {
    return 0;
  }

  const minDate = new Date(Math.min(...dates));
  const maxDate = new Date(Math.max(...dates));

  const timeDiff = maxDate - minDate;
  const weeks = timeDiff / (1000 * 60 * 60 * 24 * 7);

  return weeks > 0 ? ratedModel.length / weeks : ratedModel.length;
}

function getWatchedByWeek(ratedModel) {
  if (!ratedModel || ratedModel.length === 0) {
    return [];
  }

  const dates = ratedModel
    .map((review) => new Date(review.updatedAt))
    .filter((date) => !isNaN(date))
    .sort((a, b) => a - b);

  if (dates.length === 0) {
    return [];
  }

  const startDate = new Date(dates[0]);
  const endDate = new Date(dates[dates.length - 1]);

  const getStartOfWeek = (date) => {
    const day = date.getDay();
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() - day);
  };

  let currentWeekStart = getStartOfWeek(startDate);
  const weekData = [];

  while (currentWeekStart <= endDate) {
    const nextWeekStart = new Date(
      currentWeekStart.getFullYear(),
      currentWeekStart.getMonth(),
      currentWeekStart.getDate() + 7
    );

    const count = dates.filter(
      (date) => date >= currentWeekStart && date < nextWeekStart
    ).length;

    weekData.push({
      week: `${currentWeekStart.toLocaleDateString()} - ${nextWeekStart
        .toLocaleDateString()
        .replace(/^.*\//, "")}`,
      count,
    });

    currentWeekStart = nextWeekStart;
  }

  return weekData;
}

function getMostWatchedGenres(ratedModel) {
  const genreCount = {};

  ratedModel.forEach((review) => {
    if (review.Genres && Array.isArray(review.Genres)) {
      review.Genres.forEach((genre) => {
        if (!genreCount[genre]) {
          genreCount[genre] = 0;
        }
        genreCount[genre] += 1;
      });
    }
  });

  return Object.entries(genreCount)
    .map(([genre, count]) => ({ genre: genreNames[genre], count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 15);
}

function getHighestRatedGenres(ratedModel) {
  const genreRatings = {};
  const genreCounts = {};

  ratedModel.forEach((review) => {
    if (review.Genres && Array.isArray(review.Genres) && review.Rating) {
      review.Genres.forEach((genre) => {
        if (!genreRatings[genre]) {
          genreRatings[genre] = 0;
          genreCounts[genre] = 0;
        }
        genreRatings[genre] += review.Rating;
        genreCounts[genre] += 1;
      });
    }
  });

  const averageRatings = Object.keys(genreRatings).map((genre) => ({
    genre: genreNames[genre],
    averageRating: genreRatings[genre] / genreCounts[genre],
  }));

  return averageRatings
    .sort((a, b) => b.averageRating - a.averageRating)
    .slice(0, 15);
}

function getByReleaseYear(ratedModel) {
  const releaseYearCount = {};

  // Fill the releaseYearCount with actual counts
  ratedModel.forEach((review) => {
    if (review.ReleaseDate) {
      const year = new Date(review.ReleaseDate).getFullYear();

      if (year) {
        if (!releaseYearCount[year]) {
          releaseYearCount[year] = 0;
        }
        releaseYearCount[year] += 1;
      }
    }
  });

  // Determine the range of years to cover all years starting from the earliest release date
  const years = Object.keys(releaseYearCount).map((year) => parseInt(year, 10));
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);

  // Fill in years with zero counts if they are not in releaseYearCount
  for (let year = minYear; year <= maxYear; year++) {
    if (!releaseYearCount[year]) {
      releaseYearCount[year] = 0;
    }
  }

  // Convert to sorted array format
  const sortedByReleaseYear = Object.entries(releaseYearCount)
    .map(([year, count]) => ({ year: parseInt(year, 10), count }))
    .sort((a, b) => a.year - b.year);

  return sortedByReleaseYear;
}

export async function GET(req) {
  const JWT = req.cookies.get("token")?.value;

  if (!JWT) {
    return NextResponse.json({ error: "No token provided" }, { status: 400 });
  }

  try {
    const decodedToken = jwt.verify(JWT, secret);
    const UserID = decodedToken.id;

    await connectDb();

    const user1 = await userModel.findById(UserID);

    if (!user1) {
      return NextResponse.json({ error: "No user found" }, { status: 404 });
    }

    let profilePictureUrl = await getProfilePictureUrl(
      user1.UserName,
      user1.ProfilePicture
    );

    const firstName = cryptoJS.AES.decrypt(user1.FirstName, key).toString(
      cryptoJS.enc.Utf8
    );

    const lastName = cryptoJS.AES.decrypt(user1.LastName, key).toString(
      cryptoJS.enc.Utf8
    );

    const user = { firstName, lastName, ProfilePicture: profilePictureUrl };

    const ratedModel = await userRated.findOne({ UserId: user1._id });

    if (!ratedModel) {
      return NextResponse.json(
        { error: "No ratings found for this user" },
        { status: 404 }
      );
    }

    const topPeople = getTopDirectorsAndCast(ratedModel.Reviews);
    const byYear = getWatchedByYear(ratedModel.Reviews);
    const byMonth = getWatchedByMonth(ratedModel.Reviews);
    const total = ratedModel.Reviews.length;
    const averageWeek = getAveragePerWeek(ratedModel.Reviews);
    const byWeek = getWatchedByWeek(ratedModel.Reviews);
    const mostWGenres = getMostWatchedGenres(ratedModel.Reviews);
    const mostHighRatedGenres = getHighestRatedGenres(ratedModel.Reviews);
    const byReleaseYear = getByReleaseYear(ratedModel.Reviews);

    return NextResponse.json(
      {
        topPeople,
        byYear,
        byMonth,
        user,
        total,
        averageWeek,
        byWeek,
        mostWGenres,
        mostHighRatedGenres,
        byReleaseYear,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching stats:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
