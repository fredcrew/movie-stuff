"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
import styles from "./BottomSection.module.css";
import HandleClick from "@/Functions/HandleClick";
const img_url = "https://image.tmdb.org/t/p/w500";

function SimilarFilms({ mediaId, mediaType }) {
  const [similar, setSimilar] = useState([]);

  useEffect(() => {
    const getSimilar = async () => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/${mediaType}/${mediaId}/similar?api_key=${apiKey}`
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
    <section className={styles["section"]}>
      <h1 className={styles["titles"]}>Similar Films</h1>
      <div className={styles["similar-list"]}>
        {similar &&
          similar.slice(0, 12).map((film) => (
            <Link
              href={{
                pathname: "/MoviePage",
                query: {
                  mediaId: film.id,
                  mediaType: film.title ? "movie" : "tv",
                },
              }}
              onClick={() => HandleClick(film.poster_path)}
              key={film.id}
              className={styles["similar-film"]}
            >
              <Image
                src={img_url + film.poster_path}
                className={styles["similar-film-poster"]}
                width={100}
                alt="Movie Stuff"
                height={100}
              />
              <h3 className={styles["similar-film-title"]}>
                {film.title
                  ? film.title.length > 30
                    ? `${film.title.slice(0, 30)}...`
                    : film.title
                  : film.name.length > 30
                  ? `${film.name.slice(0, 30)}...`
                  : film.name}
              </h3>
            </Link>
          ))}
      </div>
    </section>
  );
}

export default SimilarFilms;
