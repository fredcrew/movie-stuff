import React from "react";
import styles from "./TopSection.module.css";

function NumberReviews({ filmRatings }) {
  return (
    <>
      <div className={styles["detail-bit"]}>
        <p className={styles["detail-title"]}>Number of Reviews</p>
        <p className={styles["detail-content"]}>
          {(filmRatings && filmRatings.NumberReviews) || 0}
        </p>
      </div>
    </>
  );
}

export default NumberReviews;
