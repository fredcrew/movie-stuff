import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import userRated from "../../../models/RatedFilmsModel";
const secret = "jdfgJMNdfgFFG";

export async function GET(req) {
  let JWT = req.cookies.get("token");

  if (!JWT) {
    return NextResponse.json({ error: "Invalid Token" }, { status: 401 });
  }

  JWT = JWT.value;

  try {
    await connectDb();
    const decodedToken = jwt.verify(JWT, secret);
    const UserId = decodedToken.id;

    const ratedFilms = await userRated.findOne({ UserId });

    if (ratedFilms) {
      const rated = ratedFilms.Reviews.reverse().filter(
        (film) => film.MediaType === "movie"
      );

      if (rated.length >= 4) {
        const latestRated = rated.slice(0, 4);
        const latestIDs = latestRated.map((film) => film.mediaID);

        return NextResponse.json({ latestFilmIds: latestIDs }, { status: 200 });
      } else {
        return NextResponse.json(
          { error: "Not enough rated films." },
          { status: 401 }
        );
      }
    } else {
      return NextResponse.json(
        { error: "No rated films found for this user." },
        { status: 400 }
      );
    }
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return NextResponse.json({ error: "Invalid Token" }, { status: 401 });
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
