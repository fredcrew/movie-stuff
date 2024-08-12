import { NextResponse } from "next/server";
import connectDb from "../../../lib/dbConnect";
import encryptDeterministic from "../../../Functions/EncryptDeterministic";
import userModel from "../../../models/userModel";
import userRated from "../../../models/RatedFilmsModel";
import CryptoJS from "crypto-js";
const key = process.env.ENCRYPTION_KEY;

export async function GET(req) {
  const url = new URL(req.url);
  const friend = url.searchParams.get("friend");

  const token = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const UserID = decodedToken.id;

  try {
    await connectDb();

    const encryptedFriendUserName = encryptDeterministic(friend, key);

    const friendUserModel = await userModel.findOne({
      UserNameCheck: encryptedFriendUserName,
    });

    const decryptedLastName = CryptoJS.AES.decrypt(
      friendUserModel.Email,
      key
    ).toString(CryptoJS.enc.Utf8);

    const decryptedFirstName = CryptoJS.AES.decrypt(
      friendUserModel.FirstName,
      key
    ).toString(CryptoJS.enc.Utf8);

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

    let friendReviews = reviews.reverse();

    if (friendID !== UserID) {
      friendReviews = friendReviews.filter((friend) => friend.FriendsShare);
    }

    if (friendReviews) {
      return NextResponse.json(
        {
          friendReviews: friendReviews,
          firstName: decryptedFirstName,
          lastName: decryptedLastName,
          ProfilePic: friendUserModel.ProfilePicture,
        },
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
