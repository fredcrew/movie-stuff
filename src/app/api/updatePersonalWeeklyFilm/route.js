import connectDb from "../../../lib/dbConnect";
import { NextResponse } from "next/server";
import userRated from "../../../models/RatedFilmsModel";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
import userModel from "../../../models/userModel";

const genreNames = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

const genreIds = Object.fromEntries(
  Object.entries(genreNames).map(([id, name]) => [name, id])
);

async function fetchFilmDetails(filmIds) {
  const filmPromises = filmIds.map(async (id) => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}`
      );
      if (!response.ok) {
        throw new Error(`Failed to fetch data for film ID ${id}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching data for film ID ${id}:`, error);
      return null;
    }
  });

  const filmsData = await Promise.all(filmPromises);
  return filmsData.filter((film) => film !== null);
}

async function fetchPersonalTopFilm(filmData) {
  let genres = [];
  let minRuntime = filmData[0].runtime;
  let maxRuntime = filmData[0].runtime;
  let minReleaseDate = filmData[0].release_date;
  let maxReleaseDate = filmData[0].release_date;

  filmData.forEach((film) => {
    if (film.runtime < minRuntime) {
      minRuntime = film.runtime;
    }

    if (film.runtime > maxRuntime) {
      maxRuntime = film.runtime;
    }

    const filmYear = Number(film.release_date.substring(0, 4));
    const minYear = Number(minReleaseDate.substring(0, 4));
    const maxYear = Number(maxReleaseDate.substring(0, 4));

    if (
      filmYear < minYear ||
      (filmYear === minYear && film.release_date < minReleaseDate)
    ) {
      minReleaseDate = film.release_date;
    }

    if (
      filmYear > maxYear ||
      (filmYear === maxYear && film.release_date > maxReleaseDate)
    ) {
      maxReleaseDate = film.release_date;
    }

    film.genres.forEach((genre) => {
      if (!genres.includes(genre.name)) {
        genres.push(genre.name);
      }
    });
  });

  const genreIdsArray = genres.slice(0, 3).map((genre) => genreIds[genre]);

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=${genreIdsArray.join(
        ","
      )}&with_runtime.gte=${minRuntime}&with_runtime.lte=${maxRuntime}&release_date.gte=${minReleaseDate}&release_date.lte=${maxReleaseDate}`
    );

    const data = await response.json();
    return data.results[0] || null;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function GET(req) {
  const today = new Date();
  const dayOfWeek = today.getDay();

  // if (dayOfWeek !== 1) {
  //   return NextResponse.json({ error: "Not a monday" }, { status: 400 });
  // }

  try {
    await connectDb();

    const allRatedFilms = await userRated.find({});

    for (const ratedFilms of allRatedFilms) {
      const UserId = ratedFilms.UserId;
      const rated = ratedFilms.Reviews.reverse().filter(
        (film) => film.MediaType === "movie"
      );

      if (rated.length >= 4) {
        const latestRated = rated.slice(0, 4);
        const latestIDs = latestRated.map((film) => film.mediaId);

        const filmData = await fetchFilmDetails(latestIDs);
        const personalTopFilm = await fetchPersonalTopFilm(filmData);

        if (personalTopFilm) {
          const mediaId = personalTopFilm.id;

          console.log(mediaId);

          await userModel.findByIdAndUpdate(UserId, {
            $set: { personalTopFilm: mediaId },
          });
        }
      }
    }

    console.log("dfg");
    return NextResponse.json(
      { message: "Successfully updated personal top films for all users." },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
