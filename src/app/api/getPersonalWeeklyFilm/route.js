import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import userRated from "../../../models/RatedFilmsModel";
const secret = process.env.JWT_SECRET;

function getMonday(date) {
  const day = date.getDay();
  const diff = date.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(date.setDate(diff)).setHours(0, 0, 0, 0);
}

function getPreviousMonday(date) {
  const monday = new Date(date);
  const previousMonday = getMonday(monday);
  const previousMondayDate = new Date(previousMonday);
  return previousMondayDate;
}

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
      const now = new Date();

      const previousMonday = getPreviousMonday(now);

      const rated = ratedFilms.Reviews.reverse().filter(
        (film) =>
          film.MediaType === "movie" &&
          new Date(film.updatedAt) < previousMonday
      );

      if (rated.length >= 4) {
        const latestRated = rated.slice(0, 4);
        const latestIDs = latestRated.map((film) => film.mediaId);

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
