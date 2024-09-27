import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import userRated from "../../../models/RatedFilmsModel";
import connectDb from "../../../lib/dbConnect";
import filmModel from "../../../models/FilmDataModel";

const secret = process.env.JWT_SECRET;

export async function POST(req) {
  try {
    await connectDb();

    const { reviews } = await req.json();

    if (!Array.isArray(reviews) && reviews.length <= 1) {
      return new Response("Invalid reviews format", { status: 400 });
    }

    const { mediaId, FriendsShare, PublicShare, title, posterPath } =
      reviews[reviews.length - 1];

    const seasonReviews = reviews.slice(0, reviews.length - 1);

    const JWT = req.cookies.get("token")?.value;
    if (!JWT) {
      return NextResponse.json(
        { error: "Unauthorized: No token provided" },
        { status: 401 }
      );
    }

    const decodedToken = jwt.verify(JWT, secret);
    const UserID = decodedToken.id;

    let userReviewDocument = await userRated.findOne({ UserId: UserID });

    if (!userReviewDocument) {
      userReviewDocument = new userRated({ UserId: UserID, Reviews: [] });
    }

    var existingReviewIndex = userReviewDocument.Reviews.findIndex(
      (review) => review.mediaId === Number(mediaId)
    );

    const newReview = {
      mediaId,
      SeasonReviews: seasonReviews,
      PublicShare,
      FriendsShare,
      Title: title,
      PosterPath: posterPath,
    };

    if (existingReviewIndex > -1) {
      userReviewDocument.Reviews[existingReviewIndex] = {
        ...userReviewDocument.Reviews[existingReviewIndex],
        ...newReview,
      };
    } else {
      userReviewDocument.Reviews.push(newReview);
    }

    await userReviewDocument.save();

    if (existingReviewIndex === -1) {
      let film = await filmModel.findOne({ mediaId: mediaId });

      if (!film) {
        const newFilmData = {
          mediaId: Number(mediaId),
          filmOrShow: "tv",
          SeasonReviews: seasonReviews.map((review) => ({
            Rating: review.Rating,
            Number: 1,
            seasonNumber: review.seasonNumber,
          })),
        };
        const newFilm = new filmModel(newFilmData);
        await newFilm.save();
      } else {
        if (film.SeasonReviews.length === 0) {
          seasonReviews.forEach((season) => {
            film.SeasonReviews.push({
              seasonNumber: season.seasonNumber,
              Rating: season.Rating,
              Number: 1,
            });
          });
        } else {
          seasonReviews.forEach((review) => {
            const matchingIndex = film.SeasonReviews.findIndex(
              (databaseReview) => {
                return databaseReview.seasonNumber === review.seasonNumber;
              }
            );

            if (matchingIndex === -1) {
              film.SeasonReviews.push({
                seasonNumber: review.seasonNumber,
                Rating: review.Rating,
                Number: 1,
              });
            } else {
              const existingSeason = film.SeasonReviews[matchingIndex];
              existingSeason.Number += 1;
              existingSeason.Rating =
                (existingSeason.Rating * (existingSeason.Number - 1) +
                  review.Rating) /
                existingSeason.Number;
            }
          });
        }
      }
    }

    await film.save();

    return NextResponse.json(
      { message: "Review submitted successfully" },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
