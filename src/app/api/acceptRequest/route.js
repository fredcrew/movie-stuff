import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import encryptDeterministic from "../../../Functions/EncryptDeterministic";
import userModel from "../../../models/userModel";
import friendsModel from "../../../models/FriendsModel";
import connectDb from "../../../lib/dbConnect";
const secret = process.env.JWT_SECRET;
const key = process.env.ENCRYPTION_KEY;

export async function POST(req) {
  try {
    await connectDb();
    const body = await req.json();
    const friendUserName = body.friendUserName;

    const JWT = req.cookies.get("token").value;
    const decodedToken = jwt.verify(JWT, secret);
    const UserID = decodedToken.id;
    let updated = false;

    const encryptedFriendUserName = encryptDeterministic(friendUserName, key);
    const user = await userModel.findOne({
      UserNameCheck: encryptedFriendUserName,
    });
    const userID = user._id;
    const friendModel = await friendsModel.findOne({ UserID: userID });

    if (friendModel) {
      friendModel.FriendsList.forEach((friend) => {
        if (friend.FriendID === UserID) {
          friend.AcceptedRequest = true;
          updated = true;
        }
      });
    }

    // adding follower onto your friendModel

    if (updated) {
      const yourFriendModel = await friendsModel.findOne({ UserID });
      if (yourFriendModel) {
        yourFriendModel.Followers.push({ FriendID: userID });
        await yourFriendModel.save();
      }
    }

    if (updated) {
      await friendModel.save();
      return NextResponse.json(
        { message: "Friend request accepted" },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { error: "Friend request not found" },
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
