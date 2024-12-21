"use client";

import React, { useEffect, useState, useCallback } from "react";
import styles from "./MyRatedSection.module.css";
const imageURL = "https://image.tmdb.org/t/p/w300";
import Link from "next/link";
import { BiSolidLike, BiSolidDislike } from "react-icons/bi";
import { FcLike } from "react-icons/fc";
import { MdQuestionMark } from "react-icons/md";
import { FaArrowCircleRight } from "react-icons/fa";
import { FaArrowCircleLeft } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import ToggleSwitch from "@/components/MoviePage/ToggleSwitch";

function MyRatedSection({ user }) {
  const [reviewedFilms, setReviewedFilms] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showingAdvanced, setShowingAdvanced] = useState(false);
  const [isCurrentUsers, setIsCurrentUsers] = useState(Boolean);
  const [selectedReview, setSelectedReview] = useState(null);
  const [fullOverview, setFullOverview] = useState(false);
  const [viewType, setViewType] = useState("Detail");
  const [pageLimit, setPageLimit] = useState(17);
  const [deleteButton, setDeleteButton] = useState("Delete Rating");
  const [blurMovie, setBlurMovie] = useState(null);

  const filters = ["all", "tv", "movie"];
  const [filterType, setFilterType] = useState(filters[0]);

  const changeFilter = () => {
    setFilterType((prevFilter) => {
      const currentIndex = filters.indexOf(prevFilter);
      const nextIndex = (currentIndex + 1) % filters.length;
      return filters[nextIndex];
    });
  };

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
    const formattedDate = `${day}${daySuffix} ${month.slice(0, 3)} ${year}`;

    return formattedDate;
  };

  const fetchFilms = useCallback(
    async (page = 1) => {
      setLoading(true);
      try {
        const response = await fetch(
          `/api/getRatedFilms?user=${user}&page=${page}&limit=${pageLimit}&filterType=${filterType}&selectedGenre=${selectedGenre}&sortBy=${sortBy}&search=${searchTerm}`
        );
        const data = await response.json();
        setReviewedFilms(data.response);
        setTotalPages(data.totalPages);
        setCurrentPage(page);
        setIsCurrentUsers(data.isCurrentUser);
      } catch (error) {
        console.error("Error fetching films:", error);
      } finally {
        setLoading(false);
      }
    },
    [user, filterType, selectedGenre, sortBy, searchTerm, pageLimit]
  );

  useEffect(() => {
    if (user) {
      fetchFilms();
    }
  }, [user, filterType, selectedGenre, sortBy, searchTerm, fetchFilms]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleGenreChange = (event) => {
    setSelectedGenre(event.target.value);
  };

  const handleSortChange = (event) => {
    setSortBy(event.target.value);
  };

  const handlePageChange = (page) => {
    fetchFilms(page);
  };

  const iconMap = {
    BiSolidLike: <BiSolidLike style={{ color: "yellow" }} />,
    BiSolidDislike: <BiSolidDislike style={{ color: "red" }} />,
    FcLike: <FcLike style={{ color: "green" }} />,
    MdQuestionMark: <MdQuestionMark style={{ color: "lightblue" }} />,
  };

  const deleteRating = (id) => {
    if (deleteButton === "Delete Rating") {
      setDeleteButton("Are you sure");
    } else {
      actuallyDeleteRating(id);
    }
  };

  const actuallyDeleteRating = async (id) => {
    try {
      const response = await fetch(`/api/deleteRating?mediaId=${id}`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
      });

      if (response.status === 200) {
        alert("Succesfully Deleted Rating, reload page to view");
        setDeleteButton("Delete Rating");
      } else {
        alert("Error occurred, please try again later");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className={styles.whole}>
      <section className={styles["top-section"]}>
        <div className={styles["buttons-main"]}>
          <button className={styles["filter-button"]} onClick={changeFilter}>
            {filterType === "all"
              ? "All"
              : filterType === "tv"
              ? "TV"
              : "Movies"}
          </button>

          <button
            className={styles["filter-button"]}
            onClick={() => {
              setViewType(viewType === "Detail" ? "Simple" : "Detail");
              setPageLimit(viewType === "Detail" ? 36 : 17);
            }}
          >
            {viewType === "Detail" ? "Detailed" : "Simple"}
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
            <option value="animation">Animation</option>
            <option value="music">Music</option>
            <option value="adventure">Adventure</option>
            <option value="thriller">Thriller</option>
          </select>

          <select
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

      <section
        className={
          viewType === "Detail"
            ? styles["media-main"]
            : styles["simple-view-parent"]
        }
      >
        {loading ? (
          <p style={{ color: "white" }}>Loading...</p>
        ) : reviewedFilms &&
          Array.isArray(reviewedFilms) &&
          reviewedFilms.length > 0 ? (
          reviewedFilms.map((review, index) =>
            viewType === "Detail" ? (
              <>
                <div
                  style={{
                    position: "relative",
                  }}
                >
                  <Link
                    href={{
                      pathname: "/MoviePage",
                      query: {
                        mediaId: review.mediaId,
                        mediaType: review.mediaType,
                      },
                    }}
                    onClick={() => {
                      blurMovie
                        ? setBlurMovie(null)
                        : HandleClick(review.poster);
                    }}
                    onMouseMove={() => {
                      blurMovie === review.mediaId
                        ? setBlurMovie(review.mediaId)
                        : "";
                    }}
                    onMouseLeave={() => {
                      setBlurMovie(null);
                      setDeleteButton("Delete Rating");
                    }}
                    className={`${styles.movie} ${
                      blurMovie === review.mediaId ? styles.blur : ""
                    }`}
                    key={index}
                  >
                    {isCurrentUsers && (
                      <button
                        className={styles["advanced-title"]}
                        onMouseEnter={() => setBlurMovie(review.mediaId)}
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          setShowingAdvanced(!showingAdvanced);
                          setSelectedReview(review.mediaId);
                        }}
                      >
                        More
                      </button>
                    )}

                    <div className={styles["movie-poster-details"]}>
                      <img
                        src={imageURL + review.poster}
                        className={styles.poster}
                        alt="Movie Poster"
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
                              A:{" "}
                              <span>
                                {review && review.Acting
                                  ? review.Acting
                                  : "N/A"}
                              </span>
                            </h3>
                            <h3>
                              S:{" "}
                              <span>
                                {review && review.Story ? review.Story : "N/A"}
                              </span>
                            </h3>
                          </div>
                        </div>
                        <p
                          className={
                            fullOverview
                              ? styles.fullOverview
                              : styles.truncatedOverview
                          }
                          onClick={(e) => {
                            if (review.Review.length > 200) {
                              setFullOverview(!fullOverview);
                              setSelectedReview(review.mediaId);
                            } else {
                              setFullOverview(false);
                            }

                            e.stopPropagation();
                            e.preventDefault();
                          }}
                          style={{
                            maxHeight:
                              fullOverview && selectedReview === review.mediaId
                                ? "none"
                                : "155px",
                          }}
                        >
                          {review.Review}
                        </p>
                        <ul
                          className={`${styles.descriptions} ${styles["small-screen-descriptions"]}`}
                        >
                          <li>
                            {review.Descriptions && review.Descriptions[0]
                              ? review.Descriptions[0]
                              : "N/A"}
                          </li>
                          <li>
                            {review.Descriptions && review.Descriptions[1]
                              ? review.Descriptions[1]
                              : "N/A"}
                          </li>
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
                    <div className={styles["large-screen-rating-descriptions"]}>
                      <table className={styles["table1"]}>
                        <tr style={{ color: "white" }}>
                          <td>Acting:</td>
                          <td>{review.Acting}</td>
                        </tr>
                        <tr style={{ color: "white" }}>
                          <td>Story:</td>
                          <td>{review.Story}</td>
                        </tr>
                        <tr style={{ height: "15px" }}></tr>
                      </table>

                      <table className={styles["table2"]}>
                        <tr>
                          <td>
                            {review.Descriptions && review.Descriptions[0]
                              ? "• " + review.Descriptions[0]
                              : "N/A"}
                          </td>
                        </tr>
                        <tr>
                          <td style={{}}>
                            {review.Descriptions && review.Descriptions[1]
                              ? "• " + review.Descriptions[1]
                              : "N/A"}
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div className={styles.date}>
                      {formatDate(review.UpdatedAt)}
                    </div>
                  </Link>

                  {blurMovie === review.mediaId && (
                    <div
                      className={styles["blur-content"]}
                      style={{
                        color: "white",
                        position: "absolute",
                      }}
                    >
                      <table
                        style={{
                          width: "100%",
                          display: "flex",
                          flexDirection: "column",
                          height: "70%",
                          minHeight: "none",
                          justifyContent: "space-between",
                        }}
                      >
                        <tbody className={styles["table-body"]}>
                          <tr className={styles["reactions"]}>
                            <td>
                              <BiSolidLike
                                className={styles["reaction"]}
                                style={{
                                  color: "yellow",
                                }}
                              />
                              {
                                review.Comments.filter(
                                  (comment) => comment.content === "BiSolidLike"
                                ).length
                              }
                            </td>
                            <td>
                              <BiSolidDislike
                                className={styles["reaction"]}
                                style={{
                                  color: "red",
                                }}
                              />
                              {
                                review.Comments.filter(
                                  (comment) =>
                                    comment.content === "BiSolidDislike"
                                ).length
                              }
                            </td>
                            <td>
                              <FcLike
                                className={styles["reaction"]}
                                style={{
                                  color: "green",
                                }}
                              />
                              {
                                review.Comments.filter(
                                  (comment) => comment.content === "FcLike"
                                ).length
                              }
                            </td>
                            <td>
                              <MdQuestionMark
                                className={styles["reaction"]}
                                style={{
                                  color: "lightblue",
                                }}
                              />
                              {
                                review.Comments.filter(
                                  (comment) =>
                                    comment.content === "MdQuestionMark"
                                ).length
                              }
                            </td>
                          </tr>
                          <tr className={styles["bottom-row"]}>
                            <td
                              style={{
                                marginTop: "2px",
                                fontWeight: 700,
                                fontSize: "18px",
                                color:
                                  review.FriendsShare === true
                                    ? "green"
                                    : "red",
                              }}
                            >
                              Friend Share:{" "}
                              {review.FriendsShare === true ? "On" : "Off"}
                            </td>
                            <td
                              style={{
                                marginTop: "2px",
                                fontWeight: 700,
                                fontSize: "18px",
                                color:
                                  review.PublicShare === true ? "green" : "red",
                              }}
                            >
                              Public Share:{" "}
                              {review.PublicShare === true ? "On" : "Off"}
                            </td>
                            <td className={styles["delete-cell"]}>
                              <button
                                className={styles["delete-rating"]}
                                style={{
                                  zIndex: 1000000,
                                }}
                                onMouseOver={() => setBlurMovie(review.mediaId)}
                                onClick={() => deleteRating(review.mediaId)}
                              >
                                {deleteButton}
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link
                key={review.mediaId}
                href={{
                  pathname: "/MoviePage",
                  query: {
                    mediaId: review.mediaId,
                    mediaType: review.mediaType,
                  },
                }}
                onClick={() => HandleClick(review.poster)}
              >
                <img
                  src={imageURL + review.poster}
                  className={styles["simpleViewPoster"]}
                />
              </Link>
            )
          )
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
