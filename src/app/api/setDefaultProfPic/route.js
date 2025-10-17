import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDb from "@/lib/dbConnect";
import userModel from "@/models/userModel";
import { storage } from "@/Functions/fireBaseAdmin";
const secret = process.env.JWT_SECRET;

export async function POST(req) {
  try {
    let JWT = req.cookies.get("token");

    if (!JWT) {
      return NextResponse.json({ error: "Missing token" }, { status: 401 });
    }

    JWT = JWT.value;

    const decodedToken = jwt.verify(JWT, secret);
    const UserId = decodedToken.id;

    await connectDb();
    const user = await userModel.findById(UserId);

    if (!user) {
      return NextResponse.json({ error: "No user found" }, { status: 404 });
    }

    const bucket = storage.bucket();

    if (user.ProfilePicture) {
      const oldFile = bucket.file(
        `userImages/${user.UserName.slice(0, 15)}/${user.ProfilePicture}`
      );
      const [exists] = await oldFile.exists();
      if (exists) await oldFile.delete();
    }

    // Reset profile picture
    user.ProfilePicture = "";
    await user.save();

    return NextResponse.json({ message: "Set to default" }, { status: 200 });
  } catch (err) {
    console.error("Error in setDefaultProfPic:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
