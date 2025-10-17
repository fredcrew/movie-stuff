import React from "react";
import styles from "./categoryRatings.module.css";
import StarRating from "./StarRating";

export default function CategoryRatings({ acting, story, onChange }) {
  return (
    <div className={styles["category-ratings"]}>
      <div
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <StarRating
          defaultRating={acting}
          sectionScore={(score) => onChange("Acting", score)}
        />
        <h3 className={styles["category-name"]}>Acting</h3>
      </div>
      <div
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <StarRating
          defaultRating={story}
          sectionScore={(score) => onChange("Story", score)}
        />
        <h3 className={styles["category-name"]}>Story</h3>
      </div>
    </div>
  );
}
