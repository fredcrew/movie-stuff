import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
import encryptDeterministic from "../../../Functions/EncryptDeterministic";
import userModel from "../../../models/userModel";
import friendsModel from "../../../models/FriendsModel";
import jwt from "jsonwebtoken";
const secret = process.env.JWT_SECRET;
const key = process.env.ENCRYPTION_KEY;

export async function GET(req) {
  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const UserID = decodedToken.id;

  const url = new URL(req.url);
  const activeFriend = url.searchParams.get("activeFriend");

  try {
    await connectDb();
    const encrypedUserName = encryptDeterministic(activeFriend, key);

    const activeFriendData = await userModel.findOne({
      UserNameCheck: encrypedUserName,
    });

    if (activeFriendData) {
      const friendID = activeFriendData.id;

      const checkFriendModel = await friendsModel.findOne({ UserID });

      if (checkFriendModel) {
        const check = checkFriendModel.FriendsList.find(
          (friend) => friend.FriendID === friendID
        );

        if (check.AcceptedRequest === true) {
          return NextResponse.json(
            { message: "Are mutual Friends" },
            { status: 201 }
          );
        } else {
          return NextResponse.json(
            { message: "not mutual friends" },
            { status: 400 }
          );
        }
      } else {
        return NextResponse.json(
          { message: "no friend model found" },
          { status: 404 }
        );
      }
    } else {
      return NextResponse.json(
        { message: "no active friend" },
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
