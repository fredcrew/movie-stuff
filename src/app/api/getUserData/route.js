import jwt from "jsonwebtoken";
import userModel from "../../../models/userModel";
import { NextResponse } from "next/server";
import cryptoJS from 'crypto-js'
const secret = "jdfgJMNdfgFFG";
const key = "dfregfdrfa";



export async function GET(req) {
  try {
    const JWT = req.cookies.get('token').value
    const decodedToken = jwt.verify(JWT, secret);
    const id = decodedToken.id;

    if (!JWT) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 });
    }

    const user = await userModel.findOne({ _id: id });

    const firstName = user.FirstName;
    const lastName = user.LastName;
    const email = user.Email;
    const userName = user.UserName;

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
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: "error" }, { status: 500 });
  }
}
