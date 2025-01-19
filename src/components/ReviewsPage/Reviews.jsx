"use client";

import React, { useEffect, useState } from "react";
import styles from "./Reviews.module.css";
import Stars from "@/Functions/Stars";
import ProfilePicture from "../UserImages/ProfilePicture";
import { IoIosHeartEmpty } from "react-icons/io";
import { IoIosAdd } from "react-icons/io";
import { FcLike } from "react-icons/fc";
import { BiQuestionMark } from "react-icons/bi";
import Link from "next/link";

const img_url = "https://image.tmdb.org/t/p/original";

function Reviews() {
  const [reviewsArray, setReviewsArray] = useState([]);
  const [liked, setLiked] = useState([]);
  const [lastTap, setLastTap] = useState(0);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await fetch("/api/getAllFriendReviews");
        const data = await response.json();

        if (response.status === 200) {
          setReviewsArray(data.reviews || []);
        } else {
          console.error("Error fetching reviews:", response.status);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    getData();
  }, []);

  const sendLikes = async (type, userId, mediaId, title) => {
    try {
      const response = await fetch("/api/sendComment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          UserId: userId,
          content: type,
          mediaId,
          title,
        }),
      });

      if (response.ok) {
        if (type === "FcLike") {
          setLiked((prev) => [...prev, mediaId]);
        }
      } else {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
    } catch (error) {
      console.error("Error sending comment:", error);
    }
  };

  const handleDoubleTap = (review) => {
    const { UserId, mediaId, Title } = review;

    if (!liked.includes(mediaId)) {
      sendLikes("FcLike", UserId, mediaId, Title);
    }
  };

  const handlePosterTap = (review) => {
    const currentTime = new Date().getTime();
    const timeSinceLastTap = currentTime - lastTap;

    if (timeSinceLastTap < 300 && timeSinceLastTap > 0) {
      handleDoubleTap(review);
    }
    setLastTap(currentTime);
  };

  return (
    <>
      <div className={styles["back-button"]}>
        <Link href="/" style={{ textDecoration: "none" }}>
          <h1>X</h1>
        </Link>
      </div>
      <main className={styles["main"]}>
        {reviewsArray.length > 0 ? (
          reviewsArray.map((review) => (
            <div className={styles["post"]} key={review.mediaId}>
              <img
                onClick={() => handlePosterTap(review)}
                src={
                  review.PosterPath
                    ? img_url + review.PosterPath
                    : "/placeholder.png"
                }
                alt={review.Title || "Movie poster"}
              />
              <div className={styles["bottom-section"]}>
                <div className={styles["prof-stars"]}>
                  <div className={styles["prof"]}>
                    <ProfilePicture
                      fontSize={15}
                      HEIGHT={26}
                      user={{
                        firstName: "f",
                        lastName: "c",
                        ProfilePicture: "",
                      }}
                    />
                  </div>
                  <div className={styles["stars"]}>
                    <Stars size={1} score={review.Rating || 0} />
                  </div>
                  <div className={styles["like-section"]}>
                    {liked.includes(review.mediaId) ? (
                      <FcLike size={35} />
                    ) : (
                      <IoIosHeartEmpty
                        size={35}
                        onClick={() =>
                          sendLikes(
                            "FcLike",
                            review.UserId,
                            review.mediaId,
                            review.Title
                          )
                        }
                      />
                    )}
                  </div>
                </div>
                <div className={styles["review"]}>
                  <p>{review.Review || "No review provided."}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <h1 className={styles["no-reviews"]}>No recent friend reviews.</h1>
        )}
      </main>
    </>
  );
}

export default Reviews;
