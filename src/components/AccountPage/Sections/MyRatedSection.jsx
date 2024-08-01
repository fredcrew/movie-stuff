"use client";

import React, { useEffect, useState, useCallback } from "react";
import styles from "./MyRatedSection.module.css";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const imageURL = "https://image.tmdb.org/t/p/w500";
import Link from "next/link";
import Image from "next/image";
import { FaArrowCircleRight } from "react-icons/fa";
import { FaArrowCircleLeft } from "react-icons/fa";

function MyRatedSection({ user }) {
  const [reviewedFilms, setReviewedFilms] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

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

  const fetchFilms = useCallback(
    async (page = 1) => {
      setLoading(true);
      try {
        const response = await fetch(
          `/api/getRatedFilms?user=${user}&page=${page}&limit=10&filterType=${filterType}&selectedGenre=${selectedGenre}&sortBy=${sortBy}&search=${searchTerm}`
        );
        const data = await response.json();
        setReviewedFilms(data.response);
        setTotalPages(data.totalPages);
        setCurrentPage(page);
      } catch (error) {
        console.error("Error fetching films:", error);
      } finally {
        setLoading(false);
      }
    },
    [user, filterType, selectedGenre, sortBy, searchTerm]
  );

  useEffect(() => {
    if (user) {
      fetchFilms();
    }
  }, [user, filterType, selectedGenre, sortBy, searchTerm, fetchFilms]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleFilterChange = (filter) => {
    setFilterType(filter);
    fetchFilms(1);
  };

  const handleGenreChange = (event) => {
    setSelectedGenre(event.target.value);
    fetchFilms(1);
  };

  const handleSortChange = (event) => {
    setSortBy(event.target.value);
    fetchFilms(1);
  };

  const handlePageChange = (page) => {
    fetchFilms(page);
  };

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
          </select>

          <select
            name=""
            className={styles.options}
            value={sortBy}
            onChange={handleSortChange}
          >
            <option value="default">Sort By</option>
            <option value="highest">Lowest Rated First</option>
            <option value="lowest">Highest Rated First</option>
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
        {loading ? (
          <p style={{ color: "white" }}>Loading...</p>
        ) : reviewedFilms &&
          Array.isArray(reviewedFilms) &&
          reviewedFilms.length > 0 ? (
          reviewedFilms.map((review, index) => (
            <Link
              href={{
                pathname: "/MoviePage",
                query: {
                  mediaId: review.mediaID,
                  mediaType: review.Title !== null ? "movie" : "tv",
                },
              }}
              onClick={() => HandleClick(review.poster)}
              className={styles["movie"]}
              key={index}
            >
              <div className={styles["movie-poster-details"]}>
                <Image
                  src={imageURL + review.poster}
                  className={styles.poster}
                  alt="Movie Poster"
                  width={100}
                  height={100}
                />
                <div className={styles["movie-details"]}>
                  <h1>{review.title}</h1>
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
              <div className={styles.date}>{formatDate(review.UpdatedAt)}</div>
            </Link>
          ))
        ) : (
          <p style={{ color: "white" }}>No films to display.</p>
        )}
      </section>

      <section className={styles.pagination}>
        {currentPage > 1 && (
          <button onClick={() => handlePageChange(currentPage - 1)}>
            <span className={styles.back}>
              <FaArrowCircleLeft />
            </span>
            Previous
          </button>
        )}
        {currentPage < totalPages && (
          <button onClick={() => handlePageChange(currentPage + 1)}>
            Next
            <span className={styles.forward}>
              <FaArrowCircleRight />
            </span>
          </button>
        )}
      </section>
    </section>
  );
}

export default MyRatedSection;
