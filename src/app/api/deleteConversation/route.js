import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDb from "@/lib/dbConnect";
import Messages from "@/models/MessagesModel";
import getFriendID from "@/Functions/getFriendID";

const secret = process.env.JWT_SECRET;

export async function POST(req) {
  try {
    await connectDb();

    let JWT = req.cookies.get("token");

    if (!JWT) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 });
    }

    JWT = JWT.value;

    const decodedToken = jwt.verify(JWT, secret);
    const UserID = decodedToken.id;

    const body = await req.json();
    const { userName } = body;

    const friendID = await getFriendID(userName);

    if (!UserID || !friendID) {
      return NextResponse.json(
        { error: "User or friend not found" },
        { status: 406 }
      );
    }

    const conversation = await Messages.findOneAndDelete({
      $or: [
        { UserOne: UserID, UserTwo: friendID },
        { UserOne: friendID, UserTwo: UserID },
      ],
    });

    if (!conversation) {
      return NextResponse.json(
        { error: "Conversation not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Conversation deleted" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete conversation error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
