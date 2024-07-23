"use client";

import React, { useEffect, useState } from "react";
import styles from "./MyRatedSection.module.css";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const imageURL = "https://image.tmdb.org/t/p/w500";
import Stars from "../../../Functions/Stars";
import Link from "next/link";
import Image from "next/image";

function MyRatedSection() {
  const [reviewedFilms, setReviewedFilms] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const formatDate = (dateString) => {
    const date = new Date(dateString);

    const day = date.getDate();
    const month = date.toLocaleString("default", { month: "long" });
    const year = date.getFullYear();
    const daySuffix =
      day % 10 === 1 && day !== 11
        ? "st"
        : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
        ? "rd"
        : "th";
    const formattedDate = `${day}${daySuffix} ${month} ${year}`;

    return formattedDate;
  };

  const getRatedFilms = async () => {
    try {
      const resp = await fetch("/api/getRatedFilms");

      const datas = await resp.json();

      const data = datas.response;

      const filmsWithDetails = await Promise.all(
        data.map(async (film) => {
          try {
            const mediaType = film.MediaType;
            const response = await fetch(
              `https://api.themoviedb.org/3/${mediaType}/${film.mediaID}?api_key=${apiKey}`
            );
            const filmDetails = await response.json();

            const titleKey = mediaType === "movie" ? "Title" : "Name";

            return {
              ...film,
              [titleKey]: filmDetails.title || filmDetails.name || "Untitled",
              Poster: filmDetails.poster_path
                ? imageURL + filmDetails.poster_path
                : null,
              MediaType: mediaType,
              Genres: filmDetails.genres || [],
            };
          } catch (error) {
            console.error("Error fetching film details:", error);
            return { ...film, Title: "Film Title Unavailable" };
          }
        })
      );

      setReviewedFilms(filmsWithDetails);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getRatedFilms();
  }, []);

  const handleClick = (id) => {
    sessionStorage.setItem("chosenFilm", JSON.stringify(id));
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleFilterChange = (filter) => {
    setFilterType(filter);
  };

  const handleGenreChange = (event) => {
    setSelectedGenre(event.target.value);
  };

  const handleSortChange = (event) => {
    setSortBy(event.target.value);
  };

  const filterFilms = (films, searchTerm) => {
    const compareByRating = (a, b) => a.Rating - b.Rating;
    const compareByRatingReverse = (a, b) => b.Rating - a.Rating;

    let filteredFilms = films.filter((film) => {
      const title = film.Title || film.Name;

      let matchesSearch = title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      let matchesMediaType =
        filterType === "all" || film.MediaType === filterType;
      let matchesGenre =
        selectedGenre === "" ||
        film.Genres.map((genre) => genre.name.toLowerCase()).includes(
          selectedGenre.toLowerCase()
        );

      return matchesSearch && matchesMediaType && matchesGenre;
    });

    if (sortBy === "highest") {
      filteredFilms.sort(compareByRating);
    } else if (sortBy === "lowest") {
      filteredFilms.sort(compareByRatingReverse);
    }

    return filteredFilms;
  };

  const filteredFilms = filterFilms(reviewedFilms, searchTerm);

  return (
    <section className={styles.whole}>
      <section className={styles["top-section"]}>
        <div className={styles["buttons-main"]}>
          <button
            className={`${styles.buttons} ${
              filterType === "all" ? styles.active : ""
            }`}
            onClick={() => handleFilterChange("all")}
          >
            All
          </button>
          <button
            className={`${styles.buttons} ${
              filterType === "movie" ? styles.active : ""
            }`}
            onClick={() => handleFilterChange("movie")}
          >
            Movies
          </button>
          <button
            className={`${styles.buttons} ${
              filterType === "tv" ? styles.active : ""
            }`}
            onClick={() => handleFilterChange("tv")}
          >
            TV Shows
          </button>
        </div>

        <div className={styles.topright}>
          <select
            className={styles.options}
            value={selectedGenre}
            onChange={handleGenreChange}
          >
            <option value="">Filter By genre</option>
            <option value="romance">Romance</option>
            <option value="action">Action</option>
            <option value="comedy">Comedy</option>
            <option value="sci-fi">Sci-Fi</option>
            <option value="drama">Drama</option>
            <option value="horror">Horror</option>
            <option value="other">Other</option>
          </select>

          <select
            name=""
            className={styles.options}
            value={sortBy}
            onChange={handleSortChange}
          >
            <option value="default">Sort By</option>
            <option value="highest">Highest Rated First</option>
            <option value="lowest">Lowest Rated First</option>
          </select>

          <input
            type="text"
            name=""
            className={styles.searchbar}
            placeholder="Search..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>
      </section>

      <section className={styles["media-main"]}>
        {filteredFilms &&
          filteredFilms.reverse().map((review, index) => (
            <Link
              href="/MoviePage"
              className={styles["movie"]}
              onClick={() => handleClick(review.filmId)}
              key={index}
            >
              <div className={styles["movie-poster-details"]}>
                <Image
                  src={review.Poster}
                  className={styles.poster}
                  alt="Movie Poster"
                  width={100}
                  height={100}
                />
                <div className={styles["movie-details"]}>
                  <h1>{review.Title ? review.Title : review.Name}</h1>
                  <div className={styles["all-scores"]}>
                    <h2
                      className={`${styles.score} ${styles["small-screen-score"]}`}
                      style={{
                        color:
                          review.Rating <= 2
                            ? "red"
                            : review.Rating >= 4
                            ? "green"
                            : "yellow",
                      }}
                    >
                      {review.Rating}
                      <span>/5</span>
                    </h2>

                    <div
                      className={`${styles.ratings} ${styles["small-screen-ratings"]}`}
                    >
                      <h3>
                        A: <span>{review.Acting}</span>
                      </h3>
                      <h3>
                        S: <span>{review.Story}</span>
                      </h3>
                      <h3>
                        D: <span>{review.Directing}</span>
                      </h3>
                    </div>
                  </div>
                  <p>{review.Review}</p>
                  <ul
                    className={`${styles.descriptions} ${styles["small-screen-descriptions"]}`}
                  >
                    <li>{review.Descriptions[0]}</li>
                    <li>{review.Descriptions[1]}</li>
                  </ul>
                </div>
              </div>

              <div>
                <h2
                  className={`${styles.score} ${styles["large-screen-score"]}`}
                  style={{
                    color:
                      review.Rating <= 2
                        ? "red"
                        : review.Rating >= 4
                        ? "green"
                        : "yellow",
                  }}
                >
                  {review.Rating}
                  <span>/5</span>
                </h2>
              </div>
              <div
                className={`${styles.ratings} ${styles["large-screen-ratings"]}`}
              >
                <h3>
                  Acting: <span>{review.Acting}</span>
                </h3>
                <h3>
                  Story: <span>{review.Story}</span>
                </h3>
                <h3>
                  Directing: <span>{review.Directing}</span>
                </h3>
              </div>

              <ul
                className={`${styles.descriptions} ${styles["large-screen-descriptions"]}`}
              >
                <li>{review.Descriptions[0]}</li>
                <li>{review.Descriptions[1]}</li>
              </ul>

              <div className={styles.date}>{formatDate(review.updatedAt)}</div>
            </Link>
          ))}
      </section>
    </section>
  );
}

export default MyRatedSection;
