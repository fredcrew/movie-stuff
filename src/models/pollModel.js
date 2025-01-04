const mongoose = require("mongoose");

const PollSchema = new mongoose.Schema(
  {
    PollAnswers: {
      type: Array,
      required: true,
      default: [0, 0, 0, 0, 0, 0],
    },
  },
  { timestamps: true }
);

const PollModel = mongoose.models.Poll || mongoose.model("Poll", PollSchema);

module.exports = PollModel;
