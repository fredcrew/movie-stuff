"use client";

import React, { useState, useEffect, useCallback } from "react";
import styles from "./SearchPage.module.css";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const img_url = "https://image.tmdb.org/t/p/w300";
import HandleClick from "@/Functions/HandleClick";
import Link from "next/link";

const genreNames = {
  Action: 28,
  Adventure: 12,
  Animation: 16,
  Comedy: 35,
  Crime: 80,
  Documentary: 99,
  Drama: 18,
  Family: 10751,
  Fantasy: 14,
  History: 36,
  Horror: 27,
  Music: 10402,
  Mystery: 9648,
  Romance: 10749,
  "Sci-Fi": 878,
  "TV Movie": 10770,
  Thriller: 53,
  War: 10752,
  Western: 37,
};

const SearchPageMain = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [mediaType, setMediaType] = useState("movie");
  const [genre, setGenre] = useState(null);
  const [genres, setGenres] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const term = params.get("searchTerm");
    const isGenre = params.get("isGenre");

    if (term) {
      setSearchTerm(term);
    } else if (isGenre) {
      setGenre(isGenre);
    }
  }, [setSearchTerm]);

  useEffect(() => {
    const fetchGenres = async () => {
      if (!genre) return;
      setIsLoading(true);

      try {
        let allResults = [];
        for (let page = 1; page <= 5; page++) {
          const response = await fetch(
            `https://api.themoviedb.org/3/discover/${mediaType}?with_genres=${genreNames[genre]}&api_key=${apiKey}&page=${page}`
          );

          const data = await response.json();
          allResults = [...allResults, ...data.results];
        }
        setGenres(allResults);
      } catch (error) {
        console.error("Error fetching genres:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGenres();
  }, [mediaType, genre]);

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
          `https://api.themoviedb.org/3/search/movie?query=${searchTerm}&api_key=${apiKey}`
        );
        const { results } = await data.json();
        const sortedResults = sortResults(results);
        setSearchResults(sortedResults);
      } catch (error) {
        console.log(error);
      }
    }
    getSearchResults();
  }, [searchTerm, sortResults]);

  return (
    <>
      <div className={styles["top-menu"]}>
        <h1 className={styles["results-name"]}>
          Searching Results for: {searchTerm || genre}
        </h1>
        {!genre && (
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
        )}
      </div>

      {!genre ? (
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
                  <img
                    src={`${img_url}${search.poster_path}`}
                    alt={search.title}
                    className={styles.poster}
                  />
                  <div className={styles["movie-info"]}>
                    <h1 className={styles.title}>
                      {search.title && search.title.length > 30
                        ? search.title.slice(0, 30) + "..."
                        : search.title}
                    </h1>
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
                  <img
                    src={img_url + search.poster_path}
                    className={styles.poster}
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
                  <img
                    src={img_url + search.profile_path}
                    className={styles.poster}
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
                          <img
                            src={img_url + movie.poster_path}
                            className={styles["person-poster"]}
                            alt="moviestuff"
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
      ) : isLoading ? (
        <p style={{ color: "darkgray" }}>Loading genre results...</p>
      ) : genres && genres.length > 0 ? (
        <main className={styles["genre-movie-list"]}>
          {genres.map((genreItem, index) => (
            <Link
              key={index}
              href={{
                pathname: "/MoviePage",
                query: { mediaId: genreItem.id, mediaType: "movie" },
              }}
            >
              <img
                src={`${img_url}${genreItem.poster_path}`}
                alt={genreItem.title || genreItem.name}
                className={styles.genrePoster}
              />
            </Link>
          ))}
        </main>
      ) : (
        <main className={styles["genre-movie-list"]}>
          <p style={{ color: "darkgray" }}>No results found for this genre</p>
        </main>
      )}
    </>
  );
};

export default SearchPageMain;
