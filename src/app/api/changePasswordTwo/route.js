//Change Password for the forgotten password route
import { NextResponse } from "next/server";
import userModel from "@/models/userModel";
import encryptDeterministic from "@/Functions/EncryptDeterministic";
const encryptionKey = process.env.ENCRYPTION_KEY;
import bcrypt from "bcrypt";

export async function POST(req) {
  const { userName, newPassword } = await req.json();

  try {
    const encryptedUserName = encryptDeterministic(userName, encryptionKey);

    const user = await userModel.findOne({
      UserNameCheck: encryptedUserName,
    });

    if (!user) {
      return NextResponse.json({ message: "no user found" }, { status: 404 });
    }

    const newHashedPassword = await bcrypt.hash(newPassword, 10);

    user.Password = newHashedPassword;

    await user.save();

    return NextResponse.json({ message: "Password Changed" }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "internal server error" },
      { status: 500 }
    );
  }
}
