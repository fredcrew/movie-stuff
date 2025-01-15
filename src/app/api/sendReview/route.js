import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import userRated from "../../../models/RatedFilmsModel";
import connectDb from "../../../lib/dbConnect";
const secret = process.env.JWT_SECRET;
import filmModel from "../../../models/FilmDataModel";
import mongoose from "mongoose";
import { filmAttributes } from "@/Functions/FilmAttributes";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

async function fetchDetails(movieId, type) {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/${type}/${movieId}/credits?api_key=${apiKey}`
    );
    const data = await response.json();

    if (!data?.crew) {
      console.error(`Invalid data for movie ID ${movieId}`, data);
      return { director: { name: null, profile_path: null } };
    }

    const directorMem =
      data.crew.find((member) => member.job === "Director") ||
      data.crew.find((member) => member.department === "Directing");

    return {
      director: {
        name: directorMem?.name || null,
        profile_path: directorMem?.profile_path || null,
      },
    };
  } catch (error) {
    console.error(`Error fetching details for movie ID ${movieId}:`, error);
    return { director: { name: null, profile_path: null } };
  }
}

export async function POST(req) {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    await connectDb();

    const {
      mediaId,
      Acting,
      Story,
      Rating,
      Review,
      Descriptions,
      MediaType,
      PublicShare,
      genres,
      FriendsShare,
      releaseDate,
      runtime,
      title,
      posterPath,
    } = await req.json();

    const JWT = req.cookies.get("token").value;
    const decodedToken = jwt.verify(JWT, secret);
    const UserID = decodedToken.id;

    let userReviewDocument = await userRated
      .findOne({ UserId: UserID })
      .session(session);

    if (!userReviewDocument) {
      const castDirector = await fetchDetails(mediaId, MediaType);

      const director = castDirector.director;
      const cast = castDirector.castMems;

      userReviewDocument = new userRated({
        UserId: UserID,
        Reviews: [
          {
            mediaId,
            Rating: Rating !== 0 ? Rating : null,
            Acting: Acting !== 0 ? Acting : null,
            Story: Story !== 0 ? Story : null,
            Review,
            Descriptions,
            MediaType,
            PublicShare,
            FriendsShare,
            Genres: genres,
            cast,
            director,
            ReleaseDate: releaseDate,
            Runtime: Number(runtime),
            Title: title,
            PosterPath: posterPath,
          },
        ],
      });
    } else {
      var existingReviewIndex = userReviewDocument.Reviews.findIndex(
        (review) => review.mediaId === Number(mediaId)
      );

      const castDirector = await fetchDetails(mediaId, MediaType);

      const director = castDirector.director;
      const cast = castDirector.castMems;

      const newReview = {
        mediaId,
        Rating: Rating !== 0 ? Rating : "",
        Acting: Acting !== 0 ? Acting : "",
        Story: Story !== 0 ? Story : "",
        Review,
        Descriptions,
        MediaType,
        PublicShare,
        FriendsShare,
        Genres: genres,
        cast,
        director,
        ReleaseDate: releaseDate,
        Runtime: Number(runtime),
        Title: title,
        PosterPath: posterPath,
      };

      if (existingReviewIndex > -1) {
        userReviewDocument.Reviews[existingReviewIndex] = newReview;
      } else {
        userReviewDocument.Reviews.push(newReview);
      }
    }

    await userReviewDocument.save({ session });

    if (existingReviewIndex === -1) {
      let film = await filmModel.findOne({ mediaId: mediaId }).session(session);

      if (!film) {
        const newFilmData = {
          mediaId: Number(mediaId),
          rating: {
            score: parseFloat(Rating),
            amount: Rating !== 0 ? 1 : 0,
          },
          story: {
            score: parseFloat(Story),
            amount: Story !== 0 ? 1 : 0,
          },
          acting: {
            score: parseFloat(Acting),
            amount: Acting !== 0 ? 1 : 0,
          },
          filmOrShow: MediaType,
        };

        if (Descriptions && Array.isArray(Descriptions)) {
          Descriptions.forEach((description) => {
            if (filmAttributes[description]) {
              newFilmData[description] = 1;
            }
          });
        }
        const newFilm = new filmModel(newFilmData);
        await newFilm.save({ session });
      } else {
        film.rating.score =
          Rating !== 0
            ? (film.rating.score * film.rating.amount + Rating) /
              (film.rating.amount + 1)
            : film.rating.score;

        film.rating.amount =
          Rating !== 0 ? film.rating.amount + 1 : film.rating.amount;

        film.story.score =
          Story !== 0
            ? (film.story.score * film.story.amount + Story) /
              (film.story.amount + 1)
            : film.story.score;

        film.story.amount =
          Story !== 0 ? film.story.amount + 1 : film.story.amount;

        film.acting.score =
          Acting !== 0
            ? (film.acting.score * film.acting.amount + Acting) /
              (film.acting.amount + 1)
            : film.acting.score;

        film.acting.amount =
          Acting !== 0 ? film.acting.amount + 1 : film.acting.amount;

        if (Descriptions && Array.isArray(Descriptions)) {
          Descriptions.forEach((description) => {
            if (filmAttributes[description]) {
              film[description] = film[description] + 1;
            }
          });
        }

        await film.save({ session });
      }
    }

    await session.commitTransaction();

    return NextResponse.json(
      { message: "Review submitted successfully" },
      { status: 201 }
    );
  } catch (error) {
    await session.abortTransaction();
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  } finally {
    session.endSession();
  }
}
