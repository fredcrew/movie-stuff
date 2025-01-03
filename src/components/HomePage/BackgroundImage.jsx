import React from "react";
import "./Home.css";

function BackgroundImage() {
  return (
    <>
      <img
        src="/nosferatu.jpg"
        alt="Movie Stuff Film of the week"
        className="background-image"
      />

      <h1 className="movie-title">Nosferatu</h1>
    </>
  );
}

export default BackgroundImage;
