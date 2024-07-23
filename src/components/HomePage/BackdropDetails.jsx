"use client";
import React from "react";
import Link from "next/link";
const img_url = "https://image.tmdb.org/t/p/w500";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
import { FaChevronCircleDown } from "react-icons/fa";

function BackdropDetails({ details }) {
  const handleScroll = () => {
    window.scrollBy({ top: 700, left: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="movie-stuff-intro-main">
        <h1>WELCOME TO MOVIE STUFF</h1>
        <h3>
          <span>Rate</span> <span>Discover</span> <span>Share</span>
        </h3>
        <FaChevronCircleDown className="arrow" onClick={handleScroll} />
      </div>

      <Link
        className="image-details-whole"
        // onMouseEnter={() => HandleClick(movieImageID, BackgroundPath, "movie")}
        href="/MoviePage"
      >
        <h1 id="trending-image-header">Trending:</h1>
        <h2 id="image-title">
          {details.data ? details.data.title : "Loading..."}
        </h2>
      </Link>
    </>
  );
}

export default BackdropDetails;
