import { NextResponse } from "next/server";
import connectDb from "../../../lib/dbConnect";
import encryptDeterministic from "../../../Functions/EncryptDeterministic";
import userModel from "../../../models/userModel";
import userRated from "../../../models/RatedFilmsModel";
const key = "dfregfdrfa";

export async function GET(req) {

  const url = new URL(req.url);
  const friend = url.searchParams.get("friend");

  try {
    await connectDb();
  
    const encryptedFriendUserName = encryptDeterministic(friend, key);

    const friendUserModel = await userModel.findOne({
      UserNameCheck: encryptedFriendUserName,
    });

    if (!friendUserModel) {
      return NextResponse.json(
        { message: "Friend not found" },
        { status: 404 }
      );
    }

    const friendID = friendUserModel.id;

    const friendRatedModel = await userRated.findOne({ UserId: friendID });

    let reviews = [];

    friendRatedModel.Reviews.forEach((review) => {
      reviews.push(review);
    });

    const friendReviews = reviews.reverse();

    if (friendReviews) {
      return NextResponse.json(
        { friendReviews: friendReviews },
        { status: 200 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
