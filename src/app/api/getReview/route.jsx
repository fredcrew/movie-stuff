import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
import userRated from "../../../models/RatedFilmsModel";
import jwt from "jsonwebtoken";
const secret = "jdfgJMNdfgFFG";

export async function GET(req) {
  if (req.method !== "GET") {
    return NextResponse.json(
      { message: "Method not allowed" },
      { status: 405 }
    );
  }

  try {
    await connectDb();

    const JWT = req.cookies.get("token").value;
    const decodedToken = jwt.verify(JWT, secret);
    const UserID = decodedToken.id;

    const url = new URL(req.url);
    const mediaID = url.searchParams.get("mediaID");

    let userReviewDocument = await userRated.findOne({ UserId: UserID });

    if (userReviewDocument && userReviewDocument.Reviews) {
      const data = userReviewDocument.Reviews.find(
        (item) => item.mediaID === mediaID
      );

      if (data) {
        return NextResponse.json({ data }, { status: 201 });
      } else {
        return NextResponse.json(
          { error: "Not reviewed film" },
          { status: 404 }
        );
      }
    } else {
      return NextResponse.json(
        { error: "User review document not found" },
        { status: 404 }
      );
    }
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
