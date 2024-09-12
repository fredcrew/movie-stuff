"use client";
import React, { useEffect, useState } from "react";
import styles from "./Profile.module.css";
import HandleClick from "@/Functions/HandleClick";
import useGetFriendData from "@/Fetches/getFriendData";
const imageURL = "https://image.tmdb.org/t/p/w500";
import Link from "next/link";

function Profile({ currentFriend }) {
  const [recentReviews, setRecentReviews] = useState([]);
  const [fiveStarFilms, setFiveStarFilms] = useState([]);
  const [friendData, setFriendData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getFriendData = useGetFriendData(
    currentFriend,
    setRecentReviews,
    setFiveStarFilms,
    setFriendData
  );

  useEffect(() => {
    if (currentFriend !== null) {
      setLoading(true);
      getFriendData(currentFriend).finally(() => setLoading(false));
    }
  }, [currentFriend, getFriendData]);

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


  if (loading) {
    return (
      <section className={styles["profile"]}>
        {friendData ? (
          <section className={styles["profile-details"]}>
            <div className={styles["detail"]}>
              <h1>FULL NAME</h1>
              <p></p>
            </div>

            <div className={styles["detail"]}>
              <h1>NUMBER OF REVIEWS</h1>
              <p></p>
            </div>

            <div className={styles["detail"]}>
              <h1>NUMBER OF FIVE STARS</h1>
              <p></p>
            </div>

            <div className={styles["detail"]}>
              <h1>AVERAGE SCORE</h1>
              <p></p>
            </div>

            <div className={styles["detail"]}>
              <h1>TOTAL MOVIES WATCHED</h1>
              <p></p>
            </div>

            <div className={styles["detail"]}>
              <h1>AVERAGE MOVIE LENGTH</h1>
              <p></p>
            </div>

            <div className={styles["detail"]}>
              <h1>Number of Comments</h1>
              <p></p>
            </div>
          </section>
        ) : (
          <div></div>
        )}

        <section className={styles["films-section"]}>
          <div className={styles["film-section"]}>
            <h1>Five Star Films</h1>
            <div className={styles["films"]}></div>
          </div>

          <div className={styles["film-section"]}>
            <h1>Recent Reviews</h1>
            <div className={styles["films"]}></div>
          </div>
        </section>
      </section>
    );
  }

  return (
    <>
      {recentReviews && recentReviews.length > 0 ? (
        <section className={styles["profile"]}>
          {friendData ? (
            <section className={styles["profile-details"]}>
              <div className={styles["detail"]}>
                <h1>FULL NAME</h1>
                <p>{`${friendData.firstName} ${friendData.lastName}`}</p>
              </div>

              <div className={styles["detail"]}>
                <h1>NUMBER OF REVIEWS</h1>
                <p>{friendData.NoReviews}</p>
              </div>

              <div className={styles["detail"]}>
                <h1>NUMBER OF FIVE STARS</h1>
                <p>{friendData.NoFStars}</p>
              </div>

              <div className={styles["detail"]}>
                <h1>AVERAGE SCORE</h1>
                <p>{friendData.AverageRating}/5</p>
              </div>

              <div className={styles["detail"]}>
                <h1>TOTAL HOURS OF MOVIES WATCHED</h1>
                <p>{(friendData.totalLength / 60).toFixed(1)} Hours</p>
              </div>

              <div className={styles["detail"]}>
                <h1>TOTAL MOVIES WATCHED</h1>
                <p>{genreNames[friendData.topGenres[0].genre]} - {friendData.topGenres[0].percentage}%</p>
              </div>

              <div className={styles["detail"]}>
                <h1>AVERAGE MOVIE LENGTH</h1>
                <p>
                  {(
                    friendData.totalLength /
                    friendData.NoFilmsWatched /
                    60
                  ).toFixed(1)}{" "}
                  Hours
                </p>
              </div>

              <div className={styles["detail"]}>
                <h1>MOST POPULAR GENRE</h1>
                <p>{genreNames[friendData.topGenres[0].genre]} - {friendData.topGenres[0].percentage}%</p>
              </div>

              <div className={styles["detail"]}>
                <h1>NUMBER OF COMMENTS</h1>
                <p>{friendData.Comments}</p>
              </div>
            </section>
          ) : (
            <div></div>
          )}

          <section className={styles["films-section"]}>
            <div className={styles["film-section"]}>
              <h1>Five Star Films</h1>
              <div className={styles["films"]}>
                {Array.isArray(fiveStarFilms) && fiveStarFilms.length > 0 ? (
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
                      onClick={() => HandleClick(movie.FStarData.poster_path)}
                    >
                      <img
                        src={imageURL + movie.FStarData.poster_path}
                        alt="Five Star Film"
                      />
                    </Link>
                  ))
                ) : (
                  <div style={{ color: "white" }}>No Five Star Films</div>
                )}
              </div>
            </div>

            <div className={styles["film-section"]}>
              <h1>Recent Reviews</h1>
              <div className={styles["films"]}>
                {Array.isArray(recentReviews) && recentReviews.length > 0 ? (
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
                      onClick={() => HandleClick(movie.MovieData.poster_path)}
                    >
                      <img
                        src={imageURL + movie.MovieData.poster_path}
                        alt="Five Star Film"
                      />
                    </Link>
                  ))
                ) : (
                  <div>No Recent Reviews</div>
                )}
              </div>
            </div>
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
    </>
  );
}

export default Profile;
