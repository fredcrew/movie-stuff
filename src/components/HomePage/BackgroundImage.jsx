"use client";

import React, { useEffect, useState } from "react";
import "./Home.css";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const img_url = "https://image.tmdb.org/t/p/original";

function BackgroundImage() {
  const [imagePath, setImagePath] = useState("");

  useEffect(() => {
    const getImage = async () => {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/693134/images?api_key=${apiKey}`
      );

      const data = await response.json();

      const image = data.backdrops[2];

      setImagePath(img_url + image.file_path);
    };

    getImage();
  }, []);

  return (
    <>
      <img
        src={imagePath}
        alt="Movie Stuff Film of the week"
        className="background-image"
      />
      <div className="movie-stuff-intro-main">
        <h1>WELCOME TO</h1>
        <h3>MOVIE STUFF </h3>
      </div>
    </>
  );
}

export default BackgroundImage;
