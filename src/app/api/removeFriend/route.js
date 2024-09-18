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

    const url = new URL(req.url);
    const friendUserName = url.searchParams.get("friendUserName");

    const JWT = req.cookies.get("token").value;

    const decodedToken = jwt.verify(JWT, secret);
    const UserID = decodedToken.id;

    const encryptedFriendUserName = encryptDeterministic(friendUserName, key);

    const user = await userModel.findOne({
      UserNameCheck: encryptedFriendUserName,
    });

    if (!user) {
      return res.status(404).json({ message: "Friend user not found" });
    }

    const userID = user._id.toString();

    const userFriendModel = await friendsModel.findOne({ UserID });

    if (!userFriendModel) {
      return NextResponse.json(
        { message: "User's friend list not found" },
        { status: 404 }
      );
    }

    const indexToRemove = userFriendModel.FriendsList.findIndex(
      (friend) => friend.FriendID.toString() === userID
    );

    if (indexToRemove === -1) {
      return NextResponse.json(
        { message: "Friend not found in your list" },
        { status: 404 }
      );
    }

    await friendsModel.updateOne(
      { UserID },
      { $pull: { FriendsList: { FriendID: userID } } }
    );

    return NextResponse.json(
      { message: "Friend removed successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error removing friend:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
