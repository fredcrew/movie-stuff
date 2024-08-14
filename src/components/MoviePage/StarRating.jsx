"use client";

import React, { useState, useEffect, useRef } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";
import styles from "./RatingSection.module.css";

function StarRating({ sectionScore, defaultRating }) {
  const [subRating, setSubRating] = useState(defaultRating ?? null);
  const [subHover, setSubHover] = useState(0);
  const starsRef = useRef(null); // Ref to the container of stars
  const [touchStartRating, setTouchStartRating] = useState(0);

  useEffect(() => {
    if (subRating !== null) {
      setSubHover(subRating);
    } else {
      setSubHover(0);
    }
  }, [subRating]);

  const handleMouseMove = (i) => {
    setSubHover(i);
  };

  const showNoFullStar = () => {
    if (subRating !== null) {
      setSubHover(subRating);
    } else {
      setSubHover(0);
    }
  };

  const handleClick = (ratingValue) => {
    setSubRating(ratingValue);
    sectionScore(ratingValue);
  };

  const handleTouchMove = (event) => {
    event.preventDefault();
    const touch = event.touches[0];
    const starIndex = getStarIndex(touch.clientX);
    handleClick(starIndex);
  };

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    const starIndex = getStarIndex(touch.clientX);
    setTouchStartRating(starIndex);
    handleClick(starIndex);
  };

  const getStarIndex = (touchX) => {
    if (starsRef.current) {
      const starsRect = starsRef.current.getBoundingClientRect();
      const starWidth = starsRect.width / 5;
      const offsetX = touchX - starsRect.left;
      const index = Math.ceil(offsetX / starWidth) - 1;
      return Math.max(1, Math.min(5, index + 1));
    }
    return 0;
  };

  return (
    <div className={styles["stars-all"]} ref={starsRef}>
      {[...Array(5)].map((_, i) => {
        const ratingValue = i + 1;
        return (
          <div
            key={i}
            onMouseMove={() => handleMouseMove(ratingValue)}
            onMouseLeave={showNoFullStar}
            onClick={() => handleClick(ratingValue)}
            onTouchStart={(e) => handleTouchStart(e, ratingValue)}
            onTouchMove={(e) => handleTouchMove(e, ratingValue)}
            className={styles["star"]}
          >
            {ratingValue > subHover ? (
              <FaRegStar size={30} style={{ color: "green" }} />
            ) : (
              <FaStar size={30} style={{ color: "green" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default StarRating;
