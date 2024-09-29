import jwt from "jsonwebtoken";
import userModel from "../../../models/userModel";
import { NextResponse } from "next/server";
import cryptoJS from "crypto-js";
const secret = process.env.JWT_SECRET;
const key = process.env.ENCRYPTION_KEY;

export async function GET(req) {
  // let tokenCookie = req.cookies.get("token");

  // if (!tokenCookie) {
  //   tokenCookie = req.headers.get("authorization");

  //   if (!tokenCookie) {
  //     return NextResponse.json({ error: "No token provided" }, { status: 401 });
  //   }
  // }

  // const JWT = tokenCookie.value;

  let tokenCookie = req.cookies.get("token");

  if (!tokenCookie) {
    tokenCookie = req.headers.get("authorization");

    if (!tokenCookie) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 });
    }
  }

  const JWT = tokenCookie.value || tokenCookie;

  try {
    const decodedToken = jwt.verify(JWT, secret);
    const id = decodedToken.id;

    const user = await userModel.findById(id);

    if (!user) {
      return NextResponse.json({ message: "no user found" }, { status: 404 });
    }

    const firstName = user.FirstName;
    const lastName = user.LastName;
    const email = user.Email;
    const userName = user.UserName;
    const ProfilePicture = user.ProfilePicture;
    const age = user.Age;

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

    const decryptedAge = cryptoJS.AES.decrypt(age, key).toString(
      cryptoJS.enc.Utf8
    );

    return NextResponse.json(
      {
        fullName: `${decryptedFirstName} ${decryptedLastName}`,
        email: decryptedEmail,
        userName: decryptedUserName,
        firstName: decryptedFirstName,
        lastName: decryptedLastName,
        ProfilePicture: ProfilePicture,
        age: decryptedAge,
        personalFilm: user.personalTopFilm !== 0 ? user.personalTopFilm : null,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: "error" }, { status: 500 });
  }
}
