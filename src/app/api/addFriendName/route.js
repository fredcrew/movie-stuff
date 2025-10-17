import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import encryptDeterministic from "../../../Functions/EncryptDeterministic";
import userModel from "../../../models/userModel";
import friendsModel from "../../../models/FriendsModel";
import cryptoJS from "crypto-js";

const secret = process.env.JWT_SECRET;
const key = process.env.ENCRYPTION_KEY;

export async function POST(req) {
  try {
    const JWT = req.cookies.get("token").value;

    const decodedToken = jwt.verify(JWT, secret);
    const UserID = decodedToken.id;

    const url = new URL(req.url);
    const friendName = url.searchParams.get("friendName");

    const existingFriendModel = await friendsModel.findOne({ UserID });
    const existingUserModel = await userModel.findById(UserID);

    const userDecryptedUserName = cryptoJS.AES.decrypt(
      existingUserModel.UserName,
      key
    ).toString(cryptoJS.enc.Utf8);
    const encryptedFriendName = encryptDeterministic(friendName, key);

    const friendData = await userModel.findOne({
      UserNameCheck: encryptedFriendName,
    });

    if (!friendData) {
      return NextResponse.json({ error: "Friend not found" }, { status: 404 });
    }

    const friendID = friendData._id;

    if (!existingFriendModel) {
      const newFriendList = new friendsModel({
        UserID,
        FriendsList: [
          {
            FriendID: friendID,
            AcceptedRequest: false,
          },
        ],
      });

      await newFriendList.save();
      return NextResponse.json(
        { message: "User Added Successfully" },
        { status: 201 }
      );
    } else {
      const existingFriendIndex = existingFriendModel.FriendsList.findIndex(
        (friend) => friend.FriendID.toString() === friendID.toString()
      );

      if (existingFriendIndex > -1) {
        return NextResponse.json(
          { message: "Already Friends" },
          { status: 402 }
        );
      } else {
        existingFriendModel.FriendsList.push({
          FriendID: friendID,
          AcceptedRequest: false,
        });

        await existingFriendModel.save();

        if (friendData?.PushTokens?.length > 0) {
          const pushTokens = friendData.PushTokens.map((t) => t.Pushtoken);
          const notifTitle = "👋 New Friend Request";
          const notifBody = `${userDecryptedUserName} sent you a friend request!`;

          await Promise.all(
            pushTokens.map((token) =>
              sendPushNotification(token, notifBody, notifTitle)
            )
          );
        }
        return NextResponse.json(
          { message: "User Added Successfully" },
          { status: 201 }
        );
      }
    }
  } catch (error) {
    console.error(`Error in addFriendName: ${error}`);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
