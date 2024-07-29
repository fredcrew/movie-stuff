"use client";

import React, { useEffect, useState, useCallback } from "react";
import styles from "./AllReviews.module.css";
import { IoIosArrowDropdownCircle } from "react-icons/io";
const APIKEY = "bacf2fc34ab8b71db7949942e4b1d87f";
const imageURL = "https://image.tmdb.org/t/p/w500";
import Image from "next/image";
import ProfilePicture from "@/components/UserImages/ProfilePicture";

function AllReviews({ friends }) {
  const [friendReviews, setFriendReviews] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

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

  const getFriendsReviews = useCallback(async (friendUserName) => {
    try {
      const response = await fetch(
        `/api/getFriendReviews?friend=${friendUserName}`
      );
      const data = await response.json();

      if (data.friendReviews.length > 0) {
        const friendReviews = data.friendReviews;
        const reviewsWithDetails = await Promise.all(
          friendReviews.map(async (review) => {
            const movieData = await fetchMovieData(
              review.mediaID,
              review.MediaType
            );
            return {
              movieData,
              review,
              friendUserName,
              ProfilePicture: data.ProfilePic,
              firstName: data.firstName,
              lastName: data.lastName,
            };
          })
        );
        return reviewsWithDetails;
      } else {
        console.log("No reviews found for", friendUserName);
        return [];
      }
    } catch (error) {
      console.error("Error fetching reviews:", error);
      return [];
    }
  }, []);

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);

    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const year = date.getFullYear();

    return `${month}/${day}/${year}`;
  };

  useEffect(() => {
    if (friends && friends.length > 0) {
      const fetchAllReviews = async () => {
        const reviewsPromises = friends.map((friend) =>
          getFriendsReviews(friend.friendUserName)
        );
        const allReviews = await Promise.all(reviewsPromises);
        const flattenedReviews = allReviews.flat();
        const sortedReviews = flattenedReviews.sort((a, b) => {
          const dateA = new Date(a.updatedAt);
          const dateB = new Date(b.updatedAt);

          return dateB - dateA;
        });
        console.log(sortedReviews);
        setFriendReviews(sortedReviews);
      };

      fetchAllReviews();
    }
  }, [friends, getFriendsReviews]);

  const goToNextReview = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % friendReviews.length);
  };

  const goToPreviousReview = () => {
    setCurrentIndex(
      (prevIndex) =>
        (prevIndex - 1 + friendReviews.length) % friendReviews.length
    );
  };

  const currentReview = friendReviews[currentIndex] || {};

  return (
    <>
      <nav className={styles["parent"]}>
        <div className={styles["back-arrow"]} onClick={goToPreviousReview}>
          <IoIosArrowDropdownCircle />
        </div>

        {friendReviews && friendReviews.length > 0 ? (
          <section className={styles["film-parent"]}>
            <div className={styles["poster-details-small-screen"]}>
              <Image
                src={imageURL + currentReview.movieData.poster_path}
                width={100}
                height={200}
                alt="Movie Stuff"
                className={styles["movie-poster"]}
              />
              <div className={styles["film-title-score-small-screen"]}>
                <h1>
                  {currentReview.movieData.title
                    ? currentReview.movieData.title
                    : currentReview.movieData.name}
                </h1>
                <span>
                  {Math.round(currentReview.movieData.vote_average * 10)}%
                </span>
              </div>
            </div>
            <div className={styles["details-section"]}>
              <div className={styles["film-title-score-large-screen"]}>
                <h1>
                  {currentReview.movieData.title
                    ? currentReview.movieData.title
                    : currentReview.movieData.name}
                </h1>
                <span>
                  {Math.round(currentReview.movieData.vote_average * 10)}%
                </span>
              </div>

              <div className={styles["prof-title"]}>
                <div className={styles["profile-picture"]}>
                  <ProfilePicture user={currentReview} fontSize={23} />
                </div>
                <h3>{currentReview.friendUserName} said:</h3>
              </div>
              <div className={styles["friend-review"]}>
                <p>{currentReview.review.Review}</p>
                <h3>{currentReview.friendUserName} gave: 90%</h3>
                <h3> Date: {formatDate(currentReview.review.updatedAt)}</h3>
              </div>
            </div>
          </section>
        ) : (
          <h2 style={{ color: "cyan" }}>Loading...</h2>
        )}
        <div className={styles["forward-arrow"]}>
          <IoIosArrowDropdownCircle onClick={goToNextReview} />
        </div>
      </nav>
    </>
  );
}

export default AllReviews;
