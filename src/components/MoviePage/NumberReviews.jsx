"use client";

import React, { useEffect, useState } from "react";
import { getFilmRatings } from "@/Fetches/MongoDBGets";
import styles from "./TopSection.module.css";

function NumberReviews({ mediaId }) {
  const [noReviews, setNoReviews] = useState({});

  useEffect(() => {
    const getReviewsNo = async () => {
      try {
        const response = await getFilmRatings(mediaId);
        setNoReviews(response);
      } catch (error) {
        console.log(error);
      }
    };
    getReviewsNo();
  }, [mediaId]);
  return (
    <>
      <div className={styles["detail-bit"]}>
        <p className={styles["detail-title"]}>Number of Reviews</p>
        <p className={styles["detail-content"]}>
          {noReviews.NumberReviews || 0}
        </p>
      </div>
    </>
  );
}

export default NumberReviews;
