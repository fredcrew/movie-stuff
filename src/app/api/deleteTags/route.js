import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import userModel from "@/models/userModel";
import userRated from "@/models/RatedFilmsModel";
import connectDb from "@/lib/dbConnect";

const secret = process.env.JWT_SECRET;

export async function POST(req) {
  try {
    let JWT = req.cookies.get("token");

    if (!JWT) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 });
    }

    JWT = JWT.value;

    await connectDb();

    const decodedToken = jwt.verify(JWT, secret);
    const userId = decodedToken.id;

    const user = await userModel.findById(userId);
    if (!user) {
      return NextResponse.json({ error: "No user found" }, { status: 404 });
    }

    const { selectedTags } = await req.json();
    const cleanSelectedTags = selectedTags.map((t) => t.trim().toLowerCase());

    user.tags = user.tags.filter(
      (tag) => !cleanSelectedTags.includes(tag.trim().toLowerCase())
    );

    const ratedMod = await userRated.findOne({ UserId: userId });
    if (!ratedMod) {
      return NextResponse.json(
        { error: "No rated model found" },
        { status: 404 }
      );
    }

    ratedMod.Reviews.forEach((review) => {
      review.tags = review.tags.filter(
        (tag) => !cleanSelectedTags.includes(tag.trim().toLowerCase())
      );
    });

    await user.save();
    await ratedMod.save();

    return NextResponse.json(
      {
        userTags: user.tags,
        ratedData: ratedMod.Reviews.map((r) => ({
          posterPath: r.PosterPath || null,
          tags: r.tags,
        })),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("deleteTags error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
