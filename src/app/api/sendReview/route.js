// import { NextResponse } from "next/server";
// import jwt from "jsonwebtoken";
// import userRated from "../../../models/RatedFilmsModel";
// import connectDb from "../../../lib/dbConnect";
// const secret = process.env.JWT_SECRET;
// import filmModel from "../../../models/FilmDataModel";
// import mongoose from "mongoose";
// import { filmAttributes } from "@/Functions/FilmAttributes";
// const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

// async function fetchDetails(movieId, type) {
//   try {
//     const response = await fetch(
//       `https://api.themoviedb.org/3/${type}/${movieId}/credits?api_key=${apiKey}`
//     );
//     const data = await response.json();

//     if (!data?.crew) {
//       console.error(`Invalid data for movie ID ${movieId}`, data);
//       return { director: { name: null, profile_path: null } };
//     }

//     const directorMem =
//       data.crew.find((member) => member.job === "Director") ||
//       data.crew.find((member) => member.department === "Directing");

//     return {
//       director: {
//         name: directorMem?.name || null,
//         profile_path: directorMem?.profile_path || null,
//       },
//     };
//   } catch (error) {
//     console.error(`Error fetching details for movie ID ${movieId}:`, error);
//     return { director: { name: null, profile_path: null } };
//   }
// }

// async function checkCollection(mediaId, userRatings, existingCollections = []) {
//   try {
//     const movieResponse = await fetch(
//       `https://api.themoviedb.org/3/movie/${mediaId}?api_key=${apiKey}`
//     );
//     if (!movieResponse.ok) throw new Error("Failed to fetch movie data");

//     const movieData = await movieResponse.json();
//     if (!movieData.belongs_to_collection) return false;

//     const collectionId = movieData.belongs_to_collection.id;

//     if (
//       existingCollections.some(
//         (collection) => collection.collectionId === collectionId
//       )
//     ) {
//       return false;
//     }

//     const collectionResponse = await fetch(
//       `https://api.themoviedb.org/3/collection/${collectionId}?api_key=${apiKey}`
//     );
//     if (!collectionResponse.ok)
//       throw new Error("Failed to fetch collection data");

//     const collectionData = await collectionResponse.json();
//     const currentDate = new Date().toISOString().split("T")[0]; // Get current date in YYYY-MM-DD format

//     const movieIdsInCollection = new Set();
//     for (const movie of collectionData.parts) {
//       if (movie.release_date && movie.release_date <= currentDate) {
//         movieIdsInCollection.add(movie.id);
//       }
//     }

//     const userRatedIds = new Set(userRatings.map((movie) => movie.mediaId));
//     if ([...movieIdsInCollection].every((id) => userRatedIds.has(id))) {
//       return {
//         poster: collectionData.poster_path || collectionData.backdrop_path,
//         name: collectionData.name,
//         collectionId,
//       };
//     }
//     return false;
//   } catch (error) {
//     console.error("Error fetching collection:", error);
//     return false;
//   }
// }

// export async function POST(req) {
//   const session = await mongoose.startSession();
//   session.startTransaction();

//   try {
//     await connectDb();

//     const {
//       mediaId,
//       Acting,
//       Story,
//       Rating,
//       Review,
//       Descriptions,
//       MediaType,
//       PublicShare,
//       genres,
//       FriendsShare,
//       releaseDate,
//       runtime,
//       title,
//       posterPath,
//     } = await req.json();

//     const JWT = req.cookies.get("token")?.value;
//     if (!JWT) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }
//     const decodedToken = jwt.verify(JWT, secret);
//     const UserID = decodedToken.id;

//     let userReviewDocument = await userRated
//       .findOne({ UserId: UserID })
//       .session(session);

//     if (!userReviewDocument) {
//       const castDirector = await fetchDetails(mediaId, MediaType);

//       const director = castDirector.director;
//       const cast = castDirector.castMems;

//       userReviewDocument = new userRated({
//         UserId: UserID,
//         Reviews: [
//           {
//             mediaId,
//             Rating: Rating !== 0 ? Rating : null,
//             Acting: Acting !== 0 ? Acting : null,
//             Story: Story !== 0 ? Story : null,
//             Review,
//             Descriptions,
//             MediaType,
//             PublicShare,
//             FriendsShare,
//             Genres: genres,
//             cast,
//             director,
//             ReleaseDate: releaseDate,
//             Runtime: Number(runtime),
//             Title: title,
//             PosterPath: posterPath,
//           },
//         ],
//       });
//     } else {
//       var existingReviewIndex = userReviewDocument.Reviews.findIndex(
//         (review) => review.mediaId === Number(mediaId)
//       );

//       const collectionResult = await checkCollection(
//         mediaId,
//         userReviewDocument.Reviews,
//          userReviewDocument.Collections
//       );

//       if (collectionResult) {
//         userReviewDocument.Collections = userReviewDocument.Collections || [];
//         userReviewDocument.Collections.push(collectionResult);
//       }

//       const castDirector = await fetchDetails(mediaId, MediaType);

//       const director = castDirector.director;
//       const cast = castDirector.castMems;

//       const newReview = {
//         mediaId,
//         Rating: Rating !== 0 ? Rating : "",
//         Acting: Acting !== 0 ? Acting : "",
//         Story: Story !== 0 ? Story : "",
//         Review,
//         Descriptions,
//         MediaType,
//         PublicShare,
//         FriendsShare,
//         Genres: genres,
//         cast,
//         director,
//         ReleaseDate: releaseDate,
//         Runtime: Number(runtime),
//         Title: title,
//         PosterPath: posterPath,
//       };

//       if (existingReviewIndex > -1) {
//         userReviewDocument.Reviews[existingReviewIndex] = newReview;
//       } else {
//         userReviewDocument.Reviews.push(newReview);
//       }
//     }

//     await userReviewDocument.save({ session });

//     if (existingReviewIndex === -1) {
//       let film = await filmModel.findOne({ mediaId: mediaId }).session(session);

//       if (!film) {
//         const newFilmData = {
//           mediaId: Number(mediaId),
//           rating: {
//             score: parseFloat(Rating),
//             amount: Rating !== 0 ? 1 : 0,
//           },
//           story: {
//             score: parseFloat(Story),
//             amount: Story !== 0 ? 1 : 0,
//           },
//           acting: {
//             score: parseFloat(Acting),
//             amount: Acting !== 0 ? 1 : 0,
//           },
//           filmOrShow: MediaType,
//         };

//         if (Descriptions && Array.isArray(Descriptions)) {
//           Descriptions.forEach((description) => {
//             if (filmAttributes[description]) {
//               newFilmData[description] = 1;
//             }
//           });
//         }
//         const newFilm = new filmModel(newFilmData);
//         await newFilm.save({ session });
//       } else {
//         film.rating.score =
//           Rating !== 0
//             ? (film.rating.score * film.rating.amount + Rating) /
//               (film.rating.amount + 1)
//             : film.rating.score;

//         film.rating.amount =
//           Rating !== 0 ? film.rating.amount + 1 : film.rating.amount;

//         film.story.score =
//           Story !== 0
//             ? (film.story.score * film.story.amount + Story) /
//               (film.story.amount + 1)
//             : film.story.score;

//         film.story.amount =
//           Story !== 0 ? film.story.amount + 1 : film.story.amount;

//         film.acting.score =
//           Acting !== 0
//             ? (film.acting.score * film.acting.amount + Acting) /
//               (film.acting.amount + 1)
//             : film.acting.score;

//         film.acting.amount =
//           Acting !== 0 ? film.acting.amount + 1 : film.acting.amount;

//         if (Descriptions && Array.isArray(Descriptions)) {
//           Descriptions.forEach((description) => {
//             if (filmAttributes[description]) {
//               film[description] = film[description] + 1;
//             }
//           });
//         }

//         await film.save({ session });
//       }
//     }

//     await session.commitTransaction();

//     return NextResponse.json(
//       { message: "Review submitted successfully" },
//       { status: 201 }
//     );
//   } catch (error) {
//     await session.abortTransaction();
//     return NextResponse.json(
//       { error: "Internal server error" },
//       { status: 500 }
//     );
//   } finally {
//     session.endSession();
//   }
// }

import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import userRated from "../../../models/RatedFilmsModel";
import filmModel from "../../../models/FilmDataModel";
import connectDb from "../../../lib/dbConnect";
import { filmAttributes } from "@/Functions/FilmAttributes";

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

    const { id: UserID } = jwt.verify(JWT, secret);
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
      Descriptions: data.Descriptions,
      MediaType: data.MediaType,
      PublicShare: data.PublicShare,
      FriendsShare: data.FriendsShare,
      Genres: data.genres,
      cast: castDirector.castMems,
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
