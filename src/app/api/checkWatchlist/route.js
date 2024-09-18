import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import watchListModel from "../../../models/WatchListModel";
const secret = process.env.JWT_SECRET;
export async function GET(req) {
  const url = new URL(req.url);
  const mediaId = Number(url.searchParams.get("mediaId"));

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

  try {
    await connectDb();

    const userWatchList = await watchListModel.findOne({ UserID });
    const watchlistCount = userWatchList.WatchLists.length;

    if (userWatchList) {
      let alreadyListed = false;

      userWatchList.WatchLists.forEach((film) => {
        film.media.forEach((media) => {
          if (media.mediaId === mediaId) {
            alreadyListed = true;
          }
        });
      });

      if (alreadyListed) {
        return NextResponse.json({ count: watchlistCount }, { status: 201 });
      } else {
        return NextResponse.json({ count: watchlistCount }, { status: 400 });
      }
    } else {
      return NextResponse.json(
        { message: "User watchlist not found" },
        { status: 404 }
      );
    }
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
