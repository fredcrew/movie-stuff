import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import messagesModel from "../../../models/MessagesModel";
import connectDb from "../../../lib/dbConnect";
const secret = process.env.JWT_SECRET;
import getFriendID from "../../../Functions/getFriendID";
import CryptoJS from "crypto-js";
import { sendPushNotification } from "@/Functions/sendNotification";
import userModel from "../../../models/userModel";
const messageKey = process.env.MESSAGING_ENCRYPTION_KEY;

export async function POST(req) {
  const data = await req.json();
  const activeFriend = data.activeFriend;
  const message = data.message;
  const isFilm = data.isFilm;

  const encryptedMessage = CryptoJS.AES.encrypt(message, messageKey).toString();

  let notificationBody = "";
  let notificationTitle = "You have a new Message";

  if (isFilm === true) {
    notificationBody = `You Have been sent a film`;
  } else {
    notificationBody = message;
  }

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

    const receiver = await userModel.findById(friendID);

    if (receiver && receiver.PushTokens && receiver.PushTokens.length > 0) {
      const pushTokens = receiver.PushTokens.map(
        (tokenObj) => tokenObj.Pushtoken
      );

      async function notifyAll(pushTokens) {
        try {
          await Promise.all(
            pushTokens.map((token) =>
              sendPushNotification(token, notificationBody, notificationTitle)
            )
          );
        } catch (error) {
          console.error("Error sending notifications:", error);
        }
      }

      await notifyAll(pushTokens);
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
