import { NextResponse } from "next/server";
import connectDb from "../../../lib/dbConnect";
import jwt from "jsonwebtoken";
import userModel from "../../../models/userModel";
import friendsModel from "../../../models/FriendsModel";
const secret = "jdfgJMNdfgFFG";
import cryptoJS from "crypto-js";
const key = "dfregfdrfa";

export async function GET(req) {
  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const id = decodedToken.id;

  try {
    await connectDb();
    const users = await friendsModel.find({
      FriendsList: {
        $elemMatch: { FriendID: id },
      },
    });

    const foundFriends = [];
    users.forEach((user) => {
      user.FriendsList.forEach((friend) => {
        if (friend.FriendID === id) {
          if (friend.AcceptedRequest === false) {
            foundFriends.push({
              userID: user.UserID,
              acceptedRequest: friend.AcceptedRequest,
            });
          }
        }
      });
    });

    const updatedFriends = [];
    for (const friend of foundFriends) {
      const friendDetails = await userModel.findOne({ _id: friend.userID });
      if (friendDetails) {
        try {
          const decryptedUserName = cryptoJS.AES.decrypt(
            friendDetails.UserName,
            key
          ).toString(cryptoJS.enc.Utf8);

          updatedFriends.push({
            userName: decryptedUserName,
            acceptedRequest: friend.acceptedRequest,
          });
        } catch (error) {
          console.error("Decryption Error:", error);
        }
      }
    }

    return NextResponse.json({ friends: updatedFriends }, { status: 200 });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
