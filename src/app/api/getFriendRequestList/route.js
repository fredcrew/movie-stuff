import { NextResponse } from "next/server";
import connectDb from "../../../lib/dbConnect";
import jwt from "jsonwebtoken";
import userModel from "../../../models/userModel";
import friendsModel from "../../../models/FriendsModel";
const secret = process.env.JWT_SECRET;
import cryptoJS from "crypto-js";
const key = process.env.ENCRYPTION_KEY;

export async function GET(req) {
  let id;
  try {
    const JWT = req.cookies.get("token")?.value;

    if (!JWT) {
      return NextResponse.json({ error: "No token found" }, { status: 404 });
    }

    const decodedToken = jwt.verify(JWT, secret);
    id = decodedToken.id;
  } catch (error) {
    return NextResponse.json({ error: "token error" }, { status: 401 });
  }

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

    // getFollowers
    let myFollowers = [];
    const myFriendsList = await friendsModel.findOne({ UserID: id });

    if (myFriendsList) {
      for (const friend of myFriendsList.Followers) {
        const friendDetails = await userModel.findOne({ _id: friend.FriendID });

        if (friendDetails) {
          const decryptedUserName = cryptoJS.AES.decrypt(
            friendDetails.UserName,
            key
          ).toString(cryptoJS.enc.Utf8);

          myFollowers.push(decryptedUserName);
        }
      }
    }

    return NextResponse.json(
      { friends: updatedFriends, myFollowers },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
