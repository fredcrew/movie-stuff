import { NextResponse } from "next/server";
import connectDb from "../../../lib/dbConnect";
import MoviestufFilm from "@/models/movieStuffFilm";

const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

export async function GET(req) {
  try {
    await connectDb();

    const topFilm = await MoviestufFilm.findOne({});
    if (!topFilm) {
      return NextResponse.json(
        { error: "No top film found." },
        { status: 404 }
      );
    }

    const movieLink = `https://api.themoviedb.org/3/movie/${topFilm.mediaId}`;
    const response = await fetch(`${movieLink}?api_key=${apiKey}`);
    const data = await response.json();

    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
