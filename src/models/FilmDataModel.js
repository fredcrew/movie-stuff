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

const seasonReviewSchema = new mongoose.Schema(
  {
    seasonNumber: { type: Number, required: true },
    Rating: { type: Number, default: 0 },
    Number: { type: Number, default: 1 },
  },
  { _id: false }
);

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
    SeasonReviews: { type: [seasonReviewSchema], default: [] },

    FeelGood: { type: Number, default: 0 },
    HeartWarming: { type: Number, default: 0 },
    ThoughtProvoking: { type: Number, default: 0 },
    Powerful: { type: Number, default: 0 },
    Moving: { type: Number, default: 0 },
    Quirky: { type: Number, default: 0 },
    Bizarre: { type: Number, default: 0 },
    Suspenseful: { type: Number, default: 0 },
    Intimate: { type: Number, default: 0 },
    Exciting: { type: Number, default: 0 },
    Inspiring: { type: Number, default: 0 },
    Captivating: { type: Number, default: 0 },
    Dark: { type: Number, default: 0 },
    Bland: { type: Number, default: 0 },
    Shallow: { type: Number, default: 0 },
    Boring: { type: Number, default: 0 },
    Unoriginal: { type: Number, default: 0 },
  },
  { timestamps: false }
);

const Film = mongoose.models.FilmData || mongoose.model("FilmData", filmSchema);

module.exports = Film;
