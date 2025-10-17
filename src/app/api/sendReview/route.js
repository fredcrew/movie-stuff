import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import userRated from "../../../models/RatedFilmsModel";
import filmModel from "../../../models/FilmDataModel";
import userModel from "@/models/userModel";
import connectDb from "../../../lib/dbConnect";
import { filmAttributes } from "@/Functions/FilmAttributes";
import { sendPushNotification } from "@/Functions/sendNotification";
import friendsModel from "../../../models/FriendsModel";
import cryptoJS from "crypto-js";
import watchListModel from "@/models/WatchListModel";
const key = process.env.ENCRYPTION_KEY;

const secret = process.env.JWT_SECRET;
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

    const director =
      data.crew.find((member) => member.job === "Director") ||
      data.crew.find((member) => member.department === "Directing");
    return {
      cast: data.cast.slice(0, 5).map((member) => ({
        name: member.name,
        profile_path: member.profile_path || null,
      })),
      director: {
        name: director?.name || null,
        profile_path: director?.profile_path || null,
      },
    };
  } catch (error) {
    console.error(`Error fetching details for movie ID ${movieId}:`, error);
    return { director: { name: null, profile_path: null } };
  }
}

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

export async function POST(req) {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    await connectDb();
    const data = await req.json();
    const JWT = req.cookies.get("token")?.value;
    if (!JWT)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const UserID = jwt.verify(JWT, secret);

    //find where tags are in data.tags and not userTags, then add those tags to userTags
    const userMod = await userModel.findById(UserID);
    if (!userMod) return;

    const userTags = userMod.tags || [];
    const newTagsToAddToUserModel = data.tags.filter(
      (item) => !userTags.includes(item)
    );

    userMod.tags.push(...newTagsToAddToUserModel);
    await userMod.save();

    let userReviewDocument = await userRated
      .findOne({ UserId: UserID })
      .session(session);

    const castDirector = await fetchDetails(data.mediaId, data.MediaType);
    const newReview = {
      mediaId: data.mediaId,
      Rating: data.Rating || null,
      Acting: data.Acting || null,
      Story: data.Story || null,
      Review: data.Review,
      tags: data.tags,
      Descriptions: data.Descriptions,
      MediaType: data.MediaType,
      PublicShare: data.PublicShare,
      FriendsShare: data.FriendsShare,
      Genres: data.genres,
      cast: castDirector.cast,
      director: castDirector.director,
      ReleaseDate: data.releaseDate,
      Runtime: Number(data.runtime),
      Title: data.title,
      PosterPath: data.posterPath,
    };

    if (!userReviewDocument) {
      userReviewDocument = new userRated({
        UserId: UserID,
        Reviews: [newReview],
      });
    } else {
      const existingReviewIndex = userReviewDocument.Reviews.findIndex(
        (review) => review.mediaId === Number(data.mediaId)
      );

      const collectionResult = await checkCollection(
        data.mediaId,
        userReviewDocument.Reviews,
        userReviewDocument.Collections
      );
      if (collectionResult) {
        userReviewDocument.Collections = userReviewDocument.Collections || [];
        userReviewDocument.Collections.push(collectionResult);
      }

      if (existingReviewIndex > -1) {
        userReviewDocument.Reviews[existingReviewIndex] = newReview;
      } else {
        userReviewDocument.Reviews.push(newReview);
      }
    }

    await userReviewDocument.save({ session });

    if (!userReviewDocument.Reviews.some((r) => r.mediaId === data.mediaId)) {
      let film = await filmModel
        .findOne({ mediaId: data.mediaId })
        .session(session);
      if (!film) {
        film = new filmModel({
          mediaId: Number(data.mediaId),
          rating: {
            score: parseFloat(data.Rating) || 0,
            amount: data.Rating ? 1 : 0,
          },
          story: {
            score: parseFloat(data.Story) || 0,
            amount: data.Story ? 1 : 0,
          },
          acting: {
            score: parseFloat(data.Acting) || 0,
            amount: data.Acting ? 1 : 0,
          },
          filmOrShow: data.MediaType,
          ...Object.fromEntries(
            (data.Descriptions || []).map((desc) => [
              desc,
              filmAttributes[desc] ? 1 : 0,
            ])
          ),
        });
      } else {
        ["rating", "story", "acting"].forEach((category) => {
          if (data[category]) {
            film[category].score =
              (film[category].score * film[category].amount + data[category]) /
              (film[category].amount + 1);
            film[category].amount += 1;
          }
        });

        (data.Descriptions || []).forEach((desc) => {
          if (filmAttributes[desc]) film[desc] = (film[desc] || 0) + 1;
        });
      }
      await film.save({ session });
    }

    //notification stuff
    const sender = await userModel.findById(UserID);

    const senderUserName = cryptoJS.AES.decrypt(sender.UserName, key).toString(
      cryptoJS.enc.Utf8
    );

    const senderFriendsDoc = await friendsModel.findOne({ UserID });

    if (senderFriendsDoc && senderFriendsDoc.FriendsList.length > 0) {
      const friendIDs = senderFriendsDoc.FriendsList.map((f) =>
        f.FriendID.toString()
      );

      for (const friendID of friendIDs) {
        const friendUser = await userModel.findById(friendID);

        if (friendUser?.PushTokens?.length > 0) {
          const tokens = friendUser.PushTokens.map((t) => t.Pushtoken);

          const getStarRating = (rating) => {
            if (!rating || rating === 0) return "";
            const filled = "⭐️".repeat(Math.floor(rating));
            const half = rating % 1 >= 0.5 ? "✴️" : "";
            const empty = "☆".repeat(5 - Math.ceil(rating));
            return filled + half + empty;
          };

          let review = data.Review;

          const getNotificationBody = () => {
            const stars = getStarRating(data.Rating);
            if (review?.trim()) {
              const snippet =
                review.length > 80
                  ? review.slice(0, 80).trim() + "..."
                  : review;
              return `${stars} — “${snippet}”`;
            } else if (data.Rating) {
              return `${stars} — Tap to see what they thought.`;
            } else {
              return `Check out what they thought about it.`;
            }
          };

          const title1 = `🎬 ${senderUserName} reviewed *${data.title}*!`;
          const body = getNotificationBody();

          await Promise.all(
            tokens.map((token) => sendPushNotification(token, body, title1))
          );
        }
      }
    }

    await watchListModel.updateOne(
      { UserID },
      { $pull: { "WatchLists.$[].media": { mediaId: Number(data.mediaId) } } },
      { session }
    );

    await session.commitTransaction();

    return NextResponse.json(
      { message: "Review submitted successfully" },
      { status: 201 }
    );
  } catch (error) {
    await session.abortTransaction();
    console.error("Transaction error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  } finally {
    session.endSession();
  }
}
