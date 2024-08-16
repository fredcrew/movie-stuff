// import { NextResponse } from "next/server";
// const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
// const img_url = "https://image.tmdb.org/t/p/original";
// const trendingMoviesLink = `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}`;

// export async function GET(req) {
//   try {
//     const response = await fetch(trendingMoviesLink);
//     const moviesResponse = await response.json();
//     const randomNumberMovies = Math.floor(
//       Math.random() * moviesResponse.results.length
//     );
//     const movieId = moviesResponse.results[randomNumberMovies].id;
//     const apiUrl = `https://api.themoviedb.org/3/movie/${movieId}/images?api_key=${apiKey}`;
//     const imagesResponse = await (await fetch(apiUrl)).json();
//     const filteredImages = imagesResponse.backdrops.filter(
//       (movie) => movie.width > 2000
//     );

//     const randomNumberImages = Math.floor(
//       Math.random() * filteredImages.length
//     );

//     const timestamp = new Date().getTime();

//     const movieImagePath = `${img_url}${filteredImages[randomNumberImages].file_path}?t=${timestamp}`;

//     const apiLink = `https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}`;
//     const response2 = await fetch(apiLink);
//     const movieData = await response2.json();

//     if (!movieData) {
//       throw new Error("Movie data not found");
//     }

//     const posterPath = `${img_url}${movieData.poster_path}`;
//     const rating = Math.round(movieData.vote_average * 10);

//     const data = {
//       title: movieData.title,
//       overview: movieData.overview,
//       rating: rating,
//       posterPath: posterPath,
//       id: movieData.id,
//       width: filteredImages[randomNumberImages].width,
//       height: filteredImages[randomNumberImages].height,
//     };

//     // setPoster(posterPath);
//     // setDetails(data);

//     return NextResponse.json(
//       { movieId, movieImagePath, data },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.log("There is an error", error);
//     return NextResponse.json(
//       { error: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }

// pages/api/random-movie-image.js

import { NextResponse } from "next/server";

const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const img_url = "https://image.tmdb.org/t/p/original";
const trendingMoviesLink = `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}`;

let cache = {
  timestamp: 0,
  movieId: null,
  movieImagePath: null,
  data: null,
};

const cacheDuration = 2 * 60 * 1000;

export async function GET(req) {
  const currentTime = new Date().getTime();

  if (cache.timestamp && currentTime - cache.timestamp < cacheDuration) {
    return NextResponse.json(
      {
        movieId: cache.movieId,
        movieImagePath: cache.movieImagePath,
        data: cache.data,
      },
      { status: 200 }
    );
  }

  try {
    const response = await fetch(trendingMoviesLink);
    const moviesResponse = await response.json();
    const randomNumberMovies = Math.floor(
      Math.random() * moviesResponse.results.length
    );
    const movieId = moviesResponse.results[randomNumberMovies].id;
    const apiUrl = `https://api.themoviedb.org/3/movie/${movieId}/images?api_key=${apiKey}`;
    const imagesResponse = await (await fetch(apiUrl)).json();
    const filteredImages = imagesResponse.backdrops.filter(
      (movie) => movie.width > 2000
    );

    const randomNumberImages = Math.floor(
      Math.random() * filteredImages.length
    );

    const timestamp = new Date().getTime();
    const movieImagePath = `${img_url}${filteredImages[randomNumberImages].file_path}?t=${timestamp}`;

    const apiLink = `https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}`;
    const response2 = await fetch(apiLink);
    const movieData = await response2.json();

    if (!movieData) {
      throw new Error("Movie data not found");
    }

    const posterPath = `${img_url}${movieData.poster_path}`;
    const rating = Math.round(movieData.vote_average * 10);

    const data = {
      title: movieData.title,
      overview: movieData.overview,
      rating: rating,
      posterPath: posterPath,
      id: movieData.id,
      width: filteredImages[randomNumberImages].width,
      height: filteredImages[randomNumberImages].height,
    };

    cache = {
      timestamp: currentTime,
      movieId,
      movieImagePath,
      data,
    };

    return NextResponse.json(
      { movieId, movieImagePath, data },
      { status: 200 }
    );
  } catch (error) {
    console.log("There is an error", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
