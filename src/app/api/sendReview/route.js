import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import userRated from "../../../models/RatedFilmsModel";
import connectDb from "../../../lib/dbConnect";
const secret = "jdfgJMNdfgFFG";
import filmModel from "../../../models/FilmDataModel";
import mongoose from "mongoose";

const filmAttributes = {
  EmotionalImpact: "Emotionally Impacting",
  VisuallyStunning: "Visually Stunning",
  ThoughtProvoking: "Thought Provoking",
  Stupid: "Stupid",
  Fun: "Fun",
  FeelGood: "Feel Good",
  Inspiring: "Inspiring",
  Intense: "Intense",
};

export async function POST(req) {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    await connectDb();

    const {
      mediaID,
      Acting,
      Story,
      Directing,
      Rating,
      Review,
      Descriptions,
      MediaType,
    } = await req.json();

    const JWT = req.cookies.get("token").value;
    const decodedToken = jwt.verify(JWT, secret);
    const UserID = decodedToken.id;

    let userReviewDocument = await userRated
      .findOne({ UserId: UserID })
      .session(session);

    if (!userReviewDocument) {
      userReviewDocument = new userRated({
        UserId: UserID,
        Reviews: [
          {
            mediaID,
            Rating,
            Acting,
            Story,
            Directing,
            Review,
            Descriptions,
            MediaType,
          },
        ],
      });
    } else {
      const existingReviewIndex = userReviewDocument.Reviews.findIndex(
        (review) => review.mediaID === mediaID
      );

      if (existingReviewIndex > -1) {
        userReviewDocument.Reviews[existingReviewIndex] = {
          mediaID,
          Rating,
          Acting,
          Story,
          Directing,
          Review,
          Descriptions,
          MediaType,
        };
      } else {
        userReviewDocument.Reviews.push({
          mediaID,
          Rating,
          Acting,
          Story,
          Directing,
          Review,
          Descriptions,
          MediaType,
        });
      }
    }

    console.log(userReviewDocument);

    await userReviewDocument.save({ session });

    let film = await filmModel.findOne({ mediaID: mediaID }).session(session);

    console.log(film);

    if (!film) {
      const newFilmData = {
        mediaID,
        Acting,
        Story,
        Directing,
        Rating,
        NumberReviews: 1,
        FilmOrShow: MediaType,
      };

      if (
        Descriptions &&
        Array.isArray(Descriptions) &&
        Descriptions.length > 0
      ) {
        Descriptions.forEach((description) => {
          if (filmAttributes[description] !== undefined) {
            newFilmData[description] = 1;
          }
        });
      }
      const newFilm = new filmModel(newFilmData);
      await newFilm.save({ session });
    } else {
      film.Acting =
        (parseFloat(film.Acting) * parseInt(film.NumberReviews) +
          parseFloat(Acting)) /
        (parseInt(film.NumberReviews) + 1);
      film.Story =
        (parseFloat(film.Story) * parseInt(film.NumberReviews) +
          parseFloat(Story)) /
        (parseInt(film.NumberReviews) + 1);
      film.Rating =
        (parseFloat(film.Rating) * parseInt(film.NumberReviews) +
          parseFloat(Rating)) /
        (parseInt(film.NumberReviews) + 1);
      film.Directing =
        (parseFloat(film.Directing) * parseInt(film.NumberReviews) +
          parseFloat(Directing)) /
        (parseInt(film.NumberReviews) + 1);
      film.NumberReviews = parseInt(film.NumberReviews) + 1;

      if (Descriptions && Array.isArray(Descriptions)) {
        Descriptions.forEach((description) => {
          if (filmAttributes[description] !== undefined) {
            if (film[description] === undefined) {
              film[description] = 1;
            } else {
              film[description] += 1;
            }
          }
        });
      }

      await film.save({ session });
    }

    await session.commitTransaction();
    session.endSession();

    return NextResponse.json(
      { message: "Review submitted successfully" },
      { status: 201 }
    );
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
