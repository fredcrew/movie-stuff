import connectDb from "../../../lib/dbConnect";
import encryptDeterministic from "../../../Functions/EncryptDeterministic";
import userModel from "../../../models/userModel";
import UserRated from "../../../models/RatedFilmsModel";
import friendsModel from "@/models/FriendsModel";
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
    const topThreeFilms = friendUserModel.TopThreeFilms;

    let friendsNumber = 0;
    let followersNumber = 0;

    const friendModel = await friendsModel.findOne({ UserID: friendID });

    if (friendModel) {
      friendsNumber = friendModel.FriendsList.length;
      followersNumber = friendModel.Followers.length;
    }

    const friendRatedModel = await UserRated.findOne({ UserId: friendID });

    if (!friendRatedModel) {
      return NextResponse.json({ error: "nothing Rated" }, { status: 404 });
    }

    let NoFStars = friendRatedModel.Reviews.filter(
      (review) => review.Rating === 5
    );

    let totalRating = 0;
    let ratingCounts = {
      0.5: 0,
      1: 0,
      1.5: 0,
      2: 0,
      2.5: 0,
      3: 0,
      3.5: 0,
      4: 0,
      4.5: 0,
      5: 0,
    };

    friendRatedModel.Reviews.forEach((review) => {
      let rating = Number(review.Rating);
      totalRating += rating;

      // if (rating % 1 !== 0) {
      //   rating = Math.ceil(rating);
      // }

      if (!ratingCounts[rating]) {
        ratingCounts[rating] = 0;
      }
      ratingCounts[rating] += 1;
    });

    const formattedRatingCounts = Object.keys(ratingCounts)
      .map((rating) => ({
        rating: Number(rating),
        count: ratingCounts[Number(rating)],
      }))
      .sort((a, b) => a.rating - b.rating);

    // friendRatedModel.Reviews.forEach((review) => {
    //   let rating = Number(review.Rating);
    //   totalRating += rating;

    //   if (rating % 1 !== 0) {
    //     rating = Math.ceil(rating);
    //   }

    //   if (!ratingCounts[rating]) {
    //     ratingCounts[rating] = 0;
    //   }
    //   ratingCounts[rating] += 1;
    // });

    // const formattedRatingCounts = Object.keys(ratingCounts).map((rating) => ({
    //   rating: parseInt(rating),
    //   count: ratingCounts[rating],
    // }));

    const averageRating =
      friendRatedModel.Reviews.length > 0
        ? totalRating / friendRatedModel.Reviews.length
        : 0;

    let topYearsWithPercentage;

    if (friendRatedModel.Reviews.length > 0) {
      let yearCount = {};

      friendRatedModel.Reviews.forEach((review) => {
        if (review.ReleaseDate) {
          yearCount[review.ReleaseDate.slice(0, 3)] =
            (yearCount[review.ReleaseDate.slice(0, 3)] || 0) + 1;
        }
      });

      topYearsWithPercentage = Object.keys(yearCount)
        .sort((a, b) => yearCount[b] - yearCount[a])
        .slice(0, 6)
        .map((year) => ({
          year,
          count: yearCount[year],
          percentage: (
            (yearCount[year] / friendRatedModel.Reviews.length) *
            100
          ).toFixed(1),
        }));
    }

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
          Percentage: (
            (genreCount[genre] / friendRatedModel.Reviews.length) *
            100
          ).toFixed(1),
        }));
    }
    let topCategoriesWithPercentages;

    if (friendRatedModel.Reviews.length > 0) {
      let categoryCount = {};

      friendRatedModel.Reviews.forEach((review) => {
        if (review.Descriptions && Array.isArray(review.Descriptions)) {
          review.Descriptions.forEach((description) => {
            categoryCount[description] = (categoryCount[description] || 0) + 1;
          });
        }
      });

      topCategoriesWithPercentages = Object.keys(categoryCount)
        .sort((a, b) => categoryCount[b] - categoryCount[a])
        .slice(0, 4)
        .map((description) => ({
          description,
          count: categoryCount[description],
          percentage: (
            (categoryCount[description] / friendRatedModel.Reviews.length) *
            100
          ).toFixed(1),
        }));
    }

    let genreRatings = {};
    let top4GenresByAvgRating = [];

    if (friendRatedModel.Reviews.length > 0) {
      friendRatedModel.Reviews.forEach((review) => {
        if (review.Genres && Array.isArray(review.Genres)) {
          review.Genres.forEach((genre) => {
            if (!genreRatings[genre]) {
              genreRatings[genre] = { totalRating: 0, count: 0 };
            }
            genreRatings[genre].totalRating += Number(
              Number(review.Rating) * 20
            );

            genreRatings[genre].count += 1;
          });
        }
      });

      let genresWithAvgRatings = Object.keys(genreRatings).map((genre) => ({
        genre,
        averageRating: (
          genreRatings[genre].totalRating / genreRatings[genre].count
        ).toFixed(1),
      }));

      genresWithAvgRatings.sort((a, b) => b.averageRating - a.averageRating);

      top4GenresByAvgRating = genresWithAvgRatings.slice(0, 4);
    }

    let totalHoursWatched = 0;

    friendRatedModel.Reviews.forEach((review) => {
      if (review.MediaType === "movie") {
        totalHoursWatched += Number(review.Runtime);
      }
    });

    let recentReviews = friendRatedModel.Reviews.map((review) => ({
      mediaId: review.mediaId,
      mediaType: review.MediaType,
      FriendsShare: review.FriendsShare,
      genres: review.Genres,
      posterPath: review.PosterPath,
      title: review.Title,
    }));

    if (UserID !== friendID) {
      recentReviews = recentReviews.filter((review) => review.FriendsShare);
    }

    const updatedRecentReviews = recentReviews.reverse().slice(0, 6);

    let FStarReviews = NoFStars.map((FStarReview) => ({
      mediaId: FStarReview.mediaId,
      mediaType: FStarReview.MediaType,
      FriendsShare: FStarReview.FriendsShare,
      posterPath: FStarReview.PosterPath,
      title: FStarReview.Title,
    }));

    if (UserID !== friendID) {
      FStarReviews = FStarReviews.filter((review) => review.FriendsShare);
    }

    const friendData = {
      firstName: friendFirstName,
      lastName: friendLastName,
      recentReviews: updatedRecentReviews,
      FStarReviews,
      ProfilePicture: friendUserModel.ProfilePicture,
      NoReviews: friendRatedModel.Reviews.length,
      NoFStars: FStarReviews.length,
      AverageRating: averageRating.toFixed(2),
      Comments: friendUserModel.Comments,
      joined,
      topThreeFilms,
      friendUserName,
      friendsNumber,
      followersNumber,
      topGenres: topGenresWithPercentage,
      topYears: topYearsWithPercentage,
      topCategories: topCategoriesWithPercentages,
      topGenreRatings: top4GenresByAvgRating,
      totalHoursWatched,
      ratingCounts: formattedRatingCounts,
      averageRuntime:
        totalHoursWatched /
        friendRatedModel.Reviews.filter(
          (review) => review.MediaType === "movie"
        ).length,
    };

    return NextResponse.json({ friendData }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
