"use client";

import React, { useEffect, useState } from "react";
import "./Home.css";
const img_url = "https://image.tmdb.org/t/p/original";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const trendingMoviesLink = `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}`;
import Link from "next/link";
import { FaChevronCircleDown } from "react-icons/fa";
import HandleClick from "@/Functions/HandleClick";

function BackgroundImage() {
  const [poster, setPoster] = useState("");
  const [details, setDetails] = useState({});

  const handleScroll = () => {
    window.scrollBy({ top: 700, left: 0, behavior: "smooth" });
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/todos");
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await res.json();
        setPoster(data.movieImagePath);
        setDetails(data.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return (
    <>
      <img
        src={poster}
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
          query: { mediaId: details.id, mediaType: "movie" },
        }}
        onClick={() => HandleClick(details.poster_path)}
      >
        <h1 id="trending-image-header">Trending:</h1>
        <h2 id="image-title">{details ? details.title : "Loading..."}</h2>
      </Link>
    </>
  );
}

export default BackgroundImage;
