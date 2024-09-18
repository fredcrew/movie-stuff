import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
import userRated from "../../../models/RatedFilmsModel";
import jwt from "jsonwebtoken";
const secret = process.env.JWT_SECRET;
import fetchFilm from "../../../Fetches/fetchFilm";

export async function GET(req) {
  if (req.method !== "GET") {
    return NextResponse.json(
      { message: "Method not allowed" },
      { status: 405 }
    );
  }

  let JWT = req.cookies.get("token");

  if (!JWT) {
    return NextResponse.json({ message: "Token not found" }, { status: 404 });
  }

  JWT = JWT.value;

  let decodedToken;
  try {
    decodedToken = jwt.verify(JWT, secret);
  } catch (error) {
    return NextResponse.json({ message: "Invalid token" }, { status: 400 });
  }

  const UserID = decodedToken.id;

  const url = new URL(req.url);
  const mediaId = url.searchParams.get("mediaId");

  try {
    await connectDb();

    let userReviewDocument = await userRated.findOne({ UserId: UserID });

    if (userReviewDocument && userReviewDocument.Reviews) {
      let data = userReviewDocument.Reviews.find(
        (item) => item.mediaId === Number(mediaId)
      );

      if (data) {
        return NextResponse.json({ data }, { status: 201 });
      } else {
        const data = await fetchFilm(mediaId);
        const releaseDate = data.releaseDate;

        const filmDate = new Date(releaseDate);
        const today = new Date();

        filmDate.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);

        const isReleased = filmDate < today;

        if (isReleased) {
          return NextResponse.json(
            { error: "Not reviewed film", released: true },
            { status: 404 }
          );
        } else {
          return NextResponse.json(
            { error: "Not reviewed film", released: false },
            { status: 404 }
          );
        }
      }
    } else {
      return NextResponse.json(
        { error: "User review document not found" },
        { status: 404 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
