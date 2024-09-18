import encryptDeterministic from "../../../Functions/EncryptDeterministic";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import userModel from "../../../models/userModel";
import cryptoJS from "crypto-js";
import connectDb from "../../../lib/dbConnect";
const key = process.env.ENCRYPTION_KEY;
import watchListModel from "@/models/WatchListModel";

export async function POST(req) {
  const { FirstName, LastName, Email, Password, UserName, Age } =
    await req.json();

  try {
    await connectDb();

    const encryptedUserNameCheck = encryptDeterministic(UserName, key);
    const encryptedEmail = cryptoJS.AES.encrypt(Email, key).toString();
    const encryptedUserName = cryptoJS.AES.encrypt(UserName, key).toString();
    const encryptedFirstName = cryptoJS.AES.encrypt(FirstName, key).toString();
    const encryptedLastName = cryptoJS.AES.encrypt(LastName, key).toString();
    const encryptedAge = cryptoJS.AES.encrypt(Age, key).toString();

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

    const newUser = new userModel({
      FirstName: encryptedFirstName,
      LastName: encryptedLastName,
      Email: encryptedEmail,
      UserName: encryptedUserName,
      UserNameCheck: encryptedUserNameCheck,
      Password: hashedPassword,
      Age: encryptedAge,
      Banner: "",
      ProfilePicture: "",
    });

    await newUser.save();

    const newWatchList = new watchListModel({
      UserID: newUser._id,
      WatchLists: [{ WatchListName: "My WatchList", media: [] }],
    });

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
