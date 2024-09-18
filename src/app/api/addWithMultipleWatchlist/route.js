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
  const type = url.searchParams.get("type");
  const mediaId = Number(url.searchParams.get("mediaId"));

  try {
    await connectDb();
    const userWatchlist = await watchListModel.findOne({ UserID });

    if (userWatchlist) {
      const selectedWatchlist = userWatchlist.WatchLists.findIndex((list) => {
        return list.WatchListName === watchlist;
      });

      if (selectedWatchlist > -1) {
        userWatchlist.WatchLists[selectedWatchlist].media.push({
          mediaId,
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
