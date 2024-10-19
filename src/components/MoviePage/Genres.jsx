"use client";

import React, { useState } from "react";
import styles from "./TopSection.module.css";
import { enableScroll, disableScroll } from "@/Functions/Scroll";
import Link from "next/link";
import HandleClick from "@/Functions/HandleClick";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const img_url = "https://image.tmdb.org/t/p/w500";

function Genres({ genres, mediaType }) {
  const [genre, setGenre] = useState(null);
  const [films, setFilms] = useState([]);

  const genreNames = {
    28: "Action",
    12: "Adventure",
    16: "Animation",
    35: "Comedy",
    80: "Crime",
    99: "Documentary",
    18: "Drama",
    10751: "Family",
    14: "Fantasy",
    36: "History",
    27: "Horror",
    10402: "Music",
    9648: "Mystery",
    10749: "Romance",
    878: "Sci-Fi",
    10770: "TV Movie",
    53: "Thriller",
    10752: "War",
    37: "Western",
  };

  const getFilm = async (id, page = 1) => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/discover/${mediaType}?with_genres=${id}&api_key=${apiKey}&page=${page}`
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error("Failed to fetch films:", error);
      return [];
    }
  };
  const activateGenre = async (id) => {
    setGenre(id);
    disableScroll();
    const [resultsPage1, resultsPage2, resultsPage3, resultsPage4] =
      await Promise.all([
        getFilm(id, 1),
        getFilm(id, 2),
        getFilm(id, 3),
        getFilm(id, 4),
      ]);
    const combinedResults = [
      ...resultsPage1,
      ...resultsPage2,
      ...resultsPage3,
      ...resultsPage4,
    ];

    setFilms(combinedResults);
  };

  const deactivateGenre = () => {
    enableScroll();
    setGenre(null);
  };

  return (
    <>
      <div className={styles["detail-bit"]}>
        <p className={styles["detail-title"]}>GENRES</p>
        <div
          className={styles["detail-content"]}
          style={{
            overflowX: genres.length > 3 ? "scroll" : "hidden",
          }}
        >
          {genres.map((genre, index) => (
            <p key={index} onClick={() => activateGenre(genre.id)}>
              {genreNames[genre.id]}
            </p>
          ))}
        </div>
      </div>

      {genre && (
        <section className={styles["backdrop"]} onClick={deactivateGenre}>
          <div className={styles["genre-films-parent"]}>
            <h1>
              {mediaType === "movie" ? "Movies" : "TV"} in: {genreNames[genre]}
            </h1>
            <div className={styles["genre-films"]}>
              {films && films.length > 0 ? (
                films.map((film) => (
                  <Link
                    href={{
                      pathname: "/MoviePage",
                      query: { mediaId: film.id, mediaType: "movie" },
                    }}
                    onClick={() => HandleClick(film.poster_path)}
                    key={film.poster_path}
                  >
                    <img src={img_url + film.poster_path} alt="film poster" />
                  </Link>
                ))
              ) : (
                <h1>No Results found</h1>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default Genres;
