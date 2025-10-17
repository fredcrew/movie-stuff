import { NextResponse } from "next/server";
import userModel from "@/models/userModel";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import connectDb from "@/lib/dbConnect";
import watchListModel from "@/models/WatchListModel";
import userRated from "@/models/RatedFilmsModel";
import messagesModel from "@/models/MessagesModel";
import friendsModel from "@/models/FriendsModel";
import { storage } from "@/Functions/fireBaseAdmin";

const secret = process.env.JWT_SECRET;

export async function POST(req) {
  try {
    const { password } = await req.json();
    const tokenCookie = req.cookies.get("token");

    if (!tokenCookie) {
      return NextResponse.json({ message: "No token found" }, { status: 401 });
    }

    const decodedToken = jwt.verify(tokenCookie.value, secret);
    const UserID = decodedToken.id;

    await connectDb();

    const user = await userModel.findById(UserID);
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const isPasswordValid = await bcrypt.compare(password, user.Password);
    if (!isPasswordValid) {
      return NextResponse.json({ message: "Wrong password" }, { status: 400 });
    }

    await Promise.all([
      userModel.deleteOne({ _id: UserID }),
      watchListModel.deleteOne({ UserID }),
      userRated.deleteOne({ UserId: UserID }),
      messagesModel.deleteMany({
        $or: [{ UserOne: UserID }, { UserTwo: UserID }],
      }),
      friendsModel.deleteOne({ UserID }),
      friendsModel.updateMany(
        { "FriendsList.FriendID": UserID },
        { $pull: { FriendsList: { FriendID: UserID } } }
      ),
    ]);

    if (user.ProfilePicture) {
      const bucket = storage.bucket();
      const oldFile = bucket.file(
        `userImages/${user.UserName.slice(0, 15)}/${user.ProfilePicture}`
      );

      try {
        const [exists] = await oldFile.exists();
        if (exists) {
          await oldFile.delete();
        }
      } catch (err) {
        console.error("Error deleting profile picture:", err);
      }
    }

    // clear token cookie
    const response = NextResponse.json(
      { message: "Deleted All" },
      { status: 200 }
    );
    response.cookies.set("token", "", { path: "/", expires: new Date(0) });
    return response;
  } catch (error) {
    console.error("Error deleting account:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
