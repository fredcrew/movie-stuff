"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
const img_url = "https://image.tmdb.org/t/p/w300";
import styles from "./TopOfWeek.module.css";

function TopOfWeek() {
  const [topFilm, setTopFilm] = useState(null);
  const [personalFilm, setPersonalFilm] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const getPersonalFilm = async () => {
      try {
        const response = await fetch("/api/getPersonalFilm");

        const { data } = await response.json();

        if (response.status !== 401) {
          setLoggedIn(true);
        }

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
    <>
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

        {personalFilm ? (
          <Link
            className={styles["filmCard"]}
            href={{
              pathname: "/MoviePage",
              query: { mediaId: personalFilm.id, mediaType: "movie" },
            }}
          >
            <img src={img_url + personalFilm.poster_path} alt="" />
            <div className={styles["text-main"]}>
              <h1>Personal Movie of the Week</h1>
              <h2>{personalFilm.title}</h2>
            </div>
          </Link>
        ) : (
          <Link
            href="/AccountPage"
            className={`${styles["filmCard"]} ${styles["filmCardPromotion"]}`}
          >
            <div className={styles["gradientBackground"]}>
              <h1>Discover Your Personalized Movie</h1>
              <h2>
                Sign up or log in to rate movies and see your Film of the Week!
              </h2>
            </div>
          </Link>
        )}
      </div>

      {loggedIn && (
        <div className={styles["reviews-button"]}>
          <Link href="/Reviews">Friend Reviews</Link>
        </div>
      )}
    </>
  );
}

export default TopOfWeek;
