"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import HandleClick from "@/Functions/HandleClick";
const img_url = "https://image.tmdb.org/t/p/w300";
import styles from "./TopOfWeek.module.css";

function TopOfWeek() {
  const [topFilm, setTopFilm] = useState(null);
  const [personalFilm, setPersonalFilm] = useState(null);

  useEffect(() => {
    const getPersonalFilm = async () => {
      try {
        const response = await fetch("/api/getPersonalFilm");

        const { data } = await response.json();

        if (response.status === 200) {
          setPersonalFilm(data);
        } else {
          setPersonalFilm(null);
        }
      } catch (error) {
        setPersonalFilm(null);
      }
    };
    getPersonalFilm();
  }, []);

  useEffect(() => {
    const getTopFilm = async () => {
      try {
        const response = await fetch("/api/getMovieStuffFilm");
        if (response.ok) {
          const data = await response.json();
          setTopFilm(data.data);
        } else {
          console.warn("Failed to fetch top film:", response.status);
        }
      } catch (error) {
        console.error("Failed to fetch top film:", error);
      }
    };

    getTopFilm();
  }, []);

  return (
    <div className={styles.topOfTheWeekContainer}>
      {topFilm && (
        <Link
          className={styles["filmCard"]}
          href={{
            pathname: "/MoviePage",
            query: { mediaId: topFilm.id, mediaType: "movie" },
          }}
        >
          <img src={img_url + topFilm.poster_path} alt="" />
          <div className={styles["text-main"]}>
            <h1>Movie Stuff Film of the Week</h1>
            <h2>{topFilm.title}</h2>
          </div>
        </Link>
      )}

      {personalFilm && (
        // <Link
        //   className={styles.filmCard}
        //   id={personalFilm.id}
        //   href={{
        //     pathname: "/MoviePage",
        //     query: { mediaId: personalFilm.id, mediaType: "movie" },
        //   }}
        // >
        //   <img
        //     src={img_url + personalFilm.poster_path}
        //     alt={`${personalFilm.title} poster`}
        //     className={styles.filmPoster}
        //   />
        //   <div className={styles.overlay}>
        //     <h3 className={styles.overlayText}>
        //       Your Personal Film of the Week
        //     </h3>
        //   </div>
        // </Link>

        <Link
          className={styles["filmCard"]}
          href={{
            pathname: "/MoviePage",
            query: { mediaId: personalFilm.id, mediaType: "movie" },
          }}
        >
          <img src={img_url + personalFilm.poster_path} alt="" />
          <div className={styles["text-main"]}>
            <h1>Movie Stuff Film of the Week</h1>
            <h2>{personalFilm.title}</h2>
          </div>
        </Link>
      )}
    </div>
  );
}

export default TopOfWeek;
