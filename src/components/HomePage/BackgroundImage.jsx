"use client";

import React, { useEffect, useState } from "react";
import "./Home.css";
import Link from "next/link";
import { FaChevronCircleDown } from "react-icons/fa";
import HandleClick from "@/Functions/HandleClick";

function BackgroundImage() {
  const [imagePath, setImagePath] = useState("");
  const [data, setData] = useState({});
  const cacheKey = "background-image-data";

  useEffect(() => {
    const cachedData = localStorage.getItem(cacheKey);

    if (cachedData) {
      const parsedData = JSON.parse(cachedData);
      const now = Date.now();

      // Use cached data if not older than 2 minutes
      if (now - parsedData.timestamp < 120000) {
        setImagePath(parsedData.movieImagePath);
        setData(parsedData.data);
        return;
      }
    }

    async function fetchData() {
      try {
        const response = await fetch("/api/fetch-background-image"); // Call the API route
        const result = await response.json();
        setImagePath(result.movieImagePath);
        setData(result.data);

        // Cache data with a timestamp
        localStorage.setItem(
          cacheKey,
          JSON.stringify({
            ...result,
            timestamp: Date.now(),
          })
        );
      } catch (error) {
        console.error("Error fetching movie data:", error);
      }
    }

    fetchData();

    const intervalId = setInterval(fetchData, 60000);

    return () => clearInterval(intervalId);
  }, []);

  const handleScroll = () => {
    window.scrollBy({ top: 700, left: 0, behavior: "smooth" });
  };

  return (
    <>
      <img
        src={imagePath}
        alt="Movie Stuff Film of the week"
        id="background-image"
      />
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
          query: { mediaId: data.id, mediaType: "movie" },
        }}
        onClick={() => HandleClick(details.poster_path)}
      >
        <h1 id="trending-image-header">Trending:</h1>
        <h2 id="image-title">{data ? data.title : "Loading..."}</h2>
      </Link>
    </>
  );
}

export default BackgroundImage;
