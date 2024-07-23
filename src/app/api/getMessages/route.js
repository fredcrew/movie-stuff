import getFriendID from "../../../Functions/getFriendID";
import jwt from "jsonwebtoken";
import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
const secret = "jdfgJMNdfgFFG";
import messagesModel from "../../../models/MessagesModel";

export async function GET(req) {
  console.log("helloooo");
  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const UserID = decodedToken.id;

  const url = new URL(req.url);
  const activeFriend = url.searchParams.get("activeFriend");

  const friendID = await getFriendID(activeFriend);

  try {
    await connectDb();
    const conversation = await messagesModel.findOne({
      $or: [
        { UserOne: UserID, UserTwo: friendID },
        { UserOne: friendID, UserTwo: UserID },
      ],
    });

    if (conversation) {
      return NextResponse.json(
        { messages: conversation.Messages, UserID: UserID },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { error: "No conversation found" },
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
