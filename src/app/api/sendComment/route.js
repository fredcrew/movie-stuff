import { NextResponse } from "next/server";
import connectDb from "@/lib/dbConnect";
import userRated from "@/models/RatedFilmsModel";
import userModel from "../../../models/userModel";
import friendsModel from "../../../models/FriendsModel";
const secret = process.env.JWT_SECRET;
import jwt from "jsonwebtoken";

export async function POST(req) {
  const { UserId, content, mediaId } = await req.json();

  let JWT = req.cookies.get("token");

  try {
    await connectDb();

    let friend = false;

    if (JWT) {
      const token = JWT.value;
      const decodedToken = jwt.verify(token, secret);
      const UserID = decodedToken.id;

      const user = await userModel.findOne({ _id: UserID });

      user.Comments += 1;
      await user.save();

      const existingFriendModel = await friendsModel.findOne({ UserID });

      const isFriends = existingFriendModel.FriendsList.findIndex(
        (friend) => friend.FriendID === UserId
      );

      friend = isFriends !== -1;
    }

    const userRating = await userRated.findOne({ UserId });

    if (!userRating) {
      return NextResponse.json({ message: "error occured" }, { status: 404 });
    }

    const review = userRating.Reviews.find(
      (review) => review.mediaId === Number(mediaId)
    );

    console.log(review);

    if (!review) {
      return NextResponse.json({ message: "error occured" }, { status: 404 });
    }

    review.Comments.push({ content, friend });

    await userRating.save();

    return NextResponse.json({ message: "success" }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "internal server error" },
      { status: 500 }
    );
  }
}
