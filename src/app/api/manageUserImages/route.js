import { NextResponse } from "next/server";
import userModel from "@/models/userModel";
import encryptDeterministic from "@/Functions/EncryptDeterministic";
const key = process.env.ENCRYPTION_KEY;

export async function POST(req) {
  const url = new URL(req.url);
  const UserName = url.searchParams.get("UserName");
  const updateFields = await req.json();
  try {
    if (!UserName) {
      return NextResponse.json(
        { message: "UserName is required" },
        { status: 400 }
      );
    }

    if (!updateFields || Object.keys(updateFields).length === 0) {
      return NextResponse.json(
        { message: "No fields to update" },
        { status: 400 }
      );
    }

    const encryptedUserNameCheck = encryptDeterministic(UserName, key);
    const existingUser = await userModel.findOne({
      UserNameCheck: encryptedUserNameCheck,
    });

    if (!existingUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    await userModel.updateOne(
      { UserNameCheck: encryptedUserNameCheck },
      { $set: updateFields }
    );

    return NextResponse.json({ message: "Success" }, { status: 200 });
  } catch (error) {
    console.error("Internal Server Error:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
