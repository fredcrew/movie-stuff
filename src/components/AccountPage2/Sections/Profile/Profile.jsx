"use client";
import React, { useEffect, useState } from "react";
import styles from "./Profile.module.css";
import HandleClick from "@/Functions/HandleClick";
import useGetFriendData from "@/Fetches/getFriendData";
const imageURL = "https://image.tmdb.org/t/p/w300";
import Link from "next/link";
import FavGenres from "./subSections/favGenres";
import FavYears from "./subSections/faveYears";
import FavCategories from "./subSections/favCategories";
import FavGenresRatings from "./subSections/topGenreRatings";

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

  if (loading) {
    return (
      <section className={styles["profile"]}>
        {/* {friendData ? ( */}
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
            <h1>MOST POPULAR GENRE</h1>
            <p></p>
          </div>

          <div className={styles["detail"]}>
            <h1>MOST POPULAR DECADE</h1>
            <p></p>
          </div>

          <div className={styles["detail"]}>
            <h1>MOST POPULAR DESCRIPTION</h1>
            <p></p>
          </div>

          <div className={styles["detail"]}>
            <h1>HIGHEST RATED GENRE</h1>
            <p></p>
          </div>

          <div className={styles["detail"]}>
            <h1>NUMBER OF COMMENTS</h1>
            <p></p>
          </div>
        </section>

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

  function convertMinutesToHoursMinutes(minutes) {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = (minutes % 60).toFixed(0);

    return `${hours}hrs ${remainingMinutes}mins`;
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
                <p>{Math.round(friendData.AverageRating * 20)}%</p>
              </div>

              <div className={styles["detail"]}>
                <h1>TOTAL HOURS OF MOVIES WATCHED</h1>
                <p>{(friendData.totalHoursWatched / 60).toFixed(1)}Hrs</p>
              </div>

              <div className={styles["detail"]}>
                <h1>AVERAGE MOVIE LENGTH</h1>
                <p>{convertMinutesToHoursMinutes(friendData.averageRuntime)}</p>
              </div>

              <FavGenres friendData={friendData} />
              <FavYears friendData={friendData} />
              <FavCategories friendData={friendData} />
              <FavGenresRatings friendData={friendData} />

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
            color: "lightgrey",
            width: "100%",
            textAlign: "center",
            height: "fit-content",
            fontFamily: "sans-serif",
            fontSize: "17px",
            margin: "20px 0 0 0",
          }}
        >
          Profile will appear when a first review has been completed
        </h1>
      )}
    </>
  );
}

export default Profile;
