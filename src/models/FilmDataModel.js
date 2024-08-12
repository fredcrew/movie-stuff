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

    FeelGood: { type: Number, default: 0 },
    Fun: { type: Number, default: 0 },
    ThoughtProvoking: { type: Number, default: 0 },
    EmotionallyImpacting: { type: Number, default: 0 },
    Powerful: { type: Number, default: 0 },
    Gripping: { type: Number, default: 0 },
    Authentic: { type: Number, default: 0 },
    Moving: { type: Number, default: 0 },
    Stupid: { type: Number, default: 0 },
    Quirky: { type: Number, default: 0 },
    Bizarre: { type: Number, default: 0 },
    Suspenseful: { type: Number, default: 0 },
    Romantic: { type: Number, default: 0 },
    Dark: { type: Number, default: 0 },
    Hilarious: { type: Number, default: 0 },
    Intimate: { type: Number, default: 0 },
    ActionPacked: { type: Number, default: 0 },
  },
  { timestamps: false }
);

const Film = mongoose.models.FilmData || mongoose.model("FilmData", filmSchema);

module.exports = Film;
