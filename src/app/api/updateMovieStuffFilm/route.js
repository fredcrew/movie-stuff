// import { NextResponse } from "next/server";
// import connectDb from "../../../lib/dbConnect";
// import MovieStuffFilm from "@/models/movieStuffFilm";

// const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

// export async function GET() {
//   return NextResponse.json({ message: "success" }, { status: 200 });
// }

export default async function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({ message: "success" });
  } else {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ sdf: "defrg" });
  }
}

// export async function GET(req) {
//   const today = new Date();
//   const dayOfWeek = today.getDay();

//   // if (dayOfWeek !== 1) {
//   //   return NextResponse.json({ error: "Not a monday" }, { status: 400 });
//   // }

//   try {
//     await connectDb();

//     const trendingMoviesAPILink = "https://api.themoviedb.org/3/movie/popular";
//     const response = await fetch(`${trendingMoviesAPILink}?api_key=${apiKey}`);
//     const data = await response.json();

//     const mostPopularMovie = data.results[0];
//     if (!mostPopularMovie) {
//       return NextResponse.json(
//         { error: "No popular movie found." },
//         { status: 404 }
//       );
//     }

//     const result = await MovieStuffFilm.findOneAndUpdate(
//       {},
//       { mediaId: mostPopularMovie.id },
//       { upsert: true, new: true }
//     );

//     return NextResponse.json(
//       { message: "Successfully updated top film of the week.", film: result },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.error("Error in POST request:", error);
//     return NextResponse.json(
//       { error: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }
