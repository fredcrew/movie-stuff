import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import userRated from "../../../models/RatedFilmsModel";
import connectDb from "../../../lib/dbConnect";
const secret = "jdfgJMNdfgFFG";
import filmModel from "../../../models/FilmDataModel";
import mongoose from "mongoose";

const filmAttributes = {
  FeelGood: "Feel Good",
  Fun: "Fun",
  ThoughtProvoking: "Thought Provoking",
  EmotionallyImpacting: "Emotionally Impacting",
  Powerful: "Powerful",
  Gripping: "Gripping",
  Authentic: "Authentic",
  Moving: "Moving",
  Stupid: "Stupid",
  Quirky: "Quirky",
  Bizarre: "Bizarre",
  Suspenseful: "Suspenseful",
  Romantic: "Romantic",
  Dark: "Dark",
  Hilarious: "Hilarious",
  Intimate: "Intimate",
  ActionPacked: "Action-Packed",
};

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
      FriendsShare,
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
            mediaId,
            Rating: Rating !== 0 ? Rating : null,
            Acting: Acting !== 0 ? Acting : null,
            Story: Story !== 0 ? Story : null,
            Review,
            Descriptions,
            MediaType,
            PublicShare,
            FriendsShare,
          },
        ],
      });
    } else {
      const existingReviewIndex = userReviewDocument.Reviews.findIndex(
        (review) => review.mediaId === Number(mediaId)
      );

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
      };

      if (existingReviewIndex > -1) {
        userReviewDocument.Reviews[existingReviewIndex] = newReview;
      } else {
        userReviewDocument.Reviews.push(newReview);
      }
    }

    await userReviewDocument.save({ session });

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

    await session.commitTransaction();
    session.endSession();

    return NextResponse.json(
      { message: "Review submitted successfully" },
      { status: 201 }
    );
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error("Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
