"use client";
import React from "react";
import Link from "next/link";
import { FaChevronCircleDown } from "react-icons/fa";
import HandleClick from "@/Functions/HandleClick";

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
        href={{
          pathname: "/MoviePage",
          query: { mediaId: details.data.id, mediaType: "movie" },
        }}
        onClick={() => HandleClick(details.data.poster_path)}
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
