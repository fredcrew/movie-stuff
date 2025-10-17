const mongoose = require("mongoose");

const UserRatedSchema = new mongoose.Schema(
  {
    UserId: {
      type: String,
      required: true,
    },
    Collections: [
      {
        name: { type: String, required: true },
        poster: String,
        collectionId: { type: Number, required: true },
      },
    ],
    Reviews: [
      {
        mediaId: {
          type: Number,
          required: true,
        },
        Rating: Number,
        Acting: Number,
        Story: Number,
        Review: String,
        tags: { type: Array, default: [] },
        FriendsShare: Boolean,
        PublicShare: Boolean,
        Descriptions: Array,
        Title: String,
        PosterPath: String,
        SeasonReviews: { type: Array, default: [] },
        Genres: { type: Array, default: [] },
        ReleaseDate: String,
        Runtime: { type: Number, default: 0 },
        Comments: { type: Array, default: [] },
        cast: {
          type: [{ name: String, profile_path: String }],
          default: [],
        },
        director: {
          type: {
            name: String,
            profile_path: String,
          },
          default: {},
        },
        MediaType: String,
        updatedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: false }
);

const UserRated =
  mongoose.models.UserRated || mongoose.model("UserRated", UserRatedSchema);

module.exports = UserRated;
