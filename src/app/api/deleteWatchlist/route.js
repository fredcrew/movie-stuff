import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import watchListModel from "../../../models/WatchListModel";
import connectDb from "../../../lib/dbConnect";
const secret = process.env.JWT_SECRET;
export async function POST(req) {
  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const UserID = decodedToken.id;

  const url = new URL(req.url);
  const watchlist = url.searchParams.get("watchlist");

  try {
    await connectDb();
    const userWatchlist = await watchListModel.findOne({ UserID });

    if (userWatchlist) {
      userWatchlist.WatchLists.splice(watchlist, 1);

      await userWatchlist.save();
      return NextResponse.json(
        { message: "watchlist deleted" },
        { status: 201 }
      );
    } else {
      return NextResponse.json(
        { error: "watchlist not found" },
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
