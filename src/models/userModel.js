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
    Password: {
      type: String,
      required: true,
    },
    Banner: {
      type: String,
    },
    ProfilePicture: {
      type: String,
    },
  },
  { timestamps: true }
);

const UserModel =
  mongoose.models.UserInfo || mongoose.model("UserInfo", UserSchema);

module.exports = UserModel;
