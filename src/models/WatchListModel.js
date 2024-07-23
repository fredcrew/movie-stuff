const mongoose = require("mongoose");

const WatchListSchema = mongoose.Schema(
  {
    UserID: {
      type: String,
      required: true,
    },
    WatchLists: [
      {
        WatchListName: {
          type: String,
          required: true,
        },
        media: Array,
      },
    ],
  },
  { timestamps: false }
);

const watchListModel =
  mongoose.models.WatchList || mongoose.model("WatchList", WatchListSchema);

module.exports = watchListModel;
