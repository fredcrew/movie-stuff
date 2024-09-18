import { NextResponse } from "next/server";
import connectDb from "../../../lib/dbConnect";
import jwt from "jsonwebtoken";
import userModel from "../../../models/userModel";
import friendsModel from "../../../models/FriendsModel";
import encryptDeterministic from "../../../Functions/EncryptDeterministic";

const secret = process.env.JWT_SECRET;
const key = process.env.ENCRYPTION_KEY;
export async function POST(req) {
  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const id = decodedToken.id;

  const url = new URL(req.url);
  const friendUserName = url.searchParams.get("friendUserName");

  try {
    await connectDb();

    const myFriendsList = await friendsModel.findOne({ UserID: id });
    if (!myFriendsList) {
      return NextResponse.json(
        { error: "Friends model not found" },
        { status: 404 }
      );
    }

    const encryptedUserName = encryptDeterministic(friendUserName, key);

    const friendUser = await userModel.findOne({
      UserNameCheck: encryptedUserName,
    });

    if (!friendUser) {
      return NextResponse.json(
        { error: "Friend user not found" },
        { status: 404 }
      );
    }

    const friendId = friendUser.id;

    const index = myFriendsList.Followers.findIndex(
      (friend) => friend.FriendID === friendId
    );

    if (index > -1) {
      myFriendsList.Followers.splice(index, 1);
      await myFriendsList.save();
    }

    const friendModel = await friendsModel.findOne({ UserID: friendId });
    if (friendModel) {
      const friendIndex = friendModel.FriendsList.findIndex(
        (friend) => friend.FriendID === id
      );

      if (friendIndex > -1) {
        friendModel.FriendsList.splice(friendIndex, 1);
        await friendModel.save();
      }
    }

    return NextResponse.json(
      { message: "Successfully blocked friend" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
