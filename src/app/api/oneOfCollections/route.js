// import { NextResponse } from "next/server";
// import userRated from "../../../models/RatedFilmsModel";
// import connectDb from "../../../lib/dbConnect";

// const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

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
//     const currentDate = new Date().toISOString().split("T")[0];

//     const movieIdsInCollection = collectionData.parts
//       .filter(
//         (movie) =>
//           movie.release_date &&
//           movie.release_date.trim() !== "" &&
//           movie.release_date <= currentDate
//       )
//       .map((movie) => movie.id);

//     if (movieIdsInCollection.length < 3) {
//       return false;
//     }

//     const userRatedIds = userRatings.map((movie) => movie.mediaId);

//     if (movieIdsInCollection.every((id) => userRatedIds.includes(id))) {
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

// export async function POST() {
//   try {
//     await connectDb();
//     const users = await userRated.find({});
//     if (!users.length) {
//       return NextResponse.json({ error: "No users found" }, { status: 404 });
//     }

//     let updatedUsers = false;

//     for (const user of users) {
//       let userUpdated = false;

//       for (const film of user.Reviews) {
//         if (film.MediaType !== "movie") continue;
//         const collectionResult = await checkCollection(
//           film.mediaId,
//           user.Reviews,
//           user.Collections
//         );

//         if (collectionResult) {
//           user.Collections = user.Collections || [];
//           user.Collections.push(collectionResult);
//           userUpdated = true;
//         }
//       }

//       if (userUpdated) {
//         await user.save();
//         updatedUsers = true;
//       }
//     }

//     return NextResponse.json(
//       {
//         message: updatedUsers
//           ? "Collections updated successfully"
//           : "No new collections found",
//       },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.error("Error processing collections:", error);
//     return NextResponse.json(
//       { error: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }
