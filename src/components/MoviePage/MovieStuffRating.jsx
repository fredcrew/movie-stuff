"use client";

import React from "react";
import styles from "./TopSection.module.css";

function MovieStuffRatings({ filmRatings }) {
  return (
    <p className={styles["score-value"]}>
      {filmRatings ? `${filmRatings.Rating}%` : `N/A`}
    </p>
  );
}
export default MovieStuffRatings;
