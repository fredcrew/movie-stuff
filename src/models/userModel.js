const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    FirstName: {
      type: String,
      required: true,
    },
    LastName: {
      type: String,
      required: true,
    },
    Email: {
      type: String,
      required: true,
    },
    UserName: {
      type: String,
      required: true,
      unique: true,
    },
    UserNameCheck: {
      type: String,
      required: true,
      unique: true,
    },
    Age: {
      type: Number,
      required: true,
    },
    Password: {
      type: String,
      required: true,
    },
    ProfilePicture: {
      type: String,
    },
    Comments: {
      type: Number,
      default: 0,
    },
    personalTopFilm: {
      type: Number,
      default: 0,
    },
    PushTokens: {
      type: Array,
      default: [],
    },
  },
  { timestamps: true }
);

const UserModel =
  mongoose.models.UserInfo || mongoose.model("UserInfo", UserSchema);

module.exports = UserModel;
