import jwt from "jsonwebtoken";
import watchListModel from "../../../models/WatchListModel";
import { NextResponse } from "next/server";
import connectDb from "../../../lib/dbConnect";
const secret = process.env.JWT_SECRET;
export async function GET(req) {
  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const UserID = decodedToken.id;

  try {
    await connectDb();
    const userWatchLists = await watchListModel.findOne({ UserID });

    if (userWatchLists) {
      return NextResponse.json(
        { WatchLists: userWatchLists.WatchLists },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { message: "No watchLists found" },
        { status: 404 }
      );
    }
  } catch (error) {
    console.log(error);
  }
}
