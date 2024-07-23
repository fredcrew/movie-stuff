"use client";

import React, { useState, useEffect } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import styles from "../components/MoviePage/TopSection.module.css";

function Stars({ score, size, marginright }) {
  const [rating, setRating] = useState(score !== null ? score : null);

  return (
    <div className={styles["stars-all"]}>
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
                size={30}
                style={{
                  color: "green",
                  scale: size ? size : "1",
                }}
              />
            ) : ratingValue <= rating ? (
              <FaStar
                size={30}
                style={{
                  color: "green",
                  scale: size ? size : "1",
                }}
              />
            ) : (
              <FaRegStar
                size={30}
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
