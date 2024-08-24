const mongoose = require("mongoose");

const MovieStuffModelSchema = new mongoose.Schema({
  mediaId: {
    type: Number,
    required: true,
    Default: 0,
  },
});

const movieStuffFilm =
  mongoose.models.MovieStuffModel ||
  mongoose.model("MovieStuffModel", MovieStuffModelSchema);

module.exports = movieStuffFilm;
