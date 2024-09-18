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

  try {
    await connectDb();
    const userWatchlist = await watchListModel.findOne({ UserID });

    if (!userWatchlist) {
      return NextResponse.json(
        { error: "User watchlist not found" },
        { status: 404 }
      );
    }

    const selectedWatchlistIndex = userWatchlist.WatchLists.findIndex(
      (list) => {
        const selectedMediaIndex = list.media.findIndex(
          (media) => media.mediaId === mediaId
        );
        if (selectedMediaIndex !== -1) {
          list.media.splice(selectedMediaIndex, 1);
          return true;
        }
        return false;
      }
    );

    if (selectedWatchlistIndex === -1) {
      return res
        .status(404)
        .json({ error: "MediaId not found in user's watchlist" });
    }

    await userWatchlist.save();

    return NextResponse.json(
      {
        message: "Media successfully deleted from watchlist",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
