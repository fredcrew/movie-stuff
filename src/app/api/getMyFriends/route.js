import { NextResponse } from "next/server";
import connectDb from "../../../lib/dbConnect";
import friendsModel from "../../../models/FriendsModel";
import userModel from "../../../models/userModel";
import jwt from "jsonwebtoken";
const secret = "jdfgJMNdfgFFG";
import cryptoJS from "crypto-js";
const key = "dfregfdrfa";

export async function GET(req) {
  try {
    await connectDb();
    const JWT = req.cookies.get("token").value;
    const decodedToken = jwt.verify(JWT, secret);
    const UserID = decodedToken.id;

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
          console.log(`User not found for FriendID: ${friend.FriendID}`);
        }
      } catch (error) {
        console.error(
          `Error fetching user for FriendID: ${friend.FriendID}`,
          error
        );
      }
    }

    return NextResponse.json({ MyFriends: friendUserNames }, { status: 200 });
  } catch (error) {
    console.error("Error fetching friends list:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
