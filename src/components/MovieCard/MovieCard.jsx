"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import HandleClick from "@/Functions/HandleClick";
import "./MovieCard.css";
const img_url = "https://image.tmdb.org/t/p/w300";

function MovieCard({
  title,
  posterPath,
  id,
  voteAverage,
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
      <img src={`${img_url}${posterPath}`} alt={title} className="poster" />
      <h3 className="movie-score">{getRating()}</h3>
      <h2>{title.length > 18 ? `${title.slice(0, 18)}...` : title}</h2>
    </Link>
  );
}

export default MovieCard;
