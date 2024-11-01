"use client";

import React, { useState, useEffect } from "react";
import styles from "./publicReviews.module.css";
import { BiSolidLike, BiSolidDislike } from "react-icons/bi";
import { FcLike } from "react-icons/fc";
import { MdQuestionMark } from "react-icons/md";
import ProfilePicture from "../UserImages/ProfilePicture";
import Stars from "@/Functions/Stars";
import { enableScroll, disableScroll } from "@/Functions/Scroll";
import { useApi } from "@/Functions/APIContext";

function PublicReviews({ mediaId, title }) {
  const [reviews, setReviews] = useState([]);
  const [activeReview, setActiveReview] = useState(null);
  const [comment, setComment] = useState("");

  const sendLikes = async (type) => {
    try {
      const response = await fetch("/api/sendComment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          UserId: activeReview.UserId,
          content: type,
          mediaId,
          title,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error sending comment:", error);
      throw error;
    }
  };

  const sendComment = async () => {
    if (!comment) return;

    try {
      const response = await fetch("/api/sendComment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          UserId: activeReview.UserId,
          content: comment,
          mediaId,
          title,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      if (response.status === 200) {
        deactivate();
      } else {
        alert("Error");
      }
    } catch (error) {
      console.error("Error sending comment:", error);
    }
  };

  const activate = (review) => {
    setActiveReview(review);
    disableScroll();
  };

  const deactivate = () => {
    setActiveReview(null);
    setComment("");
    enableScroll();
  };

  useEffect(() => {
    const getReviews = async () => {
      try {
        const response = await fetch(
          `/api/getPublicReviews?mediaId=${mediaId}`
        );
        const data = await response.json();

        if (response.status === 200) {
          setReviews(data.publicShareReviews.concat(data.friendsShareReviews));
        } else {
          setReviews([]);
        }
      } catch (error) {
        console.log(error);
      }
    };
    getReviews();
  }, [mediaId]);

  return (
    <>
      <section className={styles["recent-reviews-section"]}>
        <h1>Reviews</h1>
        <div className={styles["recent-reviews-parent"]}>
          {reviews.length > 0 ? (
            reviews.map((review, i) => (
              <div
                key={i}
                className={`${styles["recent-review"]} ${
                  activeReview === review ? styles["active"] : ""
                }`}
              >
                <div
                  className={styles["top-section"]}
                  onClick={() => activate(review)}
                >
                  <div className={styles["profile-picture"]}>
                    <ProfilePicture fontSize={20} user={review.review} />
                  </div>
                  <h1>{review.review.userName}</h1>
                  <div className={styles["rating"]}>
                    <Stars score={review.review.Rating} size={0.8} />
                  </div>
                </div>
                <p>{review.review.Review}</p>

                {activeReview === review && (
                  <>
                    <div className={styles["like-section"]}>
                      <BiSolidLike
                        className={styles["item"]}
                        onClick={() => sendLikes("BiSolidLike")}
                      />
                      <FcLike
                        className={styles["item"]}
                        onClick={() => sendLikes("FcLike")}
                      />
                      <BiSolidDislike
                        className={styles["item"]}
                        onClick={() => sendLikes("BiSolidDislike")}
                      />
                      <MdQuestionMark
                        className={styles["item"]}
                        onClick={() => sendLikes("MdQuestionMark")}
                      />
                    </div>
                    <div className={styles["comment-section"]}>
                      <h1>Add a comment</h1>
                      <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                      ></textarea>
                      <button onClick={sendComment}>Submit</button>
                    </div>
                  </>
                )}
              </div>
            ))
          ) : (
            <div style={{ color: "white" }}>No Reviews</div>
          )}
        </div>
      </section>
      {activeReview && (
        <div className={styles["overlay"]} onClick={deactivate}></div>
      )}
    </>
  );
}

export default PublicReviews;
