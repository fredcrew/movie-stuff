"use client";
import React, { useState, useEffect, useCallback } from "react";
import styles from "./Discover.module.css";
const apikey = "bacf2fc34ab8b71db7949942e4b1d87f";
import { FaArrowsUpDown } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";
import HandleClick from "@/Functions/HandleClick";
const imageURL = "https://image.tmdb.org/t/p/w500";

function useViewportWidth() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 0
  );

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
}
function Discover() {
  const [genreDropdownShowing, setGenreDropdownShowing] = useState(false);
  const [people, setPeople] = useState("");
  const [selectedPerson, setSelectedPerson] = useState("");
  const [results, setResults] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const viewportWidth = useViewportWidth();
  const isSmallScreen = viewportWidth < 1150;

  const [discoverMovie, setDiscoverMovie] = useState({
    personID: "",
    selectedGenres: [],
    lteRuntime: "",
    gteRuntime: "",
    lteRelease: "",
    gteRelease: "",
    gteRating: "",
    lteRating: "",
  });

  const genres = [
    "Action",
    "Sci-Fi",
    "Drama",
    "Comedy",
    "Romance",
    "Western",
    "Horror",
    "Musical",
  ];

  const genreIDs = {
    Action: 28,
    "Sci-Fi": 878,
    Drama: 18,
    Comedy: 35,
    Romance: 10749,
    Western: 37,
    Horror: 27,
    Musical: 10402,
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

  const voteAverages = [
    "Select Ratings...",
    "<50%",
    "50%-65%",
    "65%-80%",
    "80%-90%",
    "90%-100%",
    "75%-100%",
  ];

  const voteValues = {
    "<50%": { lte: "5", gte: "0" },
    "50%-65%": { lte: "6.5", gte: "5" },
    "65%-80%": { lte: "8", gte: "6.5" },
    "80%-90%": { lte: "9", gte: "8" },
    "90%-100%": { lte: "10", gte: "9" },
    "75%-100%": { lte: "10", gte: "7.5" },
  };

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

  const handleScoreClick = (score) => {
    if (voteValues[score]) {
      const rating = voteValues[score];
      setDiscoverMovie((prev) => ({
        ...prev,
        gteRating: rating.gte || "",
        lteRating: rating.lte || "",
      }));
    } else {
      setDiscoverMovie((prev) => ({
        ...prev,
        gteRating: "",
        lteRating: "",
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
      const isSelected = prevState.selectedGenres.includes(genreIDs[genre]);

      const newSelectedGenres = isSelected
        ? prevState.selectedGenres.filter(
            (selectedGenre) => selectedGenre !== genreIDs[genre]
          )
        : [...prevState.selectedGenres, genreIDs[genre]];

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
      gteRating,
      lteRating,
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

    if (gteRating !== "") {
      queries.push(`vote_average.gte=${gteRating}`);
    }

    if (lteRating !== "") {
      queries.push(`vote_average.lte=${lteRating}`);
    }

    if (selectedGenres.length > 0) {
      queries.push(`with_genres=${selectedGenres.join(",")}`);
    }

    const queryString = queries.length > 0 ? `&${queries.join("&")}` : "";

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${apikey}${queryString}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.status_message || "Failed to fetch data");
      }

      const totalPageNo = Math.ceil(data.results.length / 5);

      setTotalPages(totalPageNo);

      setResults(data.results);
    } catch (error) {
      console.log(error);
    }
  }, [discoverMovie]);

  useEffect(() => {
    setCurrentPage(1);
    getFilms();
  }, [discoverMovie, getFilms]);

  useEffect(() => {
    if (searchValue === "") {
      setDiscoverMovie((prev) => ({
        ...prev,
        personID: "",
      }));
    }
  }, [searchValue]);

  const number = isSmallScreen ? 1 : 5;

  const startIndex = (currentPage - 1) * number;
  const endIndex = startIndex + number;

  return (
    <>
      <section className={styles["top-section"]}>
        <h1>Start a search:</h1>

        <div className={styles["dropdown-section"]}>
          <button
            className={styles["selectButton"]}
            onClick={() => setGenreDropdownShowing(!genreDropdownShowing)}
            style={{
              borderRadius: genreDropdownShowing ? "5px 5px 0 0" : "5px",
            }}
          >
            Select Genres...
            <span>
              <FaArrowsUpDown />
            </span>
          </button>
          <div
            className={styles["dropdown"]}
            style={{ display: genreDropdownShowing ? "flex" : "none" }}
          >
            {genres.map((genre) => (
              <label key={genre}>
                <input
                  type="checkbox"
                  name={genre}
                  value="Action"
                  className={styles["checkbox"]}
                  onChange={() => {
                    handleGenreSelect(genre);
                  }}
                />
                <span key={genre}>{genre}</span>
              </label>
            ))}
          </div>
        </div>

        <select
          className={styles["length-dropdown"]}
          onChange={(e) => handleLengthClick(e.target.value)}
        >
          {movieLength.map((length) => (
            <option key={length} value={length}>
              {length}
            </option>
          ))}
        </select>

        <select
          className={styles["length-dropdown"]}
          onChange={(e) => handleReleaseClick(e.target.value)}
        >
          {releaseDate.map((date) => (
            <option key={date} value={date}>
              {date}
            </option>
          ))}
        </select>

        <select
          className={styles["length-dropdown"]}
          onChange={(e) => handleScoreClick(e.target.value)}
        >
          {voteAverages.map((score) => (
            <option key={score} value={score}>
              {score}
            </option>
          ))}
        </select>

        <div>
          <input
            type="text"
            placeholder="Search by person..."
            value={searchValue}
            onChange={(e) => {
              getPeople(e.target.value);
              setSearchValue(e.target.value);
            }}
            className={styles["search"]}
          />

          <div className={styles["search-dropdown"]}>
            {Array.isArray(people) && people.length > 0 ? (
              people.map((person) => (
                <div
                  className={styles["person-result"]}
                  key={person.id}
                  onClick={() => {
                    handlePersonClick(person.id);
                    setSelectedPerson(person.name);
                    setPeople("");
                    setSearchValue(person.name);
                  }}
                >
                  <Image
                    src={imageURL + person.profile_path}
                    width={100}
                    height={100}
                    alt="moviestuff"
                  />
                  <h1>{person.name}</h1>
                </div>
              ))
            ) : (
              <div></div>
            )}
          </div>
        </div>
      </section>

      <section className={styles["results-section"]}>
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        ></button>

        <div className={styles["results"]}>
          {Array.isArray(results) && results.length > 0 ? (
            results.slice(startIndex, endIndex).map((movie) => (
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
                <Image
                  src={imageURL + movie.poster_path}
                  width={100}
                  height={100}
                  alt="moviestuff"
                />
                <h1>{movie.title}</h1>
                <div className={styles["result-bottom-details"]}>
                  <p>{movie.release_date.substring(0, 4)}</p>
                  <p>{Math.round(movie.vote_average * 10)}%</p>
                </div>
              </Link>
            ))
          ) : (
            <div className={styles["no-results-message"]}>No results</div>
          )}
        </div>
        <button
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === totalPages}
        >
          {">"}
        </button>
      </section>
    </>
  );
}

export default Discover;
