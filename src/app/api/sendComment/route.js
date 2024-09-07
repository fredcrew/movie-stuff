import { NextResponse } from "next/server";
import connectDb from "@/lib/dbConnect";
import userRated from "@/models/RatedFilmsModel";
import userModel from "../../../models/userModel";
import friendsModel from "../../../models/FriendsModel";
const secret = process.env.JWT_SECRET;
import jwt from "jsonwebtoken";
import { sendPushNotification } from "@/Functions/sendNotification";

export async function POST(req) {
  const { UserId, content, mediaId, title } = await req.json();

  let JWT = req.cookies.get("token");

  let notificationBody = "";
  let notificationTitle = "You have a new comment";

  if (content === "BiSolidLike") {
    notificationBody = `You Have a new Like on ${title}`;
  } else if (content === "FcLike") {
    notificationBody = `You Have a new Heart on ${title}`;
  } else if (content === "BiSolidDislike") {
    notificationBody = `You Have a new dislike on ${title}`;
  } else if (content === "MdQuestionMark") {
    notificationBody = `You Have a new question mark comment on ${title}`;
  } else {
    notificationBody = `${title}: ${content}`;
  }

  try {
    await connectDb();

    let friend = false;

    if (JWT) {
      const token = JWT.value;
      const decodedToken = jwt.verify(token, secret);
      const UserID = decodedToken.id;

      const user = await userModel.findOne({ _id: UserID });

      user.Comments += 1;
      await user.save();

      const existingFriendModel = await friendsModel.findOne({ UserID });

      const isFriends = existingFriendModel.FriendsList.findIndex(
        (friend) => friend.FriendID === UserId
      );

      friend = isFriends !== -1;
    }

    const userRating = await userRated.findOne({ UserId });

    if (!userRating) {
      return NextResponse.json({ message: "error occured" }, { status: 404 });
    }

    const review = userRating.Reviews.find(
      (review) => review.mediaId === Number(mediaId)
    );

    if (!review) {
      return NextResponse.json({ message: "error occured" }, { status: 404 });
    }

    review.Comments.push({ content, friend });

    await userRating.save();

    const receiver = await userModel.findById(UserId);

    if (receiver && receiver.PushTokens && receiver.PushTokens.length > 0) {
      const pushTokens = receiver.PushTokens.map(
        (tokenObj) => tokenObj.Pushtoken
      );

      async function notifyAll(pushTokens) {
        try {
          await Promise.all(
            pushTokens.map((token) =>
              sendPushNotification(token, notificationBody, notificationTitle)
            )
          );
        } catch (error) {
          console.error("Error sending notifications:", error);
        }
      }

      await notifyAll(pushTokens);
    }

    return NextResponse.json({ message: "success" }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "internal server error" },
      { status: 500 }
    );
  }
}
