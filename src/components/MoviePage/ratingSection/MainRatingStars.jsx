"use client";

import React, { useState, useEffect } from "react";
import { FaRegStarHalfStroke, FaRegStar } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";

function MainRating({
  sectionScore,
  defaultRating,
  showRatingMeaning = true,
  SIZE = 60,
}) {
  const [hover, setHover] = useState(0);
  const [subRating, setSubRating] = useState(defaultRating ?? 0);

  useEffect(() => {
    setSubRating(defaultRating);
    setHover(defaultRating);
  }, [defaultRating]);

  const handleMouseMove = (i, e) => {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const starWidth = rect.width;

    if (x > starWidth / 2) {
      setHover(i);
    } else {
      setHover(i - 0.5);
    }
  };

  const handleMouseLeave = () => {
    setHover(subRating);
  };

  const handleClick = (starNumber, e) => {
    e.stopPropagation();

    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const starWidth = rect.width;

    if (x > starWidth / 2) {
      setSubRating(starNumber);
      sectionScore(starNumber);
    } else {
      setSubRating(starNumber - 0.5);
      sectionScore(starNumber - 0.5);
    }
  };

  const getRatingMeaning = (rating) => {
    if (rating === 5) return "Absolutely Amazing! A must-watch.";
    if (rating === 4.5) return "Outstanding! Highly recommended.";
    if (rating === 4) return "Great! Definitely worth watching.";
    if (rating === 3.5) return "Good! Enjoyable with some flaws.";
    if (rating === 3) return "Passed the time. Mixed Opinion.";
    if (rating === 2.5) return "Average, fell short of potential.";
    if (rating === 2) return "Pretty bad. Disappointing overall.";
    if (rating === 1.5) return "Poor. Hard to enjoy.";
    if (rating === 1) return "Really bad. Not recommended.";
    if (rating === 0.5) return "Awful. Avoid at all costs.";
    return "Not rated.";
  };

  return (
    <div
      style={{
        width: "100%",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          marginBottom: "0px",
          width: "fit-content",
        }}
      >
        {[1, 2, 3, 4, 5].map((starNumber) => {
          return (
            <div
              key={starNumber}
              onMouseMove={(e) => handleMouseMove(starNumber, e)}
              onMouseLeave={handleMouseLeave}
              onClick={(e) => handleClick(starNumber, e)}
              style={{ position: "relative" }}
            >
              {starNumber - 0.5 === hover ? (
                <FaRegStarHalfStroke
                  size={SIZE}
                  style={{ color: "lightblue" }}
                />
              ) : starNumber <= hover ? (
                <FaStar size={SIZE} style={{ color: "lightblue" }} />
              ) : (
                <FaRegStar size={SIZE} style={{ color: "lightblue" }} />
              )}
            </div>
          );
        })}
      </div>
      {showRatingMeaning && (
        <h1 style={{ fontSize: "20px" }}>{getRatingMeaning(hover)}</h1>
      )}
    </div>
  );
}

export default MainRating;
