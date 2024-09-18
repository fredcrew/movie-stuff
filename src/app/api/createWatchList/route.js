import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import watchListModel from "@/models/WatchListModel";
import connectDb from "../../../lib/dbConnect";
const secret = process.env.JWT_SECRET;
export async function POST(req) {
  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const UserID = decodedToken.id;

  const url = new URL(req.url);
  const watchlistName = url.searchParams.get("watchlistName");

  try {
    await connectDb();
    const userWatchlist = await watchListModel.findOne({ UserID });

    if (userWatchlist) {
      userWatchlist.WatchLists.push({
        WatchListName: watchlistName,
        media: [],
      });
      await userWatchlist.save();
      return NextResponse.json(
        { message: "Created Watchlist" },
        { status: 201 }
      );
    } else {
      const newWatchList = new watchListModel({
        UserID,
        WatchLists: [{ WatchListName: watchlistName, media: [] }],
      });
      await newWatchList.save();
      return NextResponse.json(
        { message: "Created Watchlist" },
        { status: 201 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
