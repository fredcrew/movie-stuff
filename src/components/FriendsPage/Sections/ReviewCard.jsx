"use client";
import React from "react";
import styles from "./AllReviews.module.css";
import ProfilePicture from "@/components/UserImages/ProfilePicture";
import Stars from "@/Functions/Stars";
const imageURL = "https://image.tmdb.org/t/p/w500";

function ReviewCard({ friendReview }) {
  return (
    <>
      <section className={styles["film-parent"]}>
        <img
          src={imageURL + friendReview.movieData.poster_path}
          alt="Movie Poster"
          className={styles["movie-poster"]}
        />
        <div className={styles["gradient-overlay"]}>
          <h1 className={styles["title"]}>{friendReview.movieData.title}</h1>
          <div className={styles["middle-row"]}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <ProfilePicture user={friendReview} fontSize={23} HEIGHT={30} />
              <h2 className={styles["friend-name"]}>
                {friendReview.friendUserName}
              </h2>
            </div>
            <div style={{ marginBottom: "18px" }}>
              <Stars
                score={friendReview.review.Rating}
                size={1}
                marginright={0}
              />
            </div>
          </div>
          <p className={styles["review"]}>{friendReview.review.Review}</p>
        </div>
      </section>
    </>
  );
}

export default ReviewCard;
