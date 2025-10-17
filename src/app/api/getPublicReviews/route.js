import connectDb from "../../../lib/dbConnect";
import userRated from "../../../models/RatedFilmsModel";
import { NextResponse } from "next/server";
import friendsModel from "@/models/FriendsModel";
import userModel from "@/models/userModel";
import jwt from "jsonwebtoken";
import cryptoJS from "crypto-js";

const key = process.env.ENCRYPTION_KEY;
const secret = process.env.JWT_SECRET;

export async function GET(req) {
  const url = new URL(req.url);
  const mediaId = Number(url.searchParams.get("mediaId"));

  let token = req.cookies.get("token");
  let currentUserId = null;

  try {
    await connectDb();

    const result = await userRated.aggregate([
      {
        $match: {
          "Reviews.mediaId": mediaId,
        },
      },
      {
        $unwind: "$Reviews",
      },
      {
        $match: {
          "Reviews.mediaId": mediaId,
        },
      },
      {
        $facet: {
          publicShareReviews: [
            {
              $match: {
                "Reviews.PublicShare": true,
              },
            },
            {
              $project: {
                _id: 0,
                review: "$Reviews",
                UserId: "$UserId",
              },
            },
            {
              $sample: { size: 5 },
            },
          ],
          friendsShareReviews: [
            {
              $match: {
                "Reviews.FriendsShare": true,
              },
            },
            {
              $project: {
                _id: 0,
                review: "$Reviews",
                UserId: "$UserId",
              },
            },
          ],
        },
      },
    ]);

    let publicShareReviews = result[0].publicShareReviews;
    let friendsShareReviews = result[0].friendsShareReviews;

    const fetchUserDetails = async (userId) => {
      const user = await userModel
        .findById(userId)
        .select("ProfilePicture UserName FirstName LastName");
      return user
        ? {
            profilePicture: await getProfilePictureUrl(
              user.UserName,
              user.ProfilePicture
            ),
            userName: user.UserName,
            firstName: cryptoJS.AES.decrypt(user.FirstName, key).toString(
              cryptoJS.enc.Utf8
            ),
            lastName: cryptoJS.AES.decrypt(user.LastName, key).toString(
              cryptoJS.enc.Utf8
            ),
          }
        : { profilePicture: "", userName: "", firstName: "", lastName: "" };
    };

    const enhanceReviewsWithUserDetails = async (reviews, currentUserId) => {
      const enhancedReviews = await Promise.all(
        reviews
          .filter((review) => review.UserId !== currentUserId)
          .map(async (review) => {
            const userDetails = await fetchUserDetails(review.UserId);
            const decryptedUserName = cryptoJS.AES.decrypt(
              userDetails.userName,
              key
            ).toString(cryptoJS.enc.Utf8);

            return {
              ...review,
              review: {
                ...review.review,
                ProfilePicture: userDetails.profilePicture,
                userName: decryptedUserName,
                firstName: userDetails.firstName,
                lastName: userDetails.lastName,
              },
            };
          })
      );

      const newEnhancedReviews = enhancedReviews.filter(
        (review) => review.review.Review !== ""
      );

      return newEnhancedReviews;
    };

    if (token) {
      token = token.value;

      try {
        const decodedToken = jwt.verify(token, secret);
        currentUserId = decodedToken.id;

        const friendModel = await friendsModel.findOne({
          UserID: currentUserId,
        });

        if (friendModel) {
          const friendsList = friendModel.FriendsList.map(
            (friend) => friend.FriendID
          );

          friendsShareReviews = friendsShareReviews.filter((review) =>
            friendsList.includes(review.UserId)
          );
        } else {
          friendsShareReviews = [];
        }
      } catch (err) {
        friendsShareReviews = [];
      }
    } else {
      friendsShareReviews = [];
    }

    publicShareReviews = publicShareReviews.filter(
      (review) => review.UserId !== currentUserId
    );

    const enhancedPublicShareReviews = await enhanceReviewsWithUserDetails(
      publicShareReviews,
      currentUserId
    );
    const enhancedFriendsShareReviews = await enhanceReviewsWithUserDetails(
      friendsShareReviews,
      currentUserId
    );

    return NextResponse.json(
      {
        publicShareReviews: enhancedPublicShareReviews,
        friendsShareReviews: enhancedFriendsShareReviews,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
