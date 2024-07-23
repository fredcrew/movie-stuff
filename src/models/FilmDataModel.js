const mongoose = require("mongoose");

const filmSchema = new mongoose.Schema(
  {
    mediaID: {
      type: String,
      required: true,
      unique: true,
    },
    Rating: String,
    Directing: String,
    Story: String,
    Acting: String,
    NumberReviews: String,
    FilmOrShow: String,
    EmotionalImpact: { type: Number, default: 0 },
    VisuallyStunning: { type: Number, default: 0 },
    ThoughtProvoking: { type: Number, default: 0 },
    Stupid: { type: Number, default: 0 },
    Fun: { type: Number, default: 0 },
    FeelGood: { type: Number, default: 0 },
    Inspiring: { type: Number, default: 0 },
    Intense: { type: Number, default: 0 },
  },
  { timestamps: false }
);

const Film = mongoose.models.FilmData || mongoose.model("FilmData", filmSchema);

module.exports = Film;
