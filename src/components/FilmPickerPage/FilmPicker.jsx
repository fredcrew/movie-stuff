"use client";

import React, { useState, useEffect, useCallback } from "react";
import styles from "./FilmPicker.module.css";
import HandleClick from "@/Functions/HandleClick";
const img_url = "https://image.tmdb.org/t/p/w500";
import Link from "next/link";

const pages = [
  "genre",
  "withoutGenre",
  "releaseDate",
  "length",
  "other",
  "recommendation",
];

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
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

const genreIDs = {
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
  "Science Fiction": 878,
  "TV Movie": 10770,
  Thriller: 53,
  War: 10752,
  Western: 37,
};

const releaseDateOptions = {
  "<1940": { gte: "1900-01-01", lte: "1939-12-31" },
  "<1960": { gte: "1900-01-01", lte: "1959-12-31" },
  "1960-1980": { gte: "1960-01-01", lte: "1979-12-31" },
  "1980-2000": { gte: "1980-01-01", lte: "1999-12-31" },
  "2000-Present": { gte: "2000-01-01", lte: "2024-12-31" },
  "2010-Present": { gte: "2010-01-01", lte: "2024-12-31" },
  "Last 30 Years": { gte: "1994-01-01", lte: "2024-12-31" },
  "Last 50 Years": { gte: "1974-01-01", lte: "2024-12-31" },
  "Give me everything!": { gte: "", lte: "" },
};

const lengthOptions = {
  "<90 mins": { lte: 90 },
  "1.5-2 hrs": { gte: 90, lte: 120 },
  "2-2.5 hrs": { gte: 120, lte: 150 },
  "2.5-3 hrs": { gte: 150, lte: 180 },
  ">3 hrs": { gte: 180 },
  Anything: { gte: "", lte: "" },
};

const extraOptions = {
  Dystopian: 4565,
  "based on novel or book": 818,
  Epic: 6917,
  intense: 321464,
  "Woman director": 187056,
  silent: 154802,
  "based on play or musical": 10181,
  "rom-com": 9799,
  sequel: 9663,
  "True story": 9672,
  christmas: 207317,
  friendship: 6054,
  "Coming of age": 10683,
  "High school": 6270,
};

const FilmPickerMain = () => {
  const [filterPage, setFilterPage] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({
    genres: [],
    withoutGenres: [],
    releasedate: "Give me everything!",
    length: "Anything",
    other: [],
  });

  const API_KEY = "bacf2fc34ab8b71db7949942e4b1d87f";
  const API_URL = "https://api.themoviedb.org/3/discover/movie";

  const [recommendations, setRecommendations] = useState([]);
  const [currentRecommendation, setCurrentRecommendation] = useState(0);

  const handleNextPage = () => {
    setFilterPage((prevPage) =>
      prevPage + 1 < pages.length ? prevPage + 1 : prevPage
    );
  };

  const handlePreviousPage = () => {
    setFilterPage((prevPage) => (prevPage - 1 >= 0 ? prevPage - 1 : prevPage));
  };

  const handleOptionSelect = (optionType, optionValue) => {
    setSelectedOptions((prevOptions) => {
      const options = Array.isArray(prevOptions[optionType])
        ? prevOptions[optionType].includes(optionValue)
          ? prevOptions[optionType].filter((opt) => opt !== optionValue)
          : [...prevOptions[optionType], optionValue]
        : optionValue;

      return { ...prevOptions, [optionType]: options };
    });
  };

  const convertGenreNamesToIds = useCallback(
    (names) =>
      Object.keys(genreNames).filter((id) => names.includes(genreNames[id])),
    []
  );

  const getReleaseDateRange = useCallback(
    (option) => releaseDateOptions[option] || {},
    []
  );

  const getLengthRange = useCallback(
    (option) => lengthOptions[option] || {},
    []
  );

  const convertExtraNamesToIds = useCallback(
    (names) => names.map((name) => extraOptions[name]),
    []
  );

  useEffect(() => {
    if (filterPage === pages.length - 1) {
      const fetchRecommendations = async () => {
        try {
          const genreIds = convertGenreNamesToIds(selectedOptions.genres);
          const withoutGenreIds = convertGenreNamesToIds(
            selectedOptions.withoutGenres
          );
          const { gte: releaseDateGte, lte: releaseDateLte } =
            getReleaseDateRange(selectedOptions.releasedate);
          const { gte: lengthGte, lte: lengthLte } = getLengthRange(
            selectedOptions.length
          );
          const extraIds = convertExtraNamesToIds(selectedOptions.other);

          const response = await fetch(
            `${API_URL}?api_key=${API_KEY}&with_genres=${genreIds.join(
              ","
            )}&without_genres=${withoutGenreIds.join(
              ","
            )}&primary_release_date.gte=${releaseDateGte}&primary_release_date.lte=${releaseDateLte}&with_runtime.gte=${lengthGte}&with_runtime.lte=${lengthLte}&with_keywords=${extraIds.join(
              ","
            )}`
          );

          const data = await response.json();
          setRecommendations(data.results);
        } catch (error) {
          console.error("Error fetching recommendations:", error);
        }
      };
      fetchRecommendations();
    }
  }, [
    filterPage,
    selectedOptions,
    convertExtraNamesToIds,
    convertGenreNamesToIds,
    getLengthRange,
    getReleaseDateRange,
  ]);

  const renderButtons = (options, optionType, displayValues = false) => (
    <section className={styles["all-buttons"]}>
      {Object.entries(options).map(([key, value]) => (
        <button
          key={key}
          className={`${styles["button"]} ${
            Array.isArray(selectedOptions[optionType])
              ? selectedOptions[optionType].includes(
                  displayValues ? key : value
                )
                ? styles["button-selected"]
                : ""
              : selectedOptions[optionType] === (displayValues ? key : value)
              ? styles["button-selected"]
              : ""
          }`}
          onClick={() =>
            handleOptionSelect(optionType, displayValues ? key : value)
          }
        >
          {displayValues ? key : key}
        </button>
      ))}
    </section>
  );

  useEffect(() => {
    document.documentElement.style.setProperty("--dominant-color", "#1C1C1C");
  }, []);

  useEffect(() => {
    if (filterPage === 5 && recommendations && currentRecommendation) {
      HandleClick(recommendations[currentRecommendation].poster_path);
    }
  }, [filterPage, currentRecommendation, recommendations]);

  return (
    <div className={styles["container"]}>
      {filterPage === 0 && (
        <main>
          <h1 className={styles["header-title"]}>What mood are you in?</h1>
          {renderButtons(genreIDs, "genres", true)}
          <div className={styles["bottom-buttons"]}>
            <button
              className={styles["back-button"]}
              onClick={handlePreviousPage}
            >
              Back
            </button>
            <button className={styles["next-button"]} onClick={handleNextPage}>
              Next
            </button>
          </div>
        </main>
      )}

      {filterPage === 1 && (
        <main>
          <h1 className={styles["header-title"]}>
            Now for what you don&#39;t want...
          </h1>
          {renderButtons(genreIDs, "withoutGenres", true)}
          <div className={styles["bottom-buttons"]}>
            <button
              className={styles["back-button"]}
              onClick={handlePreviousPage}
            >
              Back
            </button>
            <button className={styles["next-button"]} onClick={handleNextPage}>
              Next
            </button>
          </div>
        </main>
      )}

      {filterPage === 2 && (
        <main>
          <h1 className={styles["header-title"]}>
            When do you want the film to be made?
          </h1>
          {renderButtons(releaseDateOptions, "releasedate", true)}
          <div className={styles["bottom-buttons"]}>
            <button
              className={styles["back-button"]}
              onClick={handlePreviousPage}
            >
              Back
            </button>
            <button className={styles["next-button"]} onClick={handleNextPage}>
              Next
            </button>
          </div>
        </main>
      )}

      {filterPage === 3 && (
        <main>
          <h1 className={styles["header-title"]}>
            Now for the length of the Film...
          </h1>
          {renderButtons(lengthOptions, "length", true)}
          <div className={styles["bottom-buttons"]}>
            <button
              className={styles["back-button"]}
              onClick={handlePreviousPage}
            >
              Back
            </button>
            <button className={styles["next-button"]} onClick={handleNextPage}>
              Next
            </button>
          </div>
        </main>
      )}

      {filterPage === 4 && (
        <main>
          <h1 className={styles["header-title"]}>
            Let&#39;s fill in the extras...
          </h1>
          {renderButtons(extraOptions, "other", true)}
          <div className={styles["bottom-buttons"]}>
            <button
              className={styles["back-button"]}
              onClick={handlePreviousPage}
            >
              Back
            </button>
            <button className={styles["next-button"]} onClick={handleNextPage}>
              Next
            </button>
          </div>
        </main>
      )}

      {filterPage === 5 && recommendations.length > 0 && (
        <main>
          <h1 className={styles["header-title"]}>
            Your Recommendations are...
          </h1>
          <Link
            className={styles.recommendation}
            href={{
              pathname: "/MoviePage",
              query: {
                mediaId: recommendations[currentRecommendation].id,
                mediaType: "movie",
              },
            }}
            onClick={() =>
              HandleClick(recommendations[currentRecommendation].poster_path)
            }
          >
            <img
              src={img_url + recommendations[currentRecommendation].poster_path}
              alt="moviestuff"
            />
            <div>
              <h2>{recommendations[currentRecommendation].title}</h2>
              <h3>
                {recommendations[currentRecommendation].vote_average.toFixed(1)}
                <span>/10</span>
              </h3>

              <p>{recommendations[currentRecommendation].overview}</p>
            </div>
          </Link>
          <div className={styles["navigation-buttons"]}>
            <button
              className={styles["nav-button"]}
              onClick={() =>
                setCurrentRecommendation(
                  (prev) =>
                    (prev - 1 + recommendations.length) % recommendations.length
                )
              }
            >
              Previous
            </button>
            <button
              className={styles["nav-button"]}
              onClick={() =>
                setCurrentRecommendation(
                  (prev) => (prev + 1) % recommendations.length
                )
              }
            >
              Next
            </button>
          </div>
        </main>
      )}
    </div>
  );
};

export default FilmPickerMain;
