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
  const mediaId = Number(url.searchParams.get("mediaId"));

  const type = url.searchParams.get("type");

  try {
    await connectDb();
    const userWatchlist = await watchListModel.findOne({ UserID });

    if (!userWatchlist) {
      const newUserWatchlist = new watchListModel({
        UserID,
        WatchLists: [
          { WatchListName: "My WatchList", media: [{ mediaId, type }] },
        ],
      });

      await newUserWatchlist.save();
      return NextResponse.json(
        { message: "Created Watchlist" },
        { status: 201 }
      );
    }

    if (userWatchlist.WatchLists.length === 1) {
      const alreadyListed = userWatchlist.WatchLists[0].media.findIndex(
        (index) => index === mediaId
      );

      if (alreadyListed === -1) {
        userWatchlist.WatchLists[0].media.push({ mediaId, type });
        await userWatchlist.save();
        return NextResponse.json(
          { message: "Added to Watchlist" },
          { status: 201 }
        );
      } else {
        return NextResponse.json(
          { message: "Already on watchlist" },
          { status: 200 }
        );
      }
    } else {
      let watchlists = [];

      userWatchlist.WatchLists.forEach((watchlist) => {
        watchlists.push(watchlist.WatchListName);
      });
      return NextResponse.json({ watchlists }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
