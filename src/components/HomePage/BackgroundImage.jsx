import React from "react";
import "./Home.css";
const img_url = "https://image.tmdb.org/t/p/original";

function BackgroundImage() {
  return (
    <>
      <img
        src="/MoanaBackground.jpg"
        alt="Movie Stuff Film of the week"
        className="background-image"
      />

      {/* <h1 className="movie-title">Moana 2</h1> */}
    </>
  );
}

export default BackgroundImage;
