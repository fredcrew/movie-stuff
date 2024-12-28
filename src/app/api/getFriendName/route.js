// import connectDb from "../../../lib/dbConnect";
// import encryptDeterministic from "../../../Functions/EncryptDeterministic";
// import userModel from "../../../models/userModel";
// import { NextResponse } from "next/server";
// const key = process.env.ENCRYPTION_KEY;
// export async function GET(req) {
//   if (req.method !== "GET") {
//     return NextResponse.json(
//       { message: "Method not allowed" },
//       { status: 405 }
//     );
//   }
//   try {
//     await connectDb();

//     const url = new URL(req.url);
//     const searchValue = url.searchParams.get("searchValue");

//     const encryptedFriendUserName = encryptDeterministic(searchValue, key);

//     const existingFriend = await userModel.findOne({
//       UserNameCheck: encryptedFriendUserName,
//     });

//     if (!existingFriend) {
//       return NextResponse.json({ error: `No User found` }, { status: 401 });
//     } else {
//       return NextResponse.json({ message: `User Correct` }, { status: 201 });
//     }
//   } catch (error) {
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }

import connectDb from "../../../lib/dbConnect";
import cryptoJS from "crypto-js";
import userModel from "../../../models/userModel";
import { NextResponse } from "next/server";
const key = process.env.ENCRYPTION_KEY;
import friendsModel from "../../../models/FriendsModel";
const secret = process.env.JWT_SECRET;
import jwt from "jsonwebtoken";

export async function GET(req) {
  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const UserID = decodedToken.id;

  const myFriendsModel = await friendsModel.findOne({ UserID });
  const friendUserNames = [];

  try {
    await connectDb();

    const url = new URL(req.url);
    const searchValue = url.searchParams.get("searchValue").toLowerCase();

    const users = await userModel.find();

    const matchedUsers = users
      .filter((user) => {
        const decryptedUserName = cryptoJS.AES.decrypt(user.UserName, key)
          .toString(cryptoJS.enc.Utf8)
          .toLowerCase();

        return decryptedUserName.includes(searchValue);
      })
      .map((user) => ({
        id: user.id,
        UserName: cryptoJS.AES.decrypt(user.UserName, key).toString(
          cryptoJS.enc.Utf8
        ),
        ProfilePicture: user.ProfilePicture,
        firstName: cryptoJS.AES.decrypt(user.FirstName, key).toString(
          cryptoJS.enc.Utf8
        ),
        lastName: cryptoJS.AES.decrypt(user.LastName, key).toString(
          cryptoJS.enc.Utf8
        ),
      }));

    if (myFriendsModel) {
      for (const friend of myFriendsModel.FriendsList) {
        const user = await userModel.findOne({ _id: friend.FriendID });
        if (user) {
          const decryptedUserName = cryptoJS.AES.decrypt(user.UserName, key)
            .toString(cryptoJS.enc.Utf8)
            .toLowerCase();
          friendUserNames.push(decryptedUserName);
        }
      }
    }
    const nonFriendUsers = matchedUsers.filter(
      (user) => !friendUserNames.includes(user.UserName.toLowerCase())
    );

    const limitedUsers = nonFriendUsers
      .sort((a, b) => {
        return a.UserName.localeCompare(b.UserName);
      })
      .slice(0, 10);

    const withoutMe = limitedUsers.filter((user) => user.id !== UserID);

    if (withoutMe.length === 0) {
      return NextResponse.json({ error: `No User found` }, { status: 401 });
    } else {
      return NextResponse.json(
        { message: `Users Found`, users: withoutMe },
        { status: 200 }
      );
    }
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
