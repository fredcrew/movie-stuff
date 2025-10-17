import jwt from "jsonwebtoken";
import userModel from "../../../models/userModel";
import UserRated from "../../../models/RatedFilmsModel";
import { NextResponse } from "next/server";
const secret = process.env.JWT_SECRET;

export async function GET(req) {
  const tokenCookie = req.cookies.get("token");

  if (!tokenCookie) {
    return NextResponse.json({ error: "No token provided" }, { status: 401 });
  }

  const JWT = tokenCookie.value;

  try {
    const decodedToken = jwt.verify(JWT, secret);
    const id = decodedToken.id;

    const user = await userModel.findById(id);

    if (!user) {
      return NextResponse.json({ message: "No user found" }, { status: 404 });
    }

    const userTags = await user.tags;

    const userData = await UserRated.findOne({ UserId: id });

    let ratedData = [];

    userData.Reviews.forEach((review) => {
      ratedData.push({ posterPath: review.PosterPath, tags: review.tags });
    });

    return NextResponse.json(
      {
        ratedData,
        userTags,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("JWT Error:", error);
    return NextResponse.json(
      { error: "Invalid or expired token" },
      { status: 401 }
    );
  }
}
