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

    if (!film) {
      console.log(Directing);
      console.log(Descriptions);

      const newFilmData = {
        mediaID: mediaID,
        rating: {
          score: parseFloat(Rating),
          amount: Rating !== 0 ? 1 : 0,
        },
        story: {
          score: parseFloat(Story),
          amount: Story !== 0 ? 1 : 0,
        },
        directing: {
          score: parseFloat(Directing),
          amount: Directing !== 0 ? 1 : 0,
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

      film.directing.score =
        Directing !== 0
          ? (film.directing.score * film.directing.amount + Directing) /
            (film.directing.amount + 1)
          : film.directing.score;

      film.directing.amount =
        Directing !== 0 ? film.directing.amount + 1 : film.directing.amount;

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
