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
            Rating: Rating !== 0 ? Rating : "",
            Acting: Acting !== 0 ? Acting : "",
            Story: Story !== 0 ? Story : "",
            Directing: Directing !== 0 ? Directing : "",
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

      const newReview = {
        mediaID,
        Rating: Rating !== 0 ? Rating : "",
        Acting: Acting !== 0 ? Acting : "",
        Story: Story !== 0 ? Story : "",
        Directing: Directing !== 0 ? Directing : "",
        Review,
        Descriptions,
        MediaType,
      };

      if (existingReviewIndex > -1) {
        userReviewDocument.Reviews[existingReviewIndex] = newReview;
      } else {
        userReviewDocument.Reviews.push(newReview);
      }
    }

    await userReviewDocument.save({ session });

    let film = await filmModel.findOne({ mediaID: mediaID }).session(session);

    const newFilmData = {
      mediaID: mediaID,
      rating: {
        score: parseFloat(Rating.score) || 0,
        amount: parseInt(Rating.amount, 10) || 0,
      },
      story: {
        score: parseFloat(Story.score) || 0,
        amount: parseInt(Story.amount, 10) || 0,
      },
      directing: {
        score: parseFloat(Directing.score) || 0,
        amount: parseInt(Directing.amount, 10) || 0,
      },
      acting: {
        score: parseFloat(Acting.score) || 0,
        amount: parseInt(Acting.amount, 10) || 0,
      },
      filmOrShow: MediaType,
    };

    if (Descriptions && Array.isArray(Descriptions)) {
      Descriptions.forEach((description) => {
        if (filmAttributes[description] !== undefined) {
          newFilmData[description] = 1;
        }
      });
    }

    if (!film) {
      const newFilm = new filmModel(newFilmData);
      await newFilm.save({ session });
    } else {
      film.rating.score =
        (film.rating.score * film.rating.amount + newFilmData.rating.score) /
        (film.rating.amount + 1);
      film.rating.amount = (film.rating.amount || 0) + 1;

      film.story.score =
        (film.story.score * film.story.amount + newFilmData.story.score) /
        (film.story.amount + 1);
      film.story.amount = (film.story.amount || 0) + 1;

      film.directing.score =
        (film.directing.score * film.directing.amount +
          newFilmData.directing.score) /
        (film.directing.amount + 1);
      film.directing.amount = (film.directing.amount || 0) + 1;

      film.acting.score =
        (film.acting.score * film.acting.amount + newFilmData.acting.score) /
        (film.acting.amount + 1);
      film.acting.amount = (film.acting.amount || 0) + 1;

      // Update other attributes
      if (Descriptions && Array.isArray(Descriptions)) {
        Descriptions.forEach((description) => {
          if (filmAttributes[description] !== undefined) {
            film[description] = (film[description] || 0) + 1;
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
    console.error("Error:", error); // Debugging
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
