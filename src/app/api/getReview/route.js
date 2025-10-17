import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
import userRated from "../../../models/RatedFilmsModel";
import userModel from "@/models/userModel";
import jwt from "jsonwebtoken";
const secret = process.env.JWT_SECRET;
import fetchFilm from "../../../Fetches/fetchFilm";

export async function GET(req) {
  let JWT = req.cookies.get("token");

  const url = new URL(req.url);
  const mediaId = url.searchParams.get("mediaId");
  const mediaType = url.searchParams.get("mediaType");

  const data = await fetchFilm(mediaId, mediaType);
  const releaseDate = data.releaseDate;

  const filmDate = new Date(releaseDate);
  const today = new Date();

  filmDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  let isReleased = filmDate < today;

  if (!JWT) {
    return NextResponse.json(
      { message: "Token not found", isReleased },
      { status: 404 }
    );
  }

  JWT = JWT.value;

  let decodedToken;
  try {
    decodedToken = jwt.verify(JWT, secret);
  } catch (error) {
    return NextResponse.json(
      { message: "Invalid token", isReleased },
      { status: 400 }
    );
  }

  const UserID = decodedToken.id;

  try {
    await connectDb();

    let userReviewDocument = await userRated.findOne({ UserId: UserID });
    let userMod = await userModel.findById(UserID);

    if (!userMod)
      return NextResponse.json(
        { error: "Not user found", isReleased },
        { status: 404 }
      );

    let allUserTags = userMod.tags || [];

    let data;

    if (userReviewDocument && userReviewDocument.Reviews) {
      data = userReviewDocument.Reviews.find(
        (item) => item.mediaId === Number(mediaId)
      );

      if (data) {
        return NextResponse.json({ data, allUserTags }, { status: 201 });
      } else {
        return NextResponse.json(
          { error: "Not reviewed film", isReleased },
          { status: 404 }
        );
      }
    } else {
      return NextResponse.json(
        { error: "User review document not found", isReleased },
        { status: 404 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error", isReleased },
      { status: 500 }
    );
  }
}
