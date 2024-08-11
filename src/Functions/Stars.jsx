"use client";

import React, { useState, useEffect } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import styles from "./Stars.module.css";

function Stars({ score, size }) {
  const [rating, setRating] = useState(score !== null ? score : null);
  const [isWideScreen, setIsWideScreen] = useState(window.innerWidth >= 900);

  useEffect(() => {
    const handleResize = () => {
      setIsWideScreen(window.innerWidth >= 900);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      className={styles["stars-all"]}
      style={{ gap: isWideScreen ? "7px" : "0px" }}
    >
      {[...Array(5)].map((_, i) => {
        const ratingValue = i + 1;
        return (
          <label key={i}>
            <input
              type="radio"
              name="rating"
              className={styles["categories-rating"]}
              value={ratingValue}
            />

            {ratingValue - 0.5 === rating ? (
              <FaRegStarHalfStroke
                size={isWideScreen ? 35 : 25}
                style={{
                  color: "green",
                  scale: size ? size : "1",
                }}
              />
            ) : ratingValue <= rating ? (
              <FaStar
                size={isWideScreen ? 35 : 25}
                style={{
                  color: "green",
                  scale: size ? size : "1",
                }}
              />
            ) : (
              <FaRegStar
                size={isWideScreen ? 35 : 25}
                style={{
                  color: "green",
                  scale: size ? size : "1",
                }}
              />
            )}
          </label>
        );
      })}
    </div>
  );
}

export default Stars;
