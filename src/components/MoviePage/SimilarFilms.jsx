"use client";

import React, { useState, useEffect } from "react";
import styles from "./MiddleSection.module.css";
import Link from "next/link";
import HandleClick from "@/Functions/HandleClick";
const img_url = "https://image.tmdb.org/t/p/w500";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

function SimilarFilms({ mediaId, mediaType }) {
  const [similar, setSimilar] = useState([]);

  useEffect(() => {
    const getSimilar = async () => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/${mediaType}/${mediaId}/recommendations?api_key=${apiKey}`
        );

        const data = await response.json();
        setSimilar(data.results);
      } catch (error) {
        console.log(error);
      }
    };
    getSimilar();
  }, [mediaId, mediaType]);

  return (
    <>
      <section className={styles["similar-section"]}>
        <button className={styles["heading"]}>Recommended</button>
        <div className={styles["similar-films-parent"]}>
          {similar &&
            similar.slice(0, 16).map((film) => (
              <Link
                href={{
                  pathname: "/MoviePage",
                  query: {
                    mediaId: film.id,
                    mediaType: film.title ? "movie" : "tv",
                  },
                }}
                key={film.id}
                className={styles["similar-film"]}
                onClick={() => HandleClick(film.poster_path)}
              >
                <img
                  src={img_url + film.poster_path}
                  className={styles["similar-film-poster"]}
                  alt="Movie Stuff"
                />
              </Link>
            ))}
        </div>
      </section>
    </>
  );
}

export default SimilarFilms;
