import jwt from "jsonwebtoken";
import userModel from "../../../models/userModel";
import { NextResponse } from "next/server";
import cryptoJS from "crypto-js";
const secret = "jdfgJMNdfgFFG";
const key = "dfregfdrfa";

export async function GET(req) {
  const tokenCookie = req.cookies.get("token");

  if (!tokenCookie) {
    return NextResponse.json({ error: "No token provided" }, { status: 401 });
  }

  const JWT = tokenCookie.value;

  const decodedToken = jwt.verify(JWT, secret);
  const id = decodedToken.id;
  try {
    if (!JWT) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 });
    }

    const user = await userModel.findOne({ _id: id });

    if (!user) {
      return NextResponse.json({ message: "no user found" }, { status: 404 });
    }

    const firstName = user.FirstName;
    const lastName = user.LastName;
    const email = user.Email;
    const userName = user.UserName;
    const Banner = user.Banner;
    const ProfilePicture = user.ProfilePicture;

    const decryptedFirstName = cryptoJS.AES.decrypt(firstName, key).toString(
      cryptoJS.enc.Utf8
    );

    const decryptedLastName = cryptoJS.AES.decrypt(lastName, key).toString(
      cryptoJS.enc.Utf8
    );

    const decryptedEmail = cryptoJS.AES.decrypt(email, key).toString(
      cryptoJS.enc.Utf8
    );

    const decryptedUserName = cryptoJS.AES.decrypt(userName, key).toString(
      cryptoJS.enc.Utf8
    );

    return NextResponse.json(
      {
        fullName: `${decryptedFirstName} ${decryptedLastName}`,
        email: decryptedEmail,
        userName: decryptedUserName,
        firstName: decryptedFirstName,
        lastName: decryptedLastName,
        Banner: Banner,
        ProfilePicture: ProfilePicture,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: "error" }, { status: 500 });
  }
}
