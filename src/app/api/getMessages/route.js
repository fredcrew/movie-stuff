// import getFriendID from "../../../Functions/getFriendID";
// import jwt from "jsonwebtoken";
// import connectDb from "../../../lib/dbConnect";
// import { NextResponse } from "next/server";
// const secret = process.env.JWT_SECRET;
// import messagesModel from "../../../models/MessagesModel";

// export async function GET(req) {
//   const JWT = req.cookies.get("token").value;
//   const decodedToken = jwt.verify(JWT, secret);
//   const UserID = decodedToken.id;

//   const url = new URL(req.url);
//   const activeFriend = url.searchParams.get("activeFriend");

//   const friendID = await getFriendID(activeFriend);

//   try {
//     await connectDb();
//     const conversation = await messagesModel.findOne({
//       $or: [
//         { UserOne: UserID, UserTwo: friendID },
//         { UserOne: friendID, UserTwo: UserID },
//       ],
//     });

//     if (conversation) {
//       return NextResponse.json(
//         { messages: conversation.Messages, UserID: UserID },
//         { status: 200 }
//       );
//     } else {
//       return NextResponse.json(
//         { error: "No conversation found" },
//         { status: 404 }
//       );
//     }
//   } catch (error) {
//     return NextResponse.json(
//       { error: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }

import getFriendID from "../../../Functions/getFriendID";
import jwt from "jsonwebtoken";
import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
const secret = process.env.JWT_SECRET;
import messagesModel from "../../../models/MessagesModel";
import CryptoJS from "crypto-js";

const encryptionKey = process.env.MESSAGING_ENCRYPTION_KEY;

export async function GET(req) {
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
      // Decrypt messages
      const decryptedMessages = conversation.Messages.map((message) => {
        const decryptedContent = CryptoJS.AES.decrypt(
          message.Message,
          encryptionKey
        ).toString(CryptoJS.enc.Utf8);
        return {
          Sender: message.Sender,
          Message: decryptedContent,
          Timestamp: message.Timestamp, // Include any additional fields
        };
      });

      return NextResponse.json(
        { messages: decryptedMessages, UserID: UserID },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { error: "No conversation found" },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error("Error fetching messages:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
