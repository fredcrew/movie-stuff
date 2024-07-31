import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import userModel from "../../../models/userModel";
import connectDb from "../../../lib/dbConnect";
const secret = "jdfgJMNdfgFFG";
import bcrypt from "bcrypt";

export async function POST(req) {
  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const UserID = decodedToken.id;

  const { newPassword, oldPassword } = await req.json();

  console.log(oldPassword, newPassword);

  try {
    await connectDb();
    const user = await userModel.findOne({ _id: UserID });

    if (user) {
      const comparePassword = await bcrypt.compare(oldPassword, user.Password);

      if (comparePassword) {
        const newHashedPassword = await bcrypt.hash(newPassword, 10);

        user.Password = newHashedPassword;

        await user.save();
        return NextResponse.json(
          { message: "Password Changed" },
          { status: 200 }
        );
      } else {
        return NextResponse.json(
          { error: "Password Incorrect" },
          { status: 401 }
        );
      }
    } else {
      res.status(404).json({ message: "No user found" });
      return NextResponse.json({ error: "No user found" }, { status: 404 });
    }
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
