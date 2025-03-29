"use client";

import React, { useEffect, useState, useCallback } from "react";

const APIKEY = "bacf2fc34ab8b71db7949942e4b1d87f";
import ProfilePicture from "@/components/UserImages/ProfilePicture";
import Stars from "@/Functions/Stars";
const imageURL = "https://image.tmdb.org/t/p/w500";

import styles from "./AllReviews.module.css";

function AllReviews({ friends }) {
  const [friendReviews, setFriendReviews] = useState([]);

  // async function fetchMovieData(movieId, type) {
  //   const url = `https://api.themoviedb.org/3/${type}/${movieId}?api_key=${APIKEY}`;
  //   const response = await fetch(url);

  //   if (!response.ok) {
  //     console.error(`Failed to fetch movie data for ID ${movieId}`);
  //     return null;
  //   }

  //   const data = await response.json();
  //   return data;
  // }

  useEffect(() => {
    const getReviews = async () => {
      try {
        const response = await fetch(`/api/getAllFriendReviews`);
        const data = await response.json();

        console.log(data.reviews);

        setFriendReviews(data.reviews);

        if (data.friendReviews.length > 0) {
          // const friendReviews = data;
          // const reviewsWithDetails = await Promise.all(
          // friendReviews.map(async (review) => {
          //   const movieData = await fetchMovieData(
          //     review.mediaId,
          //     review.MediaType
          //   );
          //   return {
          //     movieData,
          //     review,
          //     friendUserName,
          //     ProfilePicture,
          //     firstName,
          //     lastName,
          //   };
          // })
          // );
          // return friendReviews;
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

  // const getFriendsReviews = useCallback(async (friendUserName) => {
  //   try {
  //     const response = await fetch(`/api/getAllFriendReviews`);
  //     const data = await response.json();

  //     console.log(data);

  //     setFriendReviews(data);

  //     if (data.friendReviews.length > 0) {
  //       // const friendReviews = data;
  //       // const reviewsWithDetails = await Promise.all(
  //       // friendReviews.map(async (review) => {
  //       //   const movieData = await fetchMovieData(
  //       //     review.mediaId,
  //       //     review.MediaType
  //       //   );
  //       //   return {
  //       //     movieData,
  //       //     review,
  //       //     friendUserName,
  //       //     ProfilePicture,
  //       //     firstName,
  //       //     lastName,
  //       //   };
  //       // })
  //       // );
  //       // return friendReviews;
  //     } else {
  //       console.log("No reviews found for", friendUserName);
  //       return [];
  //     }
  //   } catch (error) {
  //     console.error("Error fetching reviews:", error);
  //     return [];
  //   }
  // }, []);

  // useEffect(() => {
  //   if (friends && friends.length > 0) {
  //     const fetchAllReviews = async () => {
  //       const reviewsPromises = friends.map((friend) =>
  //         getFriendsReviews(friend.friendUserName)
  //       );
  //       const allReviews = await Promise.all(reviewsPromises);
  //       const flattenedReviews = allReviews.flat();
  //       const sortedReviews = flattenedReviews.sort((a, b) => {
  //         const dateA = new Date(a.updatedAt);
  //         const dateB = new Date(b.updatedAt);

  //         return dateB - dateA;
  //       });
  //       setFriendReviews(sortedReviews);
  //     };

  //     fetchAllReviews();
  //   }
  // }, [friends, getFriendsReviews]);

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
                    <Stars score={review.Rating} size={0.7} />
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
