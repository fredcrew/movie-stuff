import { NextResponse } from "next/server";
import connectDb from "../../../lib/dbConnect";
import friendsModel from "../../../models/FriendsModel";
import userModel from "../../../models/userModel";
import jwt from "jsonwebtoken";
const secret = process.env.JWT_SECRET;
import cryptoJS from "crypto-js";
import getProfilePictureUrl from "@/Functions/profilePicture";
const key = process.env.ENCRYPTION_KEY;

export async function GET(req) {
  let JWT = req.cookies.get("token");

  if (!JWT) {
    return NextResponse.json({ message: "No token found" }, { status: 404 });
  }

  JWT = JWT.value;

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

        if (!user) {
          console.warn(`User not found for FriendID: ${friend.FriendID}`);
          continue;
        }

        const decryptedUserName = cryptoJS.AES.decrypt(
          user.UserName,
          key
        ).toString(cryptoJS.enc.Utf8);

        const decryptedFirstName = cryptoJS.AES.decrypt(
          user.FirstName,
          key
        ).toString(cryptoJS.enc.Utf8);

        const decryptedLastName = cryptoJS.AES.decrypt(
          user.LastName,
          key
        ).toString(cryptoJS.enc.Utf8);

        const friendModel = await friendsModel.findOne({
          UserID: friend.FriendID,
        });

        let profilePictureUrl = await getProfilePictureUrl(
          user.UserName,
          user.ProfilePicture
        );

        const isMutualFriend =
          friendModel &&
          friendModel.FriendsList.some(
            (theirFriend) =>
              theirFriend.FriendID === UserID && theirFriend.AcceptedRequest
          );

        friendUserNames.push({
          friendUserName: decryptedUserName,
          ProfilePicture: profilePictureUrl,
          firstName: decryptedFirstName,
          lastName: decryptedLastName,
          AcceptedRequest: friend.AcceptedRequest,
          isMutualFriend,
        });
      } catch (error) {
        console.error(
          `Error processing friend with FriendID: ${friend.FriendID}`,
          error
        );
        continue;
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
