"use client";
import React, { useRef, useState, useEffect, useCallback } from "react";
import styles from "./Discover.module.css";
const apikey = "bacf2fc34ab8b71db7949942e4b1d87f";
import Link from "next/link";
import HandleClick from "@/Functions/HandleClick";
const imageURL = "https://image.tmdb.org/t/p/w500";

function Discover() {
  const [people, setPeople] = useState("");
  const [results, setResults] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const dropdownRef = useRef(null);
  const [isDropdownVisible, setDropdownVisible] = useState(false);

  const [minRating, setMinRating] = useState(50);

  const [discoverMovie, setDiscoverMovie] = useState({
    personID: "",
    selectedGenres: [],
    lteRuntime: "",
    gteRuntime: "",
    lteRelease: "",
    gteRelease: "",
  });

  const genreIDs = {
    Action: 28,
    "Sci-Fi": 878,
    Drama: 18,
    Comedy: 35,
    Romance: 10749,
    Western: 37,
    Horror: 27,
    Musical: 10402,
    Adventure: 12,
    War: 10752,
    Fantasy: 14,
    Thriller: 53,
    Crime: 80,
    Family: 10751,
    Mystery: 9648,
    Western: 37,
  };

  const movieLength = [
    "Select Film Lengths...",
    "<90 mins",
    "90-120 mins",
    "120-150 mins",
    "150-180 mins",
    ">180 mins",
  ];

  const lengthValues = {
    "<90 mins": { lte: 90 },
    "90-120 mins": { lte: 120, gte: 90 },
    "120-150 mins": { lte: 150, gte: 120 },
    "150-180 mins": { lte: 180, gte: 150 },
    ">180 mins": { gte: 180 },
  };

  const releaseDate = [
    "Select Release Dates...",
    "<1940",
    "1940-1960",
    "1960-1980",
    "1980-2000",
    "2000-Present",
  ];

  const releaseValues = {
    "<1940": { lte: "1940-01-01", gte: "1900-01-01" },
    "1940-1960": { lte: "1960-01-01", gte: "1940-01-01" },
    "1960-1980": { lte: "1980-01-01", gte: "1960-01-01" },
    "1980-2000": { lte: "2000-01-01", gte: "1980-01-01" },
    "2000-Present": { gte: "2000-01-01" },
  };

  const handleOutsideClick = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setDropdownVisible(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const handleLengthClick = (length) => {
    if (lengthValues[length]) {
      const lengths = lengthValues[length];
      setDiscoverMovie((prev) => ({
        ...prev,
        gteRuntime: lengths.gte || "",
        lteRuntime: lengths.lte || "",
      }));
    } else {
      setDiscoverMovie((prev) => ({
        ...prev,
        gteRuntime: "",
        lteRuntime: "",
      }));
    }
  };

  const handleReleaseClick = (release) => {
    if (releaseValues[release]) {
      const dates = releaseValues[release];
      setDiscoverMovie((prev) => ({
        ...prev,
        gteRelease: dates.gte || "",
        lteRelease: dates.lte || "",
      }));
    } else {
      setDiscoverMovie((prev) => ({
        ...prev,
        gteRelease: "",
        lteRelease: "",
      }));
    }
  };

  const getPeople = async (searchTerm) => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/person?query=${searchTerm}&api_key=${apikey}`
      );

      const data = await response.json();

      setPeople(data.results.slice(0, 4));
    } catch (error) {
      console.log(error);
    }
  };

  const handleGenreSelect = (genre) => {
    setDiscoverMovie((prevState) => {
      const isSelected = prevState.selectedGenres.includes(genre);

      const newSelectedGenres = isSelected
        ? prevState.selectedGenres.filter(
            (selectedGenre) => selectedGenre !== genre
          )
        : [...prevState.selectedGenres, genre];

      return {
        ...prevState,
        selectedGenres: newSelectedGenres,
      };
    });
  };

  const handlePersonClick = (personid) => {
    setDiscoverMovie((prevState) => ({
      ...prevState,
      personID: personid,
    }));
  };

  const getFilms = useCallback(async () => {
    const {
      personID,
      selectedGenres,
      lteRuntime,
      gteRuntime,
      lteRelease,
      gteRelease,
    } = discoverMovie;

    let queries = [];

    if (personID !== "") {
      queries.push(`with_people=${personID}`);
    }

    if (lteRelease !== "") {
      queries.push(`primary_release_date.lte=${lteRelease}`);
    }

    if (gteRelease !== "") {
      queries.push(`primary_release_date.gte=${gteRelease}`);
    }

    if (gteRuntime !== "") {
      queries.push(`with_runtime.gte=${gteRuntime}`);
    }

    if (lteRuntime !== "") {
      queries.push(`with_runtime.lte=${lteRuntime}`);
    }

    queries.push(`vote_average.gte=${minRating / 10}`);

    if (selectedGenres.length > 0) {
      queries.push(`with_genres=${selectedGenres.join(",")}`);
    }

    const queryString = queries.length > 0 ? `&${queries.join("&")}` : "";

    try {
      const fetchPage = async (page) => {
        const response = await fetch(
          `https://api.themoviedb.org/3/discover/movie?api_key=${apikey}&page=${page}${queryString}`
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.status_message || "Failed to fetch data");
        }

        return data.results;
      };

      const [page1Results, page2Results] = await Promise.all([
        fetchPage(1),
        fetchPage(2),
      ]);

      const combinedResults = [...page1Results, ...page2Results];

      const uniqueResults = Array.from(
        new Map(combinedResults.map((movie) => [movie.id, movie])).values()
      );

      setResults(uniqueResults);
    } catch (error) {
      console.log(error);
    }
  }, [discoverMovie, minRating]);

  useEffect(() => {
    getFilms();
  }, [discoverMovie, getFilms, minRating]);

  useEffect(() => {
    if (searchValue === "") {
      setDiscoverMovie((prev) => ({
        ...prev,
        personID: "",
      }));
    }
  }, [searchValue]);

  return (
    <>
      <section className={styles["top-section"]}>
        <img
          src="/lionKing.jpg"
          alt="Top Image"
          className={styles["top-image"]}
        />

        <img
          src="/DalleImage.png"
          alt="background-image"
          className={styles["background-image"]}
        />

        <div className={styles["genres-section"]}>
          {Object.keys(genreIDs).map((genreName) => {
            const genreID = genreIDs[genreName];
            const isSelected = discoverMovie.selectedGenres.includes(genreID);

            return (
              <button
                key={genreName}
                className={`${styles["genre-button"]} ${
                  isSelected ? styles["selected"] : ""
                }`}
                onClick={() => handleGenreSelect(genreID)}
              >
                {genreName}
              </button>
            );
          })}
        </div>

        <section className={styles["middle-row"]}>
          <select
            className={styles["dropdown"]}
            onChange={(e) => handleReleaseClick(e.target.value)}
          >
            {releaseDate.map((date) => (
              <option key={date} value={date}>
                {date}
              </option>
            ))}
          </select>

          <select
            className={styles["dropdown"]}
            onChange={(e) => handleLengthClick(e.target.value)}
          >
            {movieLength.map((length) => (
              <option key={length} value={length}>
                {length}
              </option>
            ))}
          </select>

          <div ref={dropdownRef}>
            <input
              type="text"
              placeholder="Search by person..."
              value={searchValue}
              onChange={(e) => {
                getPeople(e.target.value);
                setSearchValue(e.target.value);
                setDropdownVisible(true);
              }}
              className={styles["search-bar"]}
            />

            {isDropdownVisible && (
              <div className={styles["search-dropdown"]}>
                {Array.isArray(people) && people.length > 0 ? (
                  people.map((person) => (
                    <div
                      className={styles["person-result"]}
                      key={person.id}
                      onClick={() => {
                        handlePersonClick(person.id);
                        setPeople("");
                        setSearchValue(person.name);
                        setDropdownVisible(false);
                      }}
                    >
                      <img
                        src={imageURL + person.profile_path}
                        alt="moviestuff"
                      />
                      <h1>{person.name}</h1>
                    </div>
                  ))
                ) : (
                  <div></div>
                )}
              </div>
            )}
          </div>
        </section>
        <div className={styles["slider-container"]}>
          <input
            className={styles["rating-slider"]}
            type="range"
            min="0"
            max="100"
            step="5"
            value={minRating}
            onChange={(e) => setMinRating(Number(e.target.value))}
          />
          <p className={styles["slider-value"]}>
            Minimum Rating:{" "}
            <span style={{ fontSize: "25px" }}>{minRating}%</span>
          </p>
        </div>
      </section>

      <section className={styles["results-section"]}>
        <div className={styles["results"]}>
          {Array.isArray(results) && results.length > 0 ? (
            results.map((movie) => (
              <Link
                className={styles["result"]}
                key={movie.id}
                href={{
                  pathname: "/MoviePage",
                  query: {
                    mediaId: movie.id,
                    mediaType: movie.title ? "movie" : "tv",
                  },
                }}
                onClick={() => HandleClick(movie.poster_path)}
              >
                <img src={imageURL + movie.poster_path} alt="moviestuff" />
              </Link>
            ))
          ) : (
            <div className={styles["no-results-message"]}>No results</div>
          )}
        </div>
      </section>
    </>
  );
}

export default Discover;
