"use client";

import React from "react";
import Link from "next/link";
import "./moviesForAll.css";
import HandleClick from "@/Functions/HandleClick";

function MovieCard({ movieData }) {
  function getRating(movieData) {
    if (movieData.vote_count === 0) {
      return "N/A";
    } else {
      return `${Math.round(movieData.vote_average * 10)}%`;
    }
  }

  const handleMouseLeave = () => {
    document.documentElement.style.setProperty("--dominant-color", "black");
  };

  return (
    <Link
      className="singular-movie-main"
      href={{
        pathname: "/MoviePage",
        query: { mediaId: movieData.id, mediaType: "movie" },
      }}
      onMouseEnter={() => HandleClick(movieData.poster_path)}
      onMouseLeave={handleMouseLeave}
      key={movieData.id}
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original/${movieData.poster_path})`,
      }}
    >
      <h1 id="movie-title">
        {movieData.title.length > 31
          ? movieData.title.slice(0, 31) + "..."
          : movieData.title}
      </h1>
      <h2 id="movie-score">{getRating(movieData)}</h2>
    </Link>
  );
}

export default MovieCard;
