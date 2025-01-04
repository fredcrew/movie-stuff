import connectDb from "../../../lib/dbConnect";
import userModel from "../../../models/userModel";
import { NextResponse } from "next/server";
import encryptDeterministic from "../../../Functions/EncryptDeterministic";
import bcrypt from "bcrypt";
import generateToken from "../../../Functions/generateToken";
import { serialize } from "cookie";
const key = process.env.ENCRYPTION_KEY;

export async function POST(req) {
  if (req.method !== "POST") {
    return NextResponse.json(
      { message: "Method not allowed" },
      { status: 405 }
    );
  }

  try {
    connectDb();

    const { UserName, Password } = await req.json();

    const encryptedUserNameCheck = encryptDeterministic(UserName, key);

    const user = await userModel.findOne({
      UserNameCheck: encryptedUserNameCheck,
    });

    if (!user) {
      return NextResponse.json(
        { message: "Incorrect Details" },
        { status: 401 }
      );
    }

    const isPasswordValid = await bcrypt.compare(Password, user.Password);

    if (isPasswordValid) {
      const token = generateToken(user);
      const cookieSerialized = serialize("token", token, {
        httpOnly: true,
        secure: process.env.NEXT_PUBLIC_BASE_URL !== "http://localhost:3000",
        sameSite: "Strict",
        path: "/",
        maxAge: 60 * 60 * 24 * 21,
      });

      return NextResponse.json(
        {
          message: "Logged in successfully",
          user: user,
          token,
        },
        { status: 200, headers: { "Set-Cookie": cookieSerialized } }
      );
    } else {
      return NextResponse.json(
        {
          message: "Incorrect Details",
        },
        { status: 401 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      {
        message: error.message,
      },
      { status: 500 }
    );
  }
}
