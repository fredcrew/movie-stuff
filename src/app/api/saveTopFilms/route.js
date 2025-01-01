import jwt from "jsonwebtoken";
import userModel from "../../../models/userModel";
import { NextResponse } from "next/server";
import connectDb from "../../../lib/dbConnect";

const secret = process.env.JWT_SECRET;

export async function POST(req) {
  try {
    const tokenCookie = req.cookies.get("token");
    if (!tokenCookie) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 });
    }

    const JWT = tokenCookie.value;

    const decodedToken = jwt.verify(JWT, secret);
    const userId = decodedToken.id;

    const { posters } = await req.json();
    if (!Array.isArray(posters) || posters.length !== 3) {
      return NextResponse.json(
        { error: "Invalid posters format. Expecting an array of 3 elements." },
        { status: 400 }
      );
    }

    await connectDb();

    const user = await userModel.findById(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    user.TopThreeFilms = posters;
    await user.save();

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
