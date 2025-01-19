import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDb from "@/lib/dbConnect";
import friendsModel from "@/models/FriendsModel";
import userRated from "@/models/RatedFilmsModel";

const secret = process.env.JWT_SECRET;

export async function GET(req) {
  try {
    const token = req.cookies.get("token").value;
    const decodedToken = jwt.verify(token, secret);
    const UserID = decodedToken.id;

    await connectDb();

    const friendModel = await friendsModel.findOne({ UserID });

    if (!friendModel) {
      return NextResponse.json(
        { message: "Friend model not found" },
        { status: 404 }
      );
    }

    const reviews = [];

    for (const friend of friendModel.FriendsList) {
      const friendRatedModel = await userRated.findOne({
        UserId: friend.FriendID,
      });

      if (friendRatedModel) {
        const today = new Date();
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(today.getMonth() - 1);

        friendRatedModel.Reviews.forEach((review) => {
          const reviewDate = new Date(review.updatedAt);
          if (review.FriendsShare === true && reviewDate >= oneMonthAgo) {
            reviews.push({
              Rating: review.Rating,
              Review: review.Review,
              mediaId: review.mediaId,
              Title: review.Title,
              PosterPath: review.PosterPath,
              UserId: friend.FriendID,
            });
          }
        });
      }
    }

    console.log(reviews);

    reviews.sort((a, b) => new Date(a.updatedAt) - new Date(b.updatedAt));
    reviews.reverse();

    return NextResponse.json({ reviews });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
