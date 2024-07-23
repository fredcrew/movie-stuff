"use client";

import React, { useEffect, useState } from "react";
import MoviesForAll from "./moviesForAllList";
import Link from "next/link";
//import HandleClick from "../handlClick";
import "./moviesForAll.css";

const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

function MoviesForAllMain() {
  const [moviesData, setMoviesData] = useState([]);

  useEffect(() => {
    async function fetchMoviesData() {
      const newData = [];
      for (const movieTitle in MoviesForAll.movies) {
        const movieID = MoviesForAll.movies[movieTitle].ID;
        try {
          const response = await fetch(
            `https://api.themoviedb.org/3/movie/${movieID}?api_key=${apiKey}`
          );
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          const movieData = await response.json();
          newData.push(movieData);
        } catch (error) {
          console.log(`Error fetching data for ${movieTitle}: ${error}`);
        }
      }
      setMoviesData(newData);
    }

    fetchMoviesData();
  }, []);

  function getRating(movieData) {
    if (movieData.vote_count === 0) {
      return "N/A";
    } else {
      return `${Math.round(movieData.vote_average * 10)}%`;
    }
  }

  const handleClick = (id) => {
    sessionStorage.setItem("chosenFilm", JSON.parse(id));
  };

  return (
    <section className="page1">
      <header className="movies-all-title">Movies For All</header>
      <section id="movie-main">
        {moviesData.map((movieData, index) => (
          <Link
            className="singular-movie-main"
            href="/MoviePage"
            key={movieData.id}
            style={{
              backgroundImage: `url(https://image.tmdb.org/t/p/original/${movieData.poster_path})`,
            }}
            // onClick={() =>
            //   HandleClick(movieData.id, movieData.poster_path, "movie")
            // }
          >
            <h1 id="movie-title">{movieData.title}</h1>
            <h2 id="movie-score">{getRating(movieData)}</h2>
          </Link>
        ))}
      </section>
    </section>
  );
}

export default MoviesForAllMain;
