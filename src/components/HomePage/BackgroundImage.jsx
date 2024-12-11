import React from "react";
import "./Home.css";
const img_url = "https://image.tmdb.org/t/p/original";

function BackgroundImage() {
  const filePath = "/rOmUuQEZfPXglwFs5ELLLUDKodL.jpg";

  const imagePath = img_url + filePath;

  return (
    <>
      <img
        src={imagePath}
        alt="Movie Stuff Film of the week"
        className="background-image"
      />

      <h1 className="movie-title">Dune: Part 2</h1>
    </>
  );
}

export default BackgroundImage;
