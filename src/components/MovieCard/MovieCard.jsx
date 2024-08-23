"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import HandleClick from "@/Functions/HandleClick";
import "./MovieCard.css";

function MovieCard({
  title,
  posterPath,
  id,
  voteAverage,
  imgURL,
  voteCount,
  mediaType,
}) {
  useEffect(() => {
    document.documentElement.style.setProperty("--dominant-color", "black");
  }, []);

  const handleMouseLeave = () => {
    document.documentElement.style.setProperty("--dominant-color", "black");
  };

  function getRating() {
    if (voteCount === 0) {
      return "N/A";
    } else {
      return `${Math.round(voteAverage * 10)}%`;
    }
  }

  return (
    <Link
      id={id}
      href={{
        pathname: "/MoviePage",
        query: { mediaId: id, mediaType },
      }}
      onMouseEnter={() => HandleClick(posterPath)}
      onMouseLeave={handleMouseLeave}
      className="movie-display"
    >
      <img src={`${imgURL}${posterPath}`} alt={title} className="poster" />
      <h3 className="movie-score">{getRating()}</h3>
      <h2>{title.length > 18 ? `${title.slice(0, 18)}...` : title}</h2>
    </Link>
  );
}

export default MovieCard;
