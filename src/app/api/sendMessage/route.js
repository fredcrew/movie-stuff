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
const key = process.env.ENCRYPTION_KEY;
import cryptoJS from "crypto-js";

export async function POST(req) {
  const data = await req.json();
  const activeFriend = data.activeFriend;
  const message = data.message;
  const isFilm = data.isFilm;
  const title = data.title;

  const encryptedMessage = CryptoJS.AES.encrypt(message, messageKey).toString();

  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);

  const UserID = decodedToken.id;

  try {
    await connectDb();

    const userMod = await userModel.findById(UserID);

    if (!userMod) {
      return NextResponse.json({ error: "no user" }, { status: 404 });
    }

    const decryptedUserName = cryptoJS.AES.decrypt(
      userMod.UserName,
      key
    ).toString(cryptoJS.enc.Utf8);

    const friendID = await getFriendID(activeFriend);

    let notificationTitle = decryptedUserName;
    let notificationBody = "";

    if (isFilm === true) {
      notificationTitle = `${decryptedUserName} sent a film! 🎬`;
      notificationBody = `You've been sent *${title}*! Tap to see more.`;
    } else {
      // Trim message if too long for notification
      const snippet =
        message.length > 80 ? message.slice(0, 80).trim() + "…" : message;
      notificationBody = snippet;
    }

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
