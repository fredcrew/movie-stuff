import userRated from "../../../models/RatedFilmsModel";
import connectDb from "../../../lib/dbConnect";
import userModel from "@/models/userModel";
import { NextResponse } from "next/server";
import encryptDeterministic from "@/Functions/EncryptDeterministic";
import jwt from "jsonwebtoken";

const key = process.env.ENCRYPTION_KEY;
const secret = process.env.JWT_SECRET;
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

export async function GET(req) {
  if (req.method !== "GET") {
    return NextResponse.json(
      { message: "Method not allowed" },
      { status: 405 }
    );
  }

  const url = new URL(req.url);
  const user = url.searchParams.get("user");
  const page = parseInt(url.searchParams.get("page")) || 1;
  const limit = parseInt(url.searchParams.get("limit")) || 10;
  const filterType = url.searchParams.get("filterType") || "all";
  let selectedGenre = url.searchParams.get("selectedGenre") || "";
  const sortBy = url.searchParams.get("sortBy") || "default";
  const searchQuery = url.searchParams.get("search") || "";

  let JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const UserId = decodedToken.id;

  if (selectedGenre === "sci-fi") {
    selectedGenre = "Science Fiction";
  } else if (!selectedGenre) {
    selectedGenre = "all";
  }

  let isCurrentUser;

  try {
    await connectDb();

    const encryptedFriendUserName = encryptDeterministic(user, key);
    const userIDDocument = await userModel.findOne({
      UserNameCheck: encryptedFriendUserName,
    });

    if (!userIDDocument) {
      return NextResponse.json({ message: "No user found" }, { status: 404 });
    }

    const UserID = userIDDocument.id;

    if (UserId === UserID) {
      isCurrentUser = true;
    } else {
      isCurrentUser = false;
    }

    const userReviewDocument = await userRated.findOne({ UserId: UserID });

    if (!userReviewDocument) {
      return NextResponse.json({ response: "No Reviews Yet" }, { status: 201 });
    }
    var userFilms = userReviewDocument.Reviews;

    if (filterType !== "all") {
      userFilms = userFilms.filter((film) => film.MediaType === filterType);
    }

    const addTmdbToFilms = async (film) => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/${film.MediaType}/${film.mediaId}?api_key=${apiKey}`
        );
        const data = await response.json();

        return {
          Rating: film.Rating,
          Comments: film.Comments,
          FriendsShare: film.FriendsShare,
          PublicShare: film.PublicShare,
          Story: film.Story || "N/A",
          Acting: film.Acting || "N/A",
          Descriptions: film.Descriptions,
          Review: film.Review,
          UpdatedAt: film.updatedAt,
          mediaId: film.mediaId,
          name: data.name ? data.name : null,
          Title: data.title ? data.title : null,
          title: data.title ? data.title : data.name,
          poster: data.poster_path,
          vote_average: Math.round(data.vote_average * 10),
          genres: data.genres.map((genre) => genre.name),
        };
      } catch (error) {
        console.error("Error fetching film details:", error);
        return {
          ...film,
          title: "Film Title Unavailable",
          poster: null,
          vote_average: 0,
          genres: [],
        };
      }
    };

    userFilms = await Promise.all(userFilms.map(addTmdbToFilms));

    if (UserId !== UserID) {
      userFilms = userFilms.filter((film) => film.FriendsShare);
    }

    if (searchQuery) {
      userFilms = userFilms.filter((film) =>
        film.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    const normalizedSelectedGenre = selectedGenre.toLowerCase();

    if (normalizedSelectedGenre !== "all") {
      userFilms = userFilms.filter((film) => {
        return (
          film.genres &&
          film.genres.some(
            (genre) => genre.toLowerCase() === normalizedSelectedGenre
          )
        );
      });
    }

    if (sortBy === "lowest") {
      userFilms.sort((a, b) => Number(b.Rating) - Number(a.Rating));
    } else if (sortBy === "highest") {
      userFilms.sort((a, b) => Number(a.Rating) - Number(b.Rating));
    }

    if (sortBy === "highest") {
      userFilms.sort((a, b) => {
        const ratingA = Number(a.Rating) || 0;
        const ratingB = Number(b.Rating) || 0;
        return ratingB - ratingA;
      });
    } else if (sortBy === "lowest") {
      userFilms.sort((a, b) => {
        const ratingA = Number(a.Rating) || 0;
        const ratingB = Number(b.Rating) || 0;
        return ratingA - ratingB;
      });
    }

    const totalReviews = userFilms.length;
    const paginatedReviews = userFilms
      .reverse()
      .slice((page - 1) * limit, page * limit);

    return NextResponse.json(
      {
        response: paginatedReviews,
        totalReviews,
        totalPages: Math.ceil(totalReviews / limit),
        isCurrentUser,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}
