import userRated from "../../../models/RatedFilmsModel";
import connectDb from "../../../lib/dbConnect";
import userModel from "@/models/userModel";
import { NextResponse } from "next/server";
import encryptDeterministic from "@/Functions/EncryptDeterministic";
const key = "dfregfdrfa";


export async function GET(req) {
  if (req.method !== "GET") {
    return NextResponse.json(
      { message: "Method not allowed" },
      { status: 405 }
    );
  }

  const url = new URL(req.url);
  const user = url.searchParams.get("user");

  try {
    await connectDb();

    const encryptedFriendUserName = encryptDeterministic(user, key);


    const userIDDocument = await userModel.findOne({UserNameCheck: encryptedFriendUserName})

    if (!userIDDocument) {
      return NextResponse.json({message: 'no user found'}, {status: 404})
    }

    const UserID = userIDDocument.id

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
