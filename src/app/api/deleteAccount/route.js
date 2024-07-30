import { NextResponse } from "next/server";
import userModel from "@/models/userModel";
import jwt from "jsonwebtoken";
const secret = process.env.JWT_SECRET;
import userRated from "../../../models/RatedFilmsModel";
import bcrypt from "bcrypt";
import connectDb from "../../../lib/dbConnect";
import watchListModel from "@/models/WatchListModel";
import messagesModel from "../../../models/MessagesModel";
import friendsModel from "@/models/FriendsModel";

export async function POST(req) {
  const { password } = await req.json();
  const JWT = await req.cookies.get("token");

  if (!JWT) {
    return NextResponse.json({ message: "no token found" }, { status: 404 });
  }

  const token = JWT.value;

  try {
    await connectDb();

    const decodedToken = jwt.verify(token, secret);

    const UserID = decodedToken.id;

    const user = await userModel.findOne({ _id: UserID });

    if (!user) {
      return NextResponse.json({ message: "No User Found" }, { status: 404 });
    }

    const storedPassword = user.Password;

    const isPasswordValid = await bcrypt.compare(password, storedPassword);

    if (!isPasswordValid) {
      return NextResponse.json({ message: "Wrong Password" }, { status: 400 });
    }

    await userModel.deleteOne({ _id: UserID });

    await watchListModel.deleteOne({ UserID });

    await userRated.deleteOne({ UserId: UserID });

    await messagesModel.deleteMany({
      $or: [{ UserOne: UserID }, { UserTwo: UserID }],
    });

    await friendsModel.deleteOne({ UserID });

    await friendsModel.updateMany(
      { "FriendsList.FriendID": UserID },
      { $pull: { FriendsList: { FriendID: UserID } } }
    );

    return NextResponse.json({ message: "Deleted All" }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server error" },
      { status: 500 }
    );
  }
}
