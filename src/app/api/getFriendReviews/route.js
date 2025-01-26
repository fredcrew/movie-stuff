// import { NextResponse } from "next/server";
// import connectDb from "../../../lib/dbConnect";
// import encryptDeterministic from "../../../Functions/EncryptDeterministic";
// import userModel from "../../../models/userModel";
// import userRated from "../../../models/RatedFilmsModel";
// import cryptoJS from "crypto-js";
// const key = process.env.ENCRYPTION_KEY;
// const secret = process.env.JWT_SECRET;
// import jwt from "jsonwebtoken";

// function timeAgo(date) {
//   const now = new Date();
//   const diff = now - date;
//   const seconds = Math.floor(diff / 1000);
//   const minutes = Math.floor(seconds / 60);
//   const hours = Math.floor(minutes / 60);
//   const days = Math.floor(hours / 24);

//   if (days > 0) {
//     return `${days} day${days > 1 ? "s" : ""} ago`;
//   } else if (hours > 0) {
//     return `${hours} hour${hours > 1 ? "s" : ""} ago`;
//   } else if (minutes > 0) {
//     return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
//   } else {
//     return `${seconds} second${seconds > 1 ? "s" : ""} ago`;
//   }
// }

// export async function GET(req) {
//   const url = new URL(req.url);
//   const friend = url.searchParams.get("friend");

//   const token = req.cookies.get("token").value;
//   const decodedToken = jwt.verify(token, secret);
//   const UserID = decodedToken.id;

//   try {
//     await connectDb();

//     const encryptedFriendUserName = encryptDeterministic(friend, key);

//     const friendUserModel = await userModel.findOne({
//       UserNameCheck: encryptedFriendUserName,
//     });

//     const decryptedLastName = cryptoJS.AES.decrypt(
//       friendUserModel.Email,
//       key
//     ).toString(cryptoJS.enc.Utf8);

//     const decryptedFirstName = cryptoJS.AES.decrypt(
//       friendUserModel.FirstName,
//       key
//     ).toString(cryptoJS.enc.Utf8);

//     if (!friendUserModel) {
//       return NextResponse.json(
//         { message: "Friend not found" },
//         { status: 404 }
//       );
//     }

//     const friendID = friendUserModel.id;

//     const friendRatedModel = await userRated.findOne({ UserId: friendID });

//     let reviews = [];

//     friendRatedModel.Reviews.forEach((review) => {
//       reviews.push(review);
//     });

//     let friendReviews = reviews.reverse();

//     if (friendID !== UserID) {
//       friendReviews = friendReviews.filter((friend) => friend.FriendsShare);
//     }

//     if (friendReviews) {
//       return NextResponse.json(
//         {
//           friendReviews: friendReviews,
//           firstName: decryptedFirstName,
//           lastName: decryptedLastName,
//           ProfilePic: friendUserModel.ProfilePicture,
//         },
//         { status: 200 }
//       );
//     }
//   } catch (error) {
//     return NextResponse.json(
//       { error: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }
