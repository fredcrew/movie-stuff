import { NextResponse } from "next/server";
import userRated from "../../../models/RatedFilmsModel";
import userModel from "@/models/userModel";
import connectDb from "../../../lib/dbConnect";
import jwt from "jsonwebtoken";
const secret = process.env.JWT_SECRET;
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
import filmModel from "../../../models/FilmDataModel";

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

const fetchFilm = async (reviewData) => {
  const searchRes = await fetch(
    `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
      reviewData.Name
    )}&api_key=${apiKey}`
  );

  const searchData = await searchRes.json();
  const film = searchData.results?.[0];

  if (!film) return null;

  const [detailRes, creditsRes] = await Promise.all([
    fetch(`https://api.themoviedb.org/3/movie/${film.id}?api_key=${apiKey}`),
    fetch(
      `https://api.themoviedb.org/3/movie/${film.id}/credits?api_key=${apiKey}`
    ),
  ]);

  const detailData = await detailRes.json();
  const creditData = await creditsRes.json();

  const director =
    creditData.crew.find((member) => member.job === "Director") ||
    creditData.crew.find((member) => member.department === "Directing");

  const review = {
    mediaId: film.id,
    Rating: Number(reviewData.Rating),
    Acting: null,
    Story: null,
    Review: reviewData.Review || "",
    tags: reviewData.Tags
      ? reviewData.Tags.split(",")
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean)
      : [],
    FriendsShare: true,
    PublicShare: false,
    Descriptions: [],
    Title: film.title,
    PosterPath: film.poster_path || null,
    Genres: film.genre_ids.map((id) => genreNames[id] || "Other"),
    ReleaseDate: reviewData.Year,
    Runtime: Number(detailData.runtime) || null,
    cast:
      creditData.cast?.slice(0, 5).map((m) => ({
        name: m.name,
        profile_path: m.profile_path || null,
      })) || [],
    director: {
      name: director?.name || null,
      profile_path: director?.profile_path || null,
    },
    MediaType: "movie",
    updatedAt: new Date(reviewData["Watched Date"]),
  };

  return review;
};

async function checkCollection(mediaId, userRatings, existingCollections = []) {
  try {
    const movieResponse = await fetch(
      `https://api.themoviedb.org/3/movie/${mediaId}?api_key=${apiKey}`
    );
    if (!movieResponse.ok) throw new Error("Failed to fetch movie data");

    const movieData = await movieResponse.json();
    if (!movieData.belongs_to_collection) return false;

    const collectionId = movieData.belongs_to_collection.id;

    if (
      existingCollections.some(
        (collection) => collection.collectionId === collectionId
      )
    ) {
      return false;
    }

    const collectionResponse = await fetch(
      `https://api.themoviedb.org/3/collection/${collectionId}?api_key=${apiKey}`
    );
    if (!collectionResponse.ok)
      throw new Error("Failed to fetch collection data");

    const collectionData = await collectionResponse.json();
    const currentDate = new Date().toISOString().split("T")[0];

    const movieIdsInCollection = collectionData.parts
      .filter(
        (movie) =>
          movie.release_date &&
          movie.release_date.trim() !== "" &&
          movie.release_date <= currentDate
      )
      .map((movie) => movie.id);

    if (movieIdsInCollection.length < 3) {
      return false;
    }

    const userRatedIds = userRatings.map((movie) => movie.mediaId);

    if (movieIdsInCollection.every((id) => userRatedIds.includes(id))) {
      return {
        poster: collectionData.poster_path || collectionData.backdrop_path,
        name: collectionData.name,
        collectionId,
      };
    }

    return false;
  } catch (error) {
    console.error("Error fetching collection:", error);
    return false;
  }
}

//
//
//
//
//
//
//
//
//
//
export async function POST(req) {
  try {
    await connectDb();

    const JWT = req.cookies.get("token")?.value;
    if (!JWT)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const decodedToken = jwt.verify(JWT, secret);
    const UserId = decodedToken.id;

    const userRatedMod = await userRated.findOne({ UserId });
    const userMod = await userModel.findById(UserId);

    if (!userRatedMod || !userMod) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const json = await req.json();
    let data = json.parsedData;

    data.pop();

    const existingTitles = new Set(
      userRatedMod.Reviews.map((r) => r.Title?.toLowerCase().trim())
    );

    const newReviews = data.filter(
      (review) => !existingTitles.has(review.Name?.toLowerCase().trim())
    );

    const results = await Promise.all(
      newReviews.map((review) => fetchFilm(review))
    );

    const validReviews = results.filter(Boolean);

    await Promise.all(
      validReviews.map(async (review) => {
        let film = await filmModel.findOne({ mediaId: review.mediaId });

        const hasRating = review.Rating && !isNaN(parseFloat(review.Rating));

        if (!film) {
          film = new filmModel({
            mediaId: Number(review.mediaId),
            rating: {
              score: hasRating ? parseFloat(review.Rating) : 0,
              amount: hasRating ? 1 : 0,
            },
            filmOrShow: "movie",
          });
        } else if (hasRating) {
          film.rating.score =
            (film.rating.score * film.rating.amount +
              parseFloat(review.Rating)) /
            (film.rating.amount + 1);
          film.rating.amount += 1;
        }

        // await film.save();
      })
    );

    userRatedMod.Reviews.push(...validReviews);

    userRatedMod.Collections = userRatedMod.Collections || [];

    for (const review of validReviews) {
      const collectionResult = await checkCollection(
        review.mediaId,
        userRatedMod.Reviews,
        userRatedMod.Collections
      );
      if (collectionResult) {
        userRatedMod.Collections.push(collectionResult);
      }
    }

    let uniqueTags = [];
    newReviews.forEach((review) => {
      const reviewTags = review.Tags?.split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);
      if (reviewTags) {
        reviewTags.forEach((tag) => {
          if (!uniqueTags.includes(tag)) {
            uniqueTags.push(tag);
          }
        });
      }
    });

    userMod.tags = userMod.tags || [];
    uniqueTags.forEach((tag) => {
      if (!userMod.tags.includes(tag)) {
        userMod.tags.push(tag);
      }
    });

    // await userRatedMod.save();
    // await userMod.save();

    return NextResponse.json({ success: true, results }, { status: 200 });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
