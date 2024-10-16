import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import userModel from "../../../models/userModel";
import connectDb from "../../../lib/dbConnect";

export async function POST(req) {
  try {
    let token = req.cookies.get("token");

    if (!token) {
      return NextResponse.json(
        { message: "Token not provided" },
        { status: 401 }
      );
    }

    token = token.value;

    const secret = process.env.JWT_SECRET;
    let decodedToken;
    try {
      decodedToken = jwt.verify(token, secret);
    } catch (err) {
      return NextResponse.json({ message: "Invalid Token" }, { status: 401 });
    }

    const encryptedUserNameCheck = decodedToken.userNameCheck;

    await connectDb();

    const User = await userModel.findOne({
      UserNameCheck: encryptedUserNameCheck,
    });

    if (User) {
      const UserData = {
        FirstName: User.FirstName,
        LastName: User.LastName,
        UserName: User.UserName,
        PersonalFilm: Number(User.PersonalTopFilm),
      };

      return NextResponse.json(
        { Message: "Can show account", UserData },
        { status: 201 }
      );
    } else {
      return NextResponse.json({ error: "Error, no user" }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
