import React from "react";
import styles from "./index.module.css";
import MainRating from "./MainRatingStars";

export default function SeasonRatings({
  chosenSeason,
  onSeason,
  allSeasonReviews,
  setAllSeasonReviews,
}) {
  const sendSeasonReview = async (e) => {
    e.stopPropagation();

    const allRatingsAreZero = allSeasonReviews.every(
      (review) => review.Rating === 0
    );

    if (allRatingsAreZero) {
      return;
    }

    if (review.Rating === 0) {
      alert("Need to give a main review first");
      return;
    }

    allSeasonReviews.push({
      FriendsShare: review.FriendsShare,
      PublicShare: review.PublicShare,
      mediaId,
      title: filmData.title,
      posterPath: filmData.posterPath,
    });
    try {
      const response = await fetch("/api/sendSeasonReview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ reviews: allSeasonReviews }),
      });

      if (response.status === 201) {
        setActivated(false);
        enableScroll();
        setSubmitted("Submitted");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const updateSeasonScore = (score, season) => {
    const existingReview = allSeasonReviews.findIndex(
      (review) => review.seasonNumber === season
    );

    if (existingReview > -1) {
      setAllSeasonReviews((prevSeasonReviews) => {
        const updatedSeasonReviews = [...prevSeasonReviews];

        updatedSeasonReviews[existingReview] = {
          ...updatedSeasonReviews[existingReview],
          Rating: Number(score),
        };

        return updatedSeasonReviews;
      });
    } else {
      setAllSeasonReviews((prevSeasonReviews) => {
        const updatedSeasonReviews = [...prevSeasonReviews];

        updatedSeasonReviews.push({
          seasonNumber: season,
          Rating: Number(score),
        });

        return updatedSeasonReviews;
      });
    }
  };

  return (
    <div className={styles.seasonSection}>
      {chosenSeason && (
        <>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <MainRating
              defaultRating={
                allSeasonReviews.find(
                  (review) => review.seasonNumber === chosenSeason
                )?.Rating || 0
              }
              sectionScore={(Rating) =>
                updateSeasonScore(Number(Rating), chosenSeason)
              }
            />

            <button
              className={styles["submit-button"]}
              onClick={sendSeasonReview}
            >
              Submit Rating
            </button>
          </div>
        </>
      )}
    </div>
  );
}
