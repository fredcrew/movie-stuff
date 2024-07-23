import encryptDeterministic from "../../../Functions/EncryptDeterministic";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import userModel from "../../../models/userModel";
import cryptoJS from "crypto-js";
import connectDb from "../../../lib/dbConnect";

export async function POST(req) {
  try {
    await connectDb();

    const {
      FirstName,
      LastName,
      Email,
      UserName,
      Password,
      Banner,
      ProfilePicture,
    } = req.body;

    const encryptedUserNameCheck = encryptDeterministic(UserName, key);
    const encryptedEmail = cryptoJS.AES.encrypt(Email, key).toString();
    const encryptedUserName = cryptoJS.AES.encrypt(UserName, key).toString();
    const encryptedFirstName = cryptoJS.AES.encrypt(FirstName, key).toString();
    const encryptedLastName = cryptoJS.AES.encrypt(LastName, key).toString();

    const existingUser = await userModel.findOne({
      UserNameCheck: encryptedUserNameCheck,
    });
    if (existingUser) {
      return res.status(400).json({ error: "Username already exists" });
    }

    const existingEmail = await userModel.findOne({ Email: encryptedEmail });
    if (existingEmail) {
      return res.status(409).json({ error: "Email Already Exists" });
    }

    const hashedPassword = await bcrypt.hash(Password, 10);

    const newUser = new userModel({
      FirstName: encryptedFirstName,
      LastName: encryptedLastName,
      Email: encryptedEmail,
      UserName: encryptedUserName,
      UserNameCheck: encryptedUserNameCheck,
      Password: hashedPassword,
      Banner,
      ProfilePicture,
    });

    await newUser.save();

    return NextResponse.json(
      { message: "User created successfully" },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
