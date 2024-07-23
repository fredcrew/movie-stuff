import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import watchListModel from "../../../models/WatchListModel";
const secret = "jdfgJMNdfgFFG";

export async function GET(req) {
  try {
    await connectDb();

    const JWT = req.cookies.get("token").value;
    const decodedToken = jwt.verify(JWT, secret);
    const UserID = decodedToken.id;

    const url = new URL(req.url);
    const mediaID = url.searchParams.get("mediaID");

    const userWatchList = await watchListModel.findOne({ UserID });
    const watchlistCount = userWatchList.WatchLists.length;

    if (userWatchList) {
      let alreadyListed = false;

      userWatchList.WatchLists.forEach((film) => {
        film.media.forEach((media) => {
          if (media.mediaID === mediaID) {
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
