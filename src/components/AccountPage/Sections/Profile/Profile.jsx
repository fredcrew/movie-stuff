"use client";
import React, { useState, useEffect } from "react";
import styles from "./Profile.module.css";
import HandleClick from "@/Functions/HandleClick";
const imageURL = "https://image.tmdb.org/t/p/w300";
import Link from "next/link";
import FavGenres from "./subSections/favGenres";
import FavYears from "./subSections/faveYears";
import FavCategories from "./subSections/favCategories";
import FavGenresRatings from "./subSections/topGenreRatings";
import { BarChart, Bar, Cell } from "recharts";
const apikey = "bacf2fc34ab8b71db7949942e4b1d87f";
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
import { IoSettingsOutline } from "react-icons/io5";

import { FaStar } from "react-icons/fa";
import { CiEdit } from "react-icons/ci";
import TopBar from "./TopBar";
import Collections from "./subSections/collections";
import Tags from "./subSections/tags";

function convertMinutesToHoursMinutes(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = (minutes % 60).toFixed(0);

  return `${hours}hrs ${remainingMinutes}mins`;
}

function Profile({
  loading,
  friendData,
  smallScreen,
  changeSection,
  handleSettingsClick,
  isCurrentUser = true,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [movies, setMovies] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);
  const [posters, setPosters] = useState([null, null, null]);

  useEffect(() => {
    if (friendData) {
      setPosters(friendData.topThreeFilms);
    }
  }, [friendData]);

  const handleEditClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handlePosterClick = (moviePosterPath) => {
    setIsModalOpen(false);
    setPosters((prev) => {
      const updatedPosters = [...prev];
      updatedPosters[currentImage] = imageURL + moviePosterPath;
      return updatedPosters;
    });
  };

  const handleSearch = async (value) => {
    if (!value) return;

    try {
      const response = await fetch(
        `${TMDB_BASE_URL}/search/movie?api_key=${apikey}&query=${value}&language=en-US&page=1`
      );

      const data = await response.json();

      if (data.results) {
        setMovies(data.results);
      }
    } catch (error) {
      console.error("Error fetching data from TMDB:", error);
    }
  };

  const handleSectionClick = () => {
    changeSection();
  };

  const settingsClick = () => {
    handleSettingsClick();
  };

  const saveNewFilms = async () => {
    const response = await fetch("/api/saveTopFilms", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ posters }),
    });

    if (response.status === 500) {
      alert("Error Occured, please try again later");
    }
  };

  if (loading) {
    return <></>;
  }

  return (
    <>
      {friendData?.recentReviews && friendData.recentReviews.length > 0 ? (
        <>
          <TopBar personData={friendData} smallScreen={smallScreen} />

          <section className={styles["profile"]}>
            {isCurrentUser && (
              <div className={styles["settings-edit"]}>
                <IoSettingsOutline
                  className={styles["settings"]}
                  onClick={settingsClick}
                />
                <button
                  className={styles["edit-button"]}
                  onClick={() => {
                    if (isEditing) {
                      saveNewFilms();
                    }
                    setIsEditing(!isEditing);
                  }}
                >
                  {isEditing ? "Save" : "Edit Profile"}
                </button>
              </div>
            )}

            <h1 className={styles["title"]}>Top Three Recents</h1>
            <div className={styles["big-screen-bar-top-three"]}>
              <div className={styles["fav-movies"]}>
                {posters.map((poster, index) => (
                  <div key={index} className={styles["fav-movie-parent"]}>
                    {poster ? (
                      <img
                        src={poster}
                        alt="Poster"
                        style={{ opacity: isEditing ? 0.5 : 1 }}
                      />
                    ) : (
                      <div className={styles["fav-movie-null"]}></div>
                    )}

                    {isEditing && (
                      <button
                        className={styles["editing"]}
                        onClick={() => {
                          handleEditClick();
                          setCurrentImage(index);
                        }}
                      >
                        <CiEdit />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <section className={styles["bar-chart"]}>
                <FaStar className={styles["star"]} />
                <BarChart
                  width={250}
                  height={smallScreen ? 70 : 150}
                  data={friendData?.ratingCounts}
                  margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
                  barCategoryGap="1%"
                >
                  <Bar
                    dataKey="count"
                    fill="#4CAF50"
                    radius={[5, 5, 0, 0]}
                    isAnimationActive={false}
                  >
                    {friendData?.ratingCounts.map((_, index) => (
                      <Cell key={`cell-${index}`} fill="dimgrey" />
                    ))}
                  </Bar>
                </BarChart>
                <FaStar className={styles["star"]} />
                <FaStar
                  className={styles["star"]}
                  style={{ marginLeft: "-5px" }}
                />
                <FaStar
                  className={styles["star"]}
                  style={{ marginLeft: "-5px" }}
                />
                <FaStar
                  className={styles["star"]}
                  style={{ marginLeft: "-5px" }}
                />
                <FaStar
                  className={styles["star"]}
                  style={{ marginLeft: "-5px" }}
                />
              </section>
            </div>

            <div className={styles["film-section"]}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  height: "30px",
                  alignItems: "center",
                  marginBottom: 5,
                }}
              >
                <h1
                  className={styles["title"]}
                  style={{ marginBottom: 0, marginLeft: 0 }}
                >
                  Recent Reviews
                </h1>
                <button
                  className={styles["view-all-button"]}
                  onClick={handleSectionClick}
                >
                  View all
                </button>
              </div>

              <div className={styles["films"]}>
                {Array.isArray(friendData.recentReviews) &&
                friendData.recentReviews.length > 0 ? (
                  friendData.recentReviews.map((movie, index) => (
                    <Link
                      className={styles["profile-film"]}
                      key={index}
                      href={{
                        pathname: "/MoviePage",
                        query: {
                          mediaId: movie.mediaId,
                          mediaType: movie.mediaType,
                        },
                      }}
                      onClick={() => HandleClick(movie.posterPath)}
                    >
                      <img
                        src={imageURL + movie.posterPath}
                        alt="Five Star Film"
                      />
                    </Link>
                  ))
                ) : (
                  <div>No Recent Reviews</div>
                )}
              </div>
            </div>

            {friendData ? (
              <>
                {isCurrentUser && (
                  <Link
                    href="/AccountPage/stats"
                    className={styles["view-all-button"]}
                    style={{
                      textAlign: "right",
                      marginTop: 30,
                      width: "fit-content",
                      marginLeft: "auto",
                      textDecoration: "none",
                      fontSize: 15,
                    }}
                  >
                    View More
                  </Link>
                )}

                <section className={styles["profile-details"]}>
                  <div>
                    <div className={styles["detail"]}>
                      <h1>NUMBER OF FIVE STARS</h1>
                      <p>{friendData.NoFStars}</p>
                    </div>
                    <div className={styles["detail"]}>
                      <h1>AVERAGE SCORE</h1>
                      <p>{Math.round(friendData.AverageRating * 20)}%</p>
                    </div>
                    <div className={styles["detail"]}>
                      <h1>TOTAL HOURS OF MOVIES WATCHED</h1>
                      <p>{(friendData.totalHoursWatched / 60).toFixed(1)}Hrs</p>
                    </div>
                    <div className={styles["detail"]}>
                      <h1>AVERAGE MOVIE LENGTH</h1>
                      <p>
                        {convertMinutesToHoursMinutes(
                          friendData.averageRuntime
                        )}
                      </p>
                    </div>
                  </div>
                  <div className={styles["right"]}>
                    <FavGenres friendData={friendData} />
                    <FavYears friendData={friendData} />
                    <FavCategories friendData={friendData} />
                    <FavGenresRatings friendData={friendData} />
                  </div>
                </section>
              </>
            ) : (
              <div></div>
            )}

            <section
              className={styles["films-section"]}
              style={{ marginTop: "-20px" }}
            >
              <div className={styles["film-section"]}>
                <h1 className={styles["title"]}>The Five Stars</h1>
                <div className={styles["films"]}>
                  {Array.isArray(friendData.FStarReviews) &&
                  friendData.FStarReviews.length > 0 ? (
                    friendData.FStarReviews.reverse().map((movie, index) => (
                      <Link
                        className={styles["profile-film"]}
                        key={index}
                        href={{
                          pathname: "/MoviePage",
                          query: {
                            mediaId: movie.mediaId,
                            mediaType: movie.mediaType,
                          },
                        }}
                        onClick={() => HandleClick(movie.posterPath)}
                      >
                        <img
                          src={imageURL + movie.posterPath}
                          alt="Five Star Film"
                        />
                      </Link>
                    ))
                  ) : (
                    <div style={{ color: "white" }}>No Five Star Films</div>
                  )}
                </div>
              </div>
              <Tags />

              <Collections collections={friendData.collections} />
            </section>
          </section>
        </>
      ) : (
        <div
          style={{ display: "flex", flexDirection: "column", marginTop: 40 }}
        >
          <h1
            style={{
              color: "lightgrey",
              width: "90%",
              textAlign: "center",
              height: "fit-content",
              fontFamily: "sans-serif",
              fontSize: "17px",
              margin: "20px 0 0 5%",
            }}
          >
            Profile will appear when a first review has been completed
          </h1>
          <button
            onClick={settingsClick}
            className={styles["no-profile-settings-button"]}
            style={{
              color: "white",
              borderRadius: 5,
              border: "none",
              height: 20,
              width: "140px",
              textAlign: "center",
              height: "fit-content",
              fontFamily: "sans-serif",
              fontSize: "17px",
              margin: "10px auto",
            }}
          >
            Settings
          </button>
        </div>
      )}

      <div
        className={`${styles["modal-overlay"]} ${
          isModalOpen ? styles["active"] : ""
        }`}
        onClick={handleCloseModal}
      >
        <div
          className={styles["modal-content"]}
          onClick={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          <h2>Select a Movie</h2>
          <input
            type="text"
            placeholder="Search"
            onChange={(e) => handleSearch(e.target.value)}
            style={{
              width: "70%",
              padding: "6px",
              margin: "8px 0",
              fontSize: "1rem",
            }}
          />

          <div className={styles["results"]}>
            {movies.map((movie, index) => (
              <img
                key={index}
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
                className="movie-poster"
                onClick={() => handlePosterClick(movie.poster_path)}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;
