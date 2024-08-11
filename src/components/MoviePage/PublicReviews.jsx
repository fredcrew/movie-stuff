"use client";

import React, { useState, useEffect } from "react";
import styles from "./publicReviews.module.css";
import Poster from "../../Media/Oppenheimer.jpg";
import Image from "next/image";
import { BiSolidLike, BiSolidDislike } from "react-icons/bi";
import { FcLike } from "react-icons/fc";
import { MdQuestionMark } from "react-icons/md";

function PublicReviews({ mediaId }) {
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
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Error sending comment:", error);
      throw error;
    }
  };

  const sendComment = async (type) => {
    if (comment === "") {
      return;
    }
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

      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Error sending comment:", error);
      throw error;
    }
  };

  const disableScroll = () => {
    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
    document.body.style.top = `-${scrollY}px`;
  };

  const enableScroll = () => {
    const scrollY = document.body.style.top;
    document.body.style.position = "";
    document.body.style.width = "";
    document.body.style.top = "";
    window.scrollTo(0, parseInt(scrollY || "0") * -1);
  };

  const activate = (review) => {
    setActiveReview(review);
    disableScroll();
  };

  const deactivate = () => {
    setActiveReview(null);
    enableScroll();
  };

  useEffect(() => {
    const getPublicReviews = async () => {
      try {
        const response = await fetch(
          `/api/getPublicReviews?mediaId=${mediaId}`
        );

        const data = await response.json();

        if (response.status === 200) {
          setReviews(data);
        } else {
          setReviews([]);
        }
      } catch (error) {
        console.log(error);
      }
    };
    getPublicReviews();
  }, [mediaId]);

  return (
    <>
      <section
        className={`${styles["recent-reviews-section"]} ${
          activeReview ? styles["active"] : ""
        }`}
      >
        <h1>Reviews</h1>
        <div
          className={`${styles["recent-reviews-parent"]} ${
            activeReview ? styles["active"] : ""
          }`}
        >
          {reviews && reviews.length > 0 ? (
            reviews.map((review, i) => (
              <div className={styles["selected-review"]} key={i}>
                <div
                  onClick={() => activate(review)}
                  className={`${styles["recent-review"]} ${
                    activeReview === review ? styles["active"] : ""
                  }`}
                >
                  <div className={styles["top-section"]}>
                    <Image
                      src={Poster}
                      width={33}
                      height={33}
                      alt="reviewer-profile-picture"
                    />
                    <h1>FredCrew</h1>
                  </div>
                  <p>{review.review.Review}</p>
                </div>
                {activeReview === review && (
                  <>
                    <div className={styles["like-section"]}>
                      <BiSolidLike
                        className={styles["item"]}
                        style={{ color: "yellow" }}
                        onClick={() => sendLikes("BiSolidLike", review)}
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
                        style={{ color: "lightblue" }}
                        onClick={() => sendLikes("MdQuestionMark")}
                      />
                    </div>

                    <div className={styles["comment-section"]}>
                      <h1>Add a comment</h1>
                      <div>
                        <textarea
                          onChange={(e) => setComment(e.target.value)}
                        ></textarea>
                        <button
                          onClick={(e) => {
                            sendComment();
                            e.preventDefault();
                          }}
                        >
                          Submit
                        </button>
                      </div>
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
