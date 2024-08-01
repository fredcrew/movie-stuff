"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import "./MovieCard.css";
import ColorThief from "colorthief";

function MovieCard({
  title,
  posterPath,
  id,
  overview,
  voteAverage,
  imgURL,
  name,
  voteCount,
  mediaType,
}) {
  const rating = Math.round(voteAverage * 10);

  const filmData = { title, overview, rating, posterPath, id, name, voteCount };

  const [backgroundColor, setBackgroundColor] = useState("");

  useEffect(() => {
    setBackgroundColor("black");
    document.documentElement.style.setProperty("--dominant-color", "black");
  }, []);

  const handleMouseEnter = async () => {
    const img = document.createElement("img");
    img.crossOrigin = "Anonymous";
    img.src = `https://image.tmdb.org/t/p/w500${filmData.posterPath}?api_key=bacf2fc34ab8b71db7949942e4b1d87f`;
    try {
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });
      const colorThief = new ColorThief();
      const dominantColor = colorThief.getColor(img);
      const darkenedColor = dominantColor.map((component) =>
        Math.round(component / 3.5)
      );
      const darkenedColorString = `rgb(${darkenedColor.join(",")})`;
      setBackgroundColor(darkenedColorString);
      document.documentElement.style.setProperty(
        "--dominant-color",
        darkenedColorString
      );
    } catch (error) {
      console.error("Error extracting colors:", error);
    }
  };

  const handleMouseLeave = () => {
    document.documentElement.style.setProperty("--dominant-color", "black");
  };

  const handleClick = () => {
    sessionStorage.setItem("backgroundColor", backgroundColor);
  };

  function getRating() {
    if (voteCount === 0) {
      return "N/A";
    } else {
      return `${Math.round(voteAverage * 10)}%`;
    }
  }

  return (
    <div className="movie-display">
      <Link
        id={id}
        onClick={handleClick}
        href={{
          pathname: "/MoviePage",
          query: { mediaId: id, mediaType },
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <Image
          src={`${imgURL}${posterPath}`}
          alt={title}
          className="poster"
          width={200}
          height={500}
        />
        <div className="text-section">
          <h1>{title}</h1>
          <h3>{getRating()}</h3>
        </div>
      </Link>

      <div className="image-container">
        <Image
          // src={movieImagePath}
          src="https://image.tmdb.org/t/p/original/p6AbOJvMQhBmffd0PIv0u8ghWeY.jpg?api_key=bacf2fc34ab8b71db7949942e4b1d87f"
          alt="Movie Stuff Film of the week"
          id="background-image"
          width={200}
          height={100}
        />
      </div>
    </div>
  );
}

export default MovieCard;
