import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import userModel from "../../../models/userModel";
import connectDb from "../../../lib/dbConnect";
const secret = "jdfgJMNdfgFFG";

export async function POST(req) {
  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const UserID = decodedToken.id;

  const valueToChange = req.body.get("valueToChange");
  const newValue = req.body.get("newValue");

  try {
    await connectDb();
    const user = await userModel.findOne({ _id: UserID });

    if (user && valueToChange !== undefined && newValue !== undefined) {
      user[valueToChange] = newValue;

      await user.save();
      return NextResponse.json(
        { message: "Changed user details" },
        { status: 200 }
      );
    } else {
      return NextResponse.json({ error: "Couldnt find user" }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
