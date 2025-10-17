import { NextResponse } from "next/server";
import connectDb from "../../../lib/dbConnect";
import userModel from "../../../models/userModel";
import jwt from "jsonwebtoken";

const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const secret = process.env.JWT_SECRET;

export async function GET(req) {
  let token = req.cookies.get("token");

  if (!token) {
    return NextResponse.json(
      { message: "Token not provided" },
      { status: 401 }
    );
  }

  token = token.value;

  try {
    await connectDb();

    const decodedToken = jwt.verify(token, secret);
    const id = decodedToken.id;

    const user = await userModel.findById(id);

    const film = user.personalTopFilm;

    if (!film) {
      return NextResponse.json(
        { error: "No top film found." },
        { status: 404 }
      );
    }

    const movieLink = `https://api.themoviedb.org/3/movie/${film}`;
    const response = await fetch(`${movieLink}?api_key=${apiKey}`);
    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch movie data from TMDB" },
        { status: 400 }
      );
    }

    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    console.error("Error fetching top film:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
