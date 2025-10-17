import React from "react";
import styles from "./index.module.css";
import MainRating from "./MainRatingStars";

export default function MainStarBlock({
  rating,
  onExpand,
  setReview,
  onlyShowStars,
  showRatingMeaning,
}) {
  const updateSectionScore = (score, type) => {
    setReview((prevReview) => ({
      ...prevReview,
      [type]: score,
    }));
  };

  return (
    <>
      {!onlyShowStars && <div className={styles["rate-title"]}>Review</div>}

      <div className={!onlyShowStars ? styles["stars"] : undefined}>
        <MainRating
          defaultRating={rating ?? 0}
          showRatingMeaning={showRatingMeaning}
          SIZE={onlyShowStars ? 50 : 40}
          sectionScore={(score) => updateSectionScore(Number(score), "Rating")}
        />
      </div>

      {!onlyShowStars && (
        <button onClick={onExpand} className={styles["expand-button"]}>
          Expand and Submit
        </button>
      )}
    </>
  );
}
