const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    UserOne: {
      type: String,
      required: true,
    },
    UserTwo: {
      type: String,
      required: true,
    },
    Messages: [
      {
        Sender: {
          type: String,
          required: true,
        },
        Message: {
          type: String,
          required: true,
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: false }
);

const Messages =
  mongoose.models.Message || mongoose.model("Message", messageSchema);

module.exports = Messages;
