import { NextResponse } from "next/server";
import connectDb from "../../../lib/dbConnect";
import friendsModel from "../../../models/FriendsModel";
import userModel from "../../../models/userModel";
import jwt from "jsonwebtoken";
const secret = process.env.JWT_SECRET;
import cryptoJS from "crypto-js";
const key = process.enc.ENCRYPTION_KEY;
export async function GET(req) {
  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const UserID = decodedToken.id;
  try {
    await connectDb();

    const myFriendsModel = await friendsModel.findOne({ UserID });

    if (!myFriendsModel) {
      return NextResponse.json(
        { message: "No friends found for this user" },
        { status: 404 }
      );
    }

    const friendUserNames = [];

    for (const friend of myFriendsModel.FriendsList) {
      try {
        const user = await userModel.findOne({ _id: friend.FriendID });

        if (user) {
          const encryptedUserName = user.UserName;
          const decryptedUserName = cryptoJS.AES.decrypt(
            encryptedUserName,
            key
          ).toString(cryptoJS.enc.Utf8);

          friendUserNames.push({
            friendUserName: decryptedUserName,
            AcceptedRequest: friend.AcceptedRequest,
          });
        } else {
          return NextResponse.json(
            { message: "no user found" },
            { status: 404 }
          );
        }
      } catch (error) {
        return NextResponse.json(
          { message: "internal server error" },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ MyFriends: friendUserNames }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
