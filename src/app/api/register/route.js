import encryptDeterministic from "../../../Functions/EncryptDeterministic";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import userModel from "../../../models/userModel";
import cryptoJS from "crypto-js";
import connectDb from "../../../lib/dbConnect";
const key = process.env.ENCRYPTION_KEY;
import watchListModel from "@/models/WatchListModel";
import crypto from "crypto";

export async function POST(req) {
  const { FullName, Email, Password, UserName } = await req.json();

  const [FirstName, ...LastNameParts] = FullName.split(" ");
  const LastName = LastNameParts.join(" ");

  try {
    await connectDb();

    const lowerCaseUserName = UserName.toLowerCase();

    const encryptedUserNameCheck = encryptDeterministic(UserName, key);
    const encryptedEmail = cryptoJS.AES.encrypt(Email, key).toString();
    const encryptedUserName = cryptoJS.AES.encrypt(
      lowerCaseUserName,
      key
    ).toString();
    const encryptedFirstName = cryptoJS.AES.encrypt(FirstName, key).toString();
    const encryptedLastName = cryptoJS.AES.encrypt(LastName, key).toString();

    const existingUser = await userModel.findOne({
      UserNameCheck: encryptedUserNameCheck,
    });
    if (existingUser) {
      return NextResponse.json(
        { message: "UserName already exists" },
        { status: 400 }
      );
    }

    const existingEmail = await userModel.findOne({ Email: encryptedEmail });
    if (existingEmail) {
      return NextResponse.json(
        { message: "Email already exists" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(Password, 10);
    const encryptionKey = crypto.randomBytes(32).toString("hex");

    const newUser = new userModel({
      FirstName: encryptedFirstName,
      LastName: encryptedLastName,
      Email: encryptedEmail,
      UserName: encryptedUserName,
      UserNameCheck: encryptedUserNameCheck,
      Password: hashedPassword,
      ProfilePicture: "",
      profPicKey: encryptionKey,
    });

    const newWatchList = new watchListModel({
      UserID: newUser._id,
      WatchLists: [{ WatchListName: "My WatchList", media: [] }],
    });

    await newUser
      .save()
      .catch((error) => console.log("Error saving user:", error));

    await newWatchList.save();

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
