const mongoose = require("mongoose");

const UserRatedSchema = new mongoose.Schema(
  {
    UserId: {
      type: String,
      required: true,
    },
    Reviews: [
      {
        mediaID: {
          type: String,
          required: true,
        },
        Rating: String,
        Acting: String,
        Story: String,
        Directing: String,
        Review: String,
        Descriptions: Array,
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
