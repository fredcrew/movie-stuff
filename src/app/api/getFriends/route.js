import friendsModel from "../../../models/FriendsModel";
import userModel from "../../../models/userModel";
import connectDb from "../../../lib/dbConnect";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
const key = process.env.ENCRYPTION_KEY;

export async function GET(req) {
  const JWT = req.headers.authorization;
  const decodedToken = jwt.verify(JWT, secret);
  const UserID = decodedToken.id;
  const searchValue = req.query.searchValue;
  try {
    await connectDb();

    const encryptedFriendUserName = encryptDeterministic(searchValue, key);
    const existingFriend = await userModel.findOne({
      UserNameCheck: encryptedFriendUserName,
    });
    const existingFriendModel = await friendsModel.findOne({ UserID });

    if (!existingFriend) {
      return NextResponse.json({ error: `No User found` }, { status: 401 });
    }

    if (!existingFriendModel) {
      const newFriendList = new friendsModel({
        UserID,
        FriendsList: {
          FriendID: searchValue,
          AcceptedRequest: false,
        },
      });
      await newFriendList.save();
      return NextResponse.json(
        { error: `no friend model found` },
        { status: 402 }
      );
    } else {
      const existingFriendIndex = existingFriendModel.FriendsList.findIndex(
        (friend) => friend.FriendID === searchValue
      );

      if (existingFriendIndex > -1) {
        return NextResponse.json({ error: `Already Friends` }, { status: 402 });
      } else {
        existingFriendModel.FriendsList.push({
          FriendID: searchValue,
          AcceptedRequest: false,
        });

        return NextResponse.json(
          { message: "User Added Successfully" },
          { status: 201 }
        );
      }
    }
  } catch (error) {
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
