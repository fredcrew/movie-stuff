"use client";

import React, { useEffect, useState, useCallback } from "react";

const APIKEY = "bacf2fc34ab8b71db7949942e4b1d87f";
import ProfilePicture from "@/components/UserImages/ProfilePicture";
import Stars from "@/Functions/Stars";
const imageURL = "https://image.tmdb.org/t/p/w500";

import styles from "./AllReviews.module.css";

function AllReviews({ friends }) {
  const [friendReviews, setFriendReviews] = useState([]);

  useEffect(() => {
    const getReviews = async () => {
      try {
        const response = await fetch(`/api/getAllFriendReviews`);
        const data = await response.json();

        setFriendReviews(data.reviews);

        if (data.friendReviews.length > 0) {
        } else {
          console.log("No reviews found for", friendUserName);
          return [];
        }
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };

    getReviews();
  }, []);

  return (
    <>
      <div className={styles["recent-films-section"]}>
        {friendReviews &&
          friendReviews.length > 0 &&
          friendReviews.map((review) => (
            <div className={styles["recent-film"]} key={review.Title}>
              <div className={styles["recent-film-top"]}>
                <div
                  className={`${styles["profile-picture"]} ${styles["movie-profile-picture"]}`}
                >
                  <ProfilePicture user={review} fontSize={14} HEIGHT={25} />
                </div>
              </div>
              <img
                src={imageURL + review.PosterPath}
                alt="Oppenheimer Poster"
                className={styles["recent-film-poster"]}
              />
              <div className={styles["recent-film-bottom"]}>
                <div className={styles["recent-film-score-bar"]}>
                  <h1>{review.Title}</h1>
                  <div>
                    <Stars score={review.Rating} size={0.8} />
                  </div>
                </div>
                <p>{review.Review}</p>
              </div>
            </div>
          ))}
      </div>
    </>
  );
}

export default AllReviews;
