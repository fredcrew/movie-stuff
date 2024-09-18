const mongoose = require("mongoose");

const FriendsModelSchema = new mongoose.Schema(
  {
    UserID: {
      type: String,
      required: true,
    },
    FriendsList: [
      {
        FriendID: String,
        AcceptedRequest: Boolean,
      },
    ],
    Followers: [
      {
        FriendID: String,
      },
    ],
  },
  { timestamps: false }
);

const friendsModel =
  mongoose.models.FriendsModel ||
  mongoose.model("FriendsModel", FriendsModelSchema);

module.exports = friendsModel;
