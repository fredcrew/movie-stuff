import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDb from "../../../lib/dbConnect";
import userRated from "../../../models/RatedFilmsModel";

const secret = process.env.JWT_SECRET;

export async function POST(req) {
  try {
    const JWT = req.cookies.get("token")?.value;

    if (!JWT) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let decodedToken;
    try {
      decodedToken = jwt.verify(JWT, secret);
    } catch (err) {
      return NextResponse.json(
        { error: "Invalid or expired token" },
        { status: 401 }
      );
    }

    const UserId = decodedToken.id;

    const url = new URL(req.url);
    const mediaId = Number(url.searchParams.get("mediaId"));

    if (!mediaId) {
      return NextResponse.json({ error: "Invalid mediaId" }, { status: 400 });
    }

    await connectDb();

    const ratingModel = await userRated.findOne({ UserId });

    if (!ratingModel) {
      return NextResponse.json({ error: "No model found" }, { status: 404 });
    }

    const review = ratingModel.Reviews.find(
      (review) => review.mediaId === mediaId
    );

    if (!review) {
      return NextResponse.json({ error: "No review found" }, { status: 404 });
    }

    ratingModel.Reviews = ratingModel.Reviews.filter(
      (review) => review.mediaId !== mediaId
    );

    await ratingModel.save();

    return NextResponse.json(
      { message: "Review deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
