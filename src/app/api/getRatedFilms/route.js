import userRated from "../../../models/RatedFilmsModel";
import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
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

    let userReviewDocument = await userRated.findOne({ UserId: UserID });

    if (!userReviewDocument) {
      return NextResponse.json({ response: `No Reviews Yet` }, { status: 201 });
    }

    return NextResponse.json(
      { response: userReviewDocument.Reviews },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
  }
}
