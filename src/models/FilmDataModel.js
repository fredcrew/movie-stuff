const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema({
  score: { type: Number, default: 0 },
  amount: { type: Number, default: 0 },
});

const storySchema = new mongoose.Schema({
  score: { type: Number, default: 0 },
  amount: { type: Number, default: 0 },
});

const actingSchema = new mongoose.Schema({
  score: { type: Number, default: 0 },
  amount: { type: Number, default: 0 },
});

const filmSchema = new mongoose.Schema(
  {
    mediaId: {
      type: Number,
      required: true,
      unique: true,
    },
    rating: ratingSchema,
    story: storySchema,
    acting: actingSchema,
    filmOrShow: { type: String, default: null },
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
