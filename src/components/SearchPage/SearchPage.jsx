"use client";

import React, { useState, useEffect, useCallback } from "react";
import styles from "./SearchPage.module.css";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const img_url = "https://image.tmdb.org/t/p/w500";
import HandleClick from "@/Functions/HandleClick";
import Image from "next/image";
import Link from "next/link";

const SearchPageMain = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [mediaType, setMediaType] = useState("movie");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const term = params.get("searchTerm");
    if (term) {
      setSearchTerm(term);
    }
  }, [setSearchTerm]);

  const sortResults = useCallback(
    (results) => {
      const withProfilePath = results.filter((result) =>
        mediaType === "person" ? result.profile_path : result.poster_path
      );
      const withoutProfilePath = results.filter((result) =>
        mediaType === "person" ? !result.profile_path : !result.poster_path
      );
      return [...withProfilePath, ...withoutProfilePath];
    },
    [mediaType]
  );

  useEffect(() => {
    async function getSearchResults() {
      try {
        const data = await fetch(
          `https://api.themoviedb.org/3/search/${mediaType}?query=${searchTerm}&api_key=${apiKey}`
        );
        const { results } = await data.json();
        const sortedResults = sortResults(results);
        setSearchResults(sortedResults);
      } catch (error) {
        console.log(error);
      }
    }
    getSearchResults();
  }, [searchTerm, mediaType, sortResults]);

  return (
    <>
      <div className={styles["top-menu"]}>
        <h1 className={styles["results-name"]}>
          Searching Results for: {searchTerm}
        </h1>
        <div className={styles["buttons-main"]}>
          <button
            className={styles["button"]}
            onClick={() => setMediaType("movie")}
          >
            Movies
          </button>
          <button
            className={styles["button"]}
            onClick={() => setMediaType("tv")}
          >
            Shows
          </button>
          <button
            className={styles["button"]}
            onClick={() => setMediaType("person")}
          >
            People
          </button>
        </div>
      </div>

      <main className={styles["movie-list"]}>
        {searchResults.map((search) => (
          <div key={search.id}>
            {mediaType === "movie" && (
              <Link
                href={{
                  pathname: "/MoviePage",
                  query: { mediaId: search.id, mediaType: "movie" },
                }}
                className={styles.media}
                onClick={() => HandleClick(search.poster_path)}
              >
                <Image
                  src={`${img_url}${search.poster_path}`}
                  alt={search.title}
                  className={styles.poster}
                  width={130}
                  height={100}
                />
                <div className={styles["movie-info"]}>
                  <h1 className={styles.title}>{search.title}</h1>
                  <h3 className={styles.release}>
                    {search.release_date
                      ? search.release_date.substring(0, 4)
                      : ""}
                  </h3>
                  <p className={styles.overview}>{search.overview}</p>
                </div>
                <h1 className={styles.rating}>
                  {search.vote_count !== 0
                    ? `${Math.round(search.vote_average * 10)}%`
                    : "N/A"}
                </h1>
              </Link>
            )}

            {mediaType === "tv" && (
              <Link
                href={{
                  pathname: "/MoviePage",
                  query: { mediaId: search.id, mediaType: "tv" },
                }}
                className={styles.media}
                onClick={() => HandleClick(search.poster_path)}
              >
                <Image
                  src={img_url + search.poster_path}
                  className={styles.poster}
                  width={100}
                  height={100}
                  alt="moviestuff"
                />
                <div className={styles["movie-info"]}>
                  <h1 className={styles.title}>{search.name}</h1>
                  <h3 className={styles.release}>
                    {search.first_air_date
                      ? search.first_air_date.substring(0, 4)
                      : ""}
                  </h3>
                  <p className={styles.overview}>{search.overview}</p>
                </div>
                <h1 className={styles.rating}>
                  {search.vote_count !== 0
                    ? `${Math.round(search.vote_average * 10)}%`
                    : "N/A"}
                </h1>
              </Link>
            )}

            {mediaType === "person" && (
              <div className={styles.media}>
                <Image
                  src={img_url + search.profile_path}
                  className={styles.poster}
                  width={100}
                  height={100}
                  alt="moviestuff"
                />
                <div
                  className={`${styles["movie-info"]} ${styles["person-info"]}`}
                >
                  <h1 className={styles.title}>{search.name}</h1>
                  <h3 className={styles.release}>
                    {search.known_for_department}
                  </h3>
                  <p className={styles.overview}>{search.overview}</p>
                </div>

                <section className={styles["person-known-for"]}>
                  {search.known_for &&
                    Array.isArray(search.known_for) &&
                    search.known_for.map((movie) => (
                      <div className={styles["person-movie"]} key={movie.id}>
                        <Image
                          src={img_url + movie.poster_path}
                          className={styles["person-poster"]}
                          alt="moviestuff"
                          height={100}
                          width={100}
                        />
                        <h2 className={styles["person-known-for-title"]}>
                          {movie.title}
                        </h2>
                      </div>
                    ))}
                </section>
              </div>
            )}
          </div>
        ))}
      </main>
    </>
  );
};

export default SearchPageMain;
