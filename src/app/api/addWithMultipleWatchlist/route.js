import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import watchListModel from "../../../models/WatchListModel";
import connectDb from "../../../lib/dbConnect";
const secret = "jdfgJMNdfgFFG";

export async function POST(req) {
  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const UserID = decodedToken.id;

  const url = new URL(req.url);
  const watchlist = url.searchParams.get("watchlist");
  const type = url.searchParams.get("type");
  const mediaID = url.searchParams.get("mediaID");

  try {
    await connectDb();
    const userWatchlist = await watchListModel.findOne({ UserID });

    if (userWatchlist) {
      const selectedWatchlist = userWatchlist.WatchLists.findIndex((list) => {
        return list.WatchListName === watchlist;
      });

      console.log(selectedWatchlist, watchlist);

      if (selectedWatchlist > -1) {
        userWatchlist.WatchLists[selectedWatchlist].media.push({
          mediaID,
          type,
        });
        await userWatchlist.save();
        return NextResponse.json({ message: "Added film" }, { status: 201 });
      } else {
        return NextResponse.json(
          { error: "watchlist not found" },
          { status: 404 }
        );
      }
    }
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
