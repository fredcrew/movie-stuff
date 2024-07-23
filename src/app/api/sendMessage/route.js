import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import messagesModel from "../../../models/MessagesModel";
import connectDb from "../../../lib/dbConnect";
const secret = "jdfgJMNdfgFFG";
import getFriendID from "../../../Functions/getFriendID";

export async function POST(req) {
  const data = await req.json();
  const activeFriend = data.activeFriend;
  const encryptedMessage = data.message;

  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);

  const UserID = decodedToken.id;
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
      conversation.Messages.push({
        Sender: UserID,
        Message: encryptedMessage,
      });

      await conversation.save();
    } else {
      const newConversation = new messagesModel({
        UserOne: UserID,
        UserTwo: friendID,
        Messages: [{ Sender: UserID, Message: encryptedMessage }],
      });

      await newConversation.save();
    }

    return NextResponse.json({ message: "Message sent" }, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
