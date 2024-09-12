import connectDb from "../../../lib/dbConnect";
import encryptDeterministic from "../../../Functions/EncryptDeterministic";
import userModel from "../../../models/userModel";
import UserRated from "../../../models/RatedFilmsModel";
import { NextResponse } from "next/server";
import cryptoJS from "crypto-js";
const key = process.env.ENCRYPTION_KEY;
const secret = process.env.JWT_SECRET;
import jwt from "jsonwebtoken";

export async function GET(req) {
  const url = new URL(req.url);
  const friend = url.searchParams.get("friend");
  const JWT = req.cookies.get("token").value;
  const decodedToken = jwt.verify(JWT, secret);
  const UserID = decodedToken.id;

  try {
    await connectDb();
    let data = [];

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

    const friendFirstName = cryptoJS.AES.decrypt(
      friendUserModel.FirstName,
      key
    ).toString(cryptoJS.enc.Utf8);

    const friendLastName = cryptoJS.AES.decrypt(
      friendUserModel.LastName,
      key
    ).toString(cryptoJS.enc.Utf8);

    const friendUserName = cryptoJS.AES.decrypt(
      friendUserModel.UserName,
      key
    ).toString(cryptoJS.enc.Utf8);

    const friendID = friendUserModel._id.toString();
    const joined = friendUserModel.createdAt;

    const friendRatedModel = await UserRated.findOne({ UserId: friendID });

    if (!friendRatedModel) {
      return NextResponse.json({ error: "nothing Rated" }, { status: 404 });
    }

    let NoFStars = friendRatedModel.Reviews.filter(
      (review) => review.Rating === 5
    );

    let totalRating = 0;

    friendRatedModel.Reviews.forEach((review) => {
      totalRating += Number(review.Rating);
    });

    const averageRating =
      friendRatedModel.Reviews.length > 0
        ? totalRating / friendRatedModel.Reviews.length
        : 0;

    let topGenresWithPercentage;

    if (friendRatedModel.Reviews.length > 0) {
      let genreCount = {};

      friendRatedModel.Reviews.forEach((review) => {
        if (review.Genres && Array.isArray(review.Genres)) {
          review.Genres.forEach((genre) => {
            genreCount[genre] = (genreCount[genre] || 0) + 1;
          });
        }
      });

      topGenresWithPercentage = Object.keys(genreCount)
        .sort((a, b) => genreCount[b] - genreCount[a])
        .slice(0, 4)
        .map((genre) => ({
          genre,
          count: genreCount[genre],
          percentage: (
            (genreCount[genre] / friendRatedModel.Reviews.length) *
            100
          ).toFixed(2),
        }));
    }

    const friendData = {
      firstName: friendFirstName,
      lastName: friendLastName,
      Banner: friendUserModel.Banner,
      ProfilePicture: friendUserModel.ProfilePicture,
      NoReviews: friendRatedModel.Reviews.length,
      NoFStars: NoFStars.length,
      AverageRating: averageRating.toFixed(2),
      Comments: friendUserModel.Comments,
      joined,
      friendUserName,
      topGenres: topGenresWithPercentage,
    };

    data.push(friendData);

    let recentReviews = [];

    friendRatedModel.Reviews.forEach((review) => {
      recentReviews.push({
        mediaId: review.mediaId,
        mediaType: review.MediaType,
        FriendsShare: review.FriendsShare,
      });
    });

    if (UserID !== friendID) {
      recentReviews = recentReviews.filter((review) => review.FriendsShare);
    }

    const reversedArray = recentReviews.reverse();

    const updatedRecentReviews = reversedArray.slice(0, 5);

    data.push({ recentReviews: updatedRecentReviews });

    let FStarReviews = NoFStars.map((FStarReview) => ({
      mediaId: FStarReview.mediaId,
      mediaType: FStarReview.MediaType,
      FriendsShare: FStarReview.FriendsShare,
    }));

    if (UserID !== friendID) {
      FStarReviews = FStarReviews.filter((review) => review.FriendsShare);
      data.push({ FStarReviews: FStarReviews });
    } else {
      data.push({ FStarReviews: FStarReviews });
    }

    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
