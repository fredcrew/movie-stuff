import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import userModel from "../../../models/userModel";
import connectDb from "../../../lib/dbConnect";
import cryptoJS from "crypto-js";
const key = process.env.ENCRYPTION_KEY;
import getProfilePictureUrl from "@/Functions/profilePicture";
import ProfilePicture from "@/components/UserImages/ProfilePicture";

export async function POST(req) {
  try {
    let token = req.cookies.get("token");

    if (!token) {
      return NextResponse.json(
        { message: "Token not provided" },
        { status: 401 }
      );
    }

    token = token.value;

    const secret = process.env.JWT_SECRET;
    let decodedToken;
    try {
      decodedToken = jwt.verify(token, secret);
    } catch (err) {
      return NextResponse.json({ message: "Invalid Token" }, { status: 401 });
    }

    const encryptedUserNameCheck = decodedToken.userNameCheck;

    await connectDb();

    const User = await userModel.findOne({
      UserNameCheck: encryptedUserNameCheck,
    });

    const decryptedFirstName = cryptoJS.AES.decrypt(
      User.FirstName,
      key
    ).toString(cryptoJS.enc.Utf8);

    const decryptedLastName = cryptoJS.AES.decrypt(User.LastName, key).toString(
      cryptoJS.enc.Utf8
    );

    let profilePictureUrl = await getProfilePictureUrl(
      User.UserName,
      User.ProfilePicture
    );

    if (User) {
      const UserData = {
        FirstName: User.FirstName,
        LastName: User.LastName,
        UserName: User.UserName,
        PersonalFilm: Number(User.PersonalTopFilm),
        firstName: decryptedFirstName,
        lastName: decryptedLastName,
        ProfilePicture: profilePictureUrl,
      };

      return NextResponse.json(
        { Message: "Can show account", UserData },
        { status: 201 }
      );
    } else {
      return NextResponse.json({ error: "Error, no user" }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
