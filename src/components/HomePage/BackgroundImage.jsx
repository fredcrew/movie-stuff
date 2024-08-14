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
    async function fetchBackgroundImage() {
      try {
        const response = await fetch(trendingMoviesLink);
        const moviesResponse = await response.json();
        const randomNumberMovies = Math.floor(
          Math.random() * moviesResponse.results.length
        );
        const movieId = moviesResponse.results[randomNumberMovies].id;
        const apiUrl = `https://api.themoviedb.org/3/movie/${movieId}/images?api_key=${apiKey}`;
        const imagesResponse = await (await fetch(apiUrl)).json();
        const filteredImages = imagesResponse.backdrops.filter(
          (movie) => movie.width > 2000
        );

        const randomNumberImages = Math.floor(
          Math.random() * filteredImages.length
        );

        const timestamp = new Date().getTime();

        const movieImagePath = `${img_url}${filteredImages[randomNumberImages].file_path}?t=${timestamp}`;

        const apiLink = `https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}`;
        const response2 = await fetch(apiLink);
        const movieData = await response2.json();

        if (!movieData) {
          throw new Error("Movie data not found");
        }

        const posterPath = `${img_url}${movieData.poster_path}`;
        const rating = Math.round(movieData.vote_average * 10);

        const data = {
          title: movieData.title,
          overview: movieData.overview,
          rating: rating,
          posterPath: posterPath,
          id: movieData.id,
          width: filteredImages[randomNumberImages].width,
          height: filteredImages[randomNumberImages].height,
        };

        setPoster(posterPath);
        setDetails(data);

        return { movieId, movieImagePath, data };
      } catch (error) {
        console.log("There is an error", error);
        return null;
      }
    }
    fetchBackgroundImage();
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
