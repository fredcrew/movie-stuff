"use client";
import React, { useEffect, useState, useCallback } from "react";
import Poster from "../../../Media/Oppenheimer.jpg";
import styles from "./Profile.module.css";
const imageURL = "https://image.tmdb.org/t/p/w500";
const APIKEY = "bacf2fc34ab8b71db7949942e4b1d87f";
import Banner from "@/components/UserImages/Banner";
import Image from "next/image";
import ProfilePicture from "@/components/UserImages/ProfilePicture";
import HandleClick from "@/Functions/HandleClick";
import Link from "next/link";

function Profile({ currentFriend }) {
  const [recentReviews, setRecentReviews] = useState([]);
  const [fiveStarFilms, setFiveStarFilms] = useState([]);
  const [friendData, setFriendData] = useState([]);
  const [fontSize, setFontSize] = useState(50);

  const getFriendData = useCallback(async (person) => {
    try {
      const response = await fetch(`/api/getFriendData?friend=${person}`);

      const data = await response.json();

      if (data.data[1].recentReviews.length > 0) {
        const recentReviews = data.data[1].recentReviews;

        const reviewsWithMovieData = await Promise.all(
          recentReviews.map(async (movie) => {
            const movieData = await fetchMovieData(
              movie.mediaID,
              movie.mediaType
            );
            return {
              MovieData: movieData,
            };
          })
        );

        setRecentReviews(reviewsWithMovieData.slice(0, 5));
        let totalLength = 0;
        let NoFilmsWatched = 0;

        reviewsWithMovieData.forEach((runtime) => {
          if (runtime.MovieData.runtime) {
            totalLength += runtime.MovieData.runtime;
            NoFilmsWatched += 1;
          }
        });

        const friendStuff = { ...data.data[0], totalLength, NoFilmsWatched };

        setFriendData(friendStuff);
      } else {
      }

      if (data.data[2].FStarReviews.length > 0) {
        const FStarReviews = data.data[2].FStarReviews;
        const FStarReviewsWithDetail = await Promise.all(
          FStarReviews.map(async (movie) => {
            const FStarData = await fetchMovieData(
              movie.mediaID,
              movie.mediaType
            );
            return {
              FStarData: FStarData,
            };
          })
        );

        setFiveStarFilms(FStarReviewsWithDetail);
      } else {
        setFiveStarFilms();
      }
    } catch (error) {
      console.log(error);
    }
  }, []);
  useEffect(() => {
    if (currentFriend !== null) {
      getFriendData(currentFriend);
    }
  }, [currentFriend, getFriendData]);

  async function fetchMovieData(movieId, type) {
    const url = `https://api.themoviedb.org/3/${type}/${movieId}?api_key=${APIKEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      console.error(`Failed to fetch movie data for ID ${movieId}`);
      return null;
    }

    const data = await response.json();
    return data;
  }

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 800) {
        setFontSize(50);
      } else {
        setFontSize(35);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div className={styles["movie-profile-main"]}>
        {recentReviews && recentReviews.length > 0 ? (
          <section>
            <div className={styles.banner}>
              {friendData ? <Banner source={friendData.Banner} /> : <div></div>}
            </div>
            <div className={styles["profile-picture-name"]}>
              <div className={styles["profile-picture"]}>
                {friendData ? (
                  <ProfilePicture user={friendData} fontSize={fontSize} />
                ) : (
                  <div></div>
                )}
              </div>
              {friendData ? (
                <h1 className={styles["friend-name"]}>
                  {`${friendData.firstName} ${friendData.lastName}`}
                </h1>
              ) : (
                <div></div>
              )}
            </div>

            <section className={styles["bottom-section"]}>
              <section className={styles["overview-section"]}>
                <h1>Overview</h1>
                {friendData ? (
                  <div className={styles["overview-details"]}>
                    <h3>Name</h3>
                    <ul>{`${friendData.firstName} ${friendData.lastName}`}</ul>

                    <h3>Number of Reviews</h3>
                    <ul>{friendData.NoReviews}</ul>

                    <h3>Number of 5 stars</h3>
                    <ul>{friendData.NoFStars}</ul>

                    <h3>Average Score</h3>
                    <ul>{friendData.AverageRating}/5</ul>

                    <h3>Total Movies Watched</h3>
                    <ul>{(friendData.totalLength / 60).toFixed(1)} Hours</ul>

                    <h3>Average Movie Length</h3>
                    <ul>
                      {(
                        friendData.totalLength /
                        friendData.NoFilmsWatched /
                        60
                      ).toFixed(1)}{" "}
                      Hours
                    </ul>
                  </div>
                ) : (
                  <div></div>
                )}
              </section>
              <section className={styles["profile-reviews"]}>
                <div className={styles["review-section"]}>
                  <h2 className={styles["profile-reviews-titles"]}>
                    5 Star Films
                  </h2>
                  <div className={styles["profile-films"]}>
                    {Array.isArray(fiveStarFilms) &&
                    fiveStarFilms.length > 0 ? (
                      fiveStarFilms.map((movie, index) => (
                        <Link
                          className={styles["profile-film"]}
                          key={index}
                          href={{
                            pathname: "/MoviePage",
                            query: {
                              mediaId: movie.FStarData.id,
                              mediaType: movie.FStarData.title ? "movie" : "tv",
                            },
                          }}
                          onClick={() =>
                            HandleClick(movie.FStarData.poster_path)
                          }
                        >
                          <img
                            src={imageURL + movie.FStarData.poster_path}
                            alt={Poster}
                          />
                          <h2>
                            {movie.FStarData.title
                              ? movie.FStarData.title
                              : movie.FStarData.name}
                          </h2>
                        </Link>
                      ))
                    ) : (
                      <div style={{ color: "white" }}>No Five Star Films</div>
                    )}
                  </div>
                </div>
                <div className={styles["review-section"]}>
                  <h2 className={styles["profile-reviews-titles"]}>
                    Recent Reviews
                  </h2>
                  <div className={styles["profile-films"]}>
                    {Array.isArray(recentReviews) &&
                    recentReviews.length > 0 ? (
                      recentReviews.map((movie, index) => (
                        <Link
                          className={styles["profile-film"]}
                          key={index}
                          href={{
                            pathname: "/MoviePage",
                            query: {
                              mediaId: movie.MovieData.id,
                              mediaType: movie.MovieData.title ? "movie" : "tv",
                            },
                          }}
                          onClick={() =>
                            HandleClick(movie.MovieData.poster_path)
                          }
                        >
                          <img
                            src={imageURL + movie.MovieData.poster_path}
                            alt={Poster}
                          />
                          <h2>
                            {movie.MovieData.title
                              ? movie.MovieData.title
                              : movie.MovieData.name}
                          </h2>
                        </Link>
                      ))
                    ) : (
                      <div>No Recent Reviews</div>
                    )}
                  </div>
                </div>
              </section>
            </section>
          </section>
        ) : (
          <h1
            style={{
              color: "white",
              width: "100%",
              textAlign: "center",
              height: "fit-content",
            }}
          >
            Profile will appear when a first review has been completed
          </h1>
        )}
      </div>
    </>
  );
}

export default Profile;
