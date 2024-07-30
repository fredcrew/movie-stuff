// const mongoose = require("mongoose");

// const ratingSchema = new mongoose.Schema({
//   score: { type: String, default: "0" },
//   amount: { type: Number, default: 0 },
// });

// const storySchema = new mongoose.Schema({
//   score: { type: String, default: "0" },
//   amount: { type: Number, default: 0 },
// });

// const directingSchema = new mongoose.Schema({
//   score: { type: Number, default: 0 },
//   amount: { type: Number, default: 0 },
// });

// const actingSchema = new mongoose.Schema({
//   score: { type: String, default: "0" },
//   amount: { type: Number, default: 0 },
// });

// const filmSchema = new mongoose.Schema(
//   {
//     mediaID: {
//       type: String,
//       required: true,
//       unique: true,
//     },
//     Rating: ratingSchema,
//     Story: storySchema,
//     Directing: directingSchema,
//     Acting: actingSchema,
//     Hello: { type: String, default: "yyyyy" },
//     FilmOrShow: { type: String, default: null },
//     EmotionalImpact: { type: Number, default: 0 },
//     VisuallyStunning: { type: Number, default: 0 },
//     ThoughtProvoking: { type: Number, default: 0 },
//     Stupid: { type: Number, default: 0 },
//     Fun: { type: Number, default: 0 },
//     FeelGood: { type: Number, default: 0 },
//     Inspiring: { type: Number, default: 0 },
//     Intense: { type: Number, default: 0 },
//   },
//   { timestamps: false }
// );

// const Film = mongoose.models.FilmData || mongoose.model("FilmData", filmSchema);

// module.exports = Film;

const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema({
  score: { type: Number, default: 0 },
  amount: { type: Number, default: 0 },
});

const storySchema = new mongoose.Schema({
  score: { type: Number, default: 0 },
  amount: { type: Number, default: 0 },
});

const directingSchema = new mongoose.Schema({
  score: { type: Number, default: 0 },
  amount: { type: Number, default: 0 },
});

const actingSchema = new mongoose.Schema({
  score: { type: Number, default: 0 },
  amount: { type: Number, default: 0 },
});

const filmSchema = new mongoose.Schema(
  {
    mediaID: {
      type: String,
      required: true,
      unique: true,
    },
    rating: ratingSchema,
    story: storySchema,
    directing: directingSchema,
    acting: actingSchema,
    hello: { type: String, default: "yyyyy" },
    filmOrShow: { type: String, default: null },
    emotionalImpact: { type: Number, default: 0 },
    visuallyStunning: { type: Number, default: 0 },
    thoughtProvoking: { type: Number, default: 0 },
    stupid: { type: Number, default: 0 },
    fun: { type: Number, default: 0 },
    feelGood: { type: Number, default: 0 },
    inspiring: { type: Number, default: 0 },
    intense: { type: Number, default: 0 },
  },
  { timestamps: false }
);

const Film = mongoose.models.FilmData || mongoose.model("FilmData", filmSchema);

module.exports = Film;
