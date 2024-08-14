import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import userRated from "../../../models/RatedFilmsModel";
const secret = process.env.JWT_SECRET;
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

const genreNames = {
  28: "Action",
  12: "Adventure",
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
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

const genreIds = Object.fromEntries(
  Object.entries(genreNames).map(([id, name]) => [name, id])
);

function getMonday(date) {
  const day = date.getDay();
  const diff = date.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(date.setDate(diff)).setHours(0, 0, 0, 0);
}

function getPreviousMonday(date) {
  const monday = new Date(date);
  const previousMonday = getMonday(monday);
  const previousMondayDate = new Date(previousMonday);
  return previousMondayDate;
}

async function fetchFilmDetails(filmIds) {
  const filmPromises = filmIds.map(async (id) => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}`
      );
      if (!response.ok) {
        throw new Error(`Failed to fetch data for film ID ${id}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching data for film ID ${id}:`, error);
      return null;
    }
  });

  const filmsData = await Promise.all(filmPromises);
  return filmsData.filter((film) => film !== null);
}

async function fetchPersonalTopFilm(filmData) {
  let genres = [];
  let minRuntime = filmData[0].runtime;
  let maxRuntime = filmData[0].runtime;
  let minReleaseDate = filmData[0].release_date;
  let maxReleaseDate = filmData[0].release_date;

  filmData.forEach((film) => {
    if (film.runtime < minRuntime) {
      minRuntime = film.runtime;
    }

    if (film.runtime > maxRuntime) {
      maxRuntime = film.runtime;
    }

    const filmYear = Number(film.release_date.substring(0, 4));
    const minYear = Number(minReleaseDate.substring(0, 4));
    const maxYear = Number(maxReleaseDate.substring(0, 4));

    if (
      filmYear < minYear ||
      (filmYear === minYear && film.release_date < minReleaseDate)
    ) {
      minReleaseDate = film.release_date;
    }

    if (
      filmYear > maxYear ||
      (filmYear === maxYear && film.release_date > maxReleaseDate)
    ) {
      maxReleaseDate = film.release_date;
    }

    film.genres.forEach((genre) => {
      if (!genres.includes(genre.name)) {
        genres.push(genre.name);
      }
    });
  });

  const genreIdsArray = genres.slice(0, 3).map((genre) => genreIds[genre]);

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=${genreIdsArray.join(
        ","
      )}&with_runtime.gte=${minRuntime}&with_runtime.lte=${maxRuntime}&release_date.gte=${minReleaseDate}&release_date.lte=${maxReleaseDate}`
    );

    const data = await response.json();
    return data.results[0] || null;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function GET(req) {
  let JWT = req.cookies.get("token");

  if (!JWT) {
    return NextResponse.json({ error: "Invalid Token" }, { status: 401 });
  }

  JWT = JWT.value;

  try {
    await connectDb();
    const decodedToken = jwt.verify(JWT, secret);
    const UserId = decodedToken.id;

    const ratedFilms = await userRated.findOne({ UserId });

    if (ratedFilms) {
      const now = new Date();

      const previousMonday = getPreviousMonday(now);

      const rated = ratedFilms.Reviews.reverse().filter(
        (film) =>
          film.MediaType === "movie" &&
          new Date(film.updatedAt) < previousMonday
      );

      if (rated.length >= 4) {
        const latestRated = rated.slice(0, 4);
        const latestIDs = latestRated.map((film) => film.mediaId);

        const filmData = await fetchFilmDetails(latestIDs);
        const personalTopFilm = await fetchPersonalTopFilm(filmData);

        return NextResponse.json({ personalTopFilm }, { status: 200 });
      } else {
        return NextResponse.json(
          { error: "Not enough rated films." },
          { status: 401 }
        );
      }
    } else {
      return NextResponse.json(
        { error: "No rated films found for this user." },
        { status: 400 }
      );
    }
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return NextResponse.json({ error: "Invalid Token" }, { status: 401 });
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
