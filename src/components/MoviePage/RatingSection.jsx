"use client";

import React, { useState, useEffect } from "react";
import styles from "./RatingSection.module.css";
import { IoIosArrowDown } from "react-icons/io";
import StarRating from "./StarRating";
import ToggleSwitch from "./ToggleSwitch";
import MainRating from "./MainStarRating";
import { filmAttributes } from "@/Functions/FilmAttributes";
import { enableScroll, disableScroll } from "@/Functions/Scroll";
import { useApi } from "@/Functions/APIContext";

function RatingSection({
  mediaId,
  mediaType,
  genres = [],
  releaseDate = "",
  runtime = 0,
}) {
  const [activated, setActivated] = useState(false);
  const [submitted, setSubmitted] = useState("Submit Rating");
  const [arrowRotate, setArrowRotate] = useState(true);
  const [filmReleased, setFilmReleased] = useState(true);

  const { user } = useApi();

  const handleTogglePublic = (newState) => {
    setReview((prevReview) => ({
      ...prevReview,
      PublicShare: newState,
    }));
  };

  const handleToggleFriend = (newState) => {
    setReview((prevReview) => ({
      ...prevReview,
      FriendsShare: newState,
    }));
  };

  const [review, setReview] = useState({
    mediaId: mediaId,
    Rating: 0,
    Acting: 0,
    Story: 0,
    Review: "",
    FriendsShare: false,
    PublicShare: true,
    Descriptions: ["", ""],
    MediaType: mediaType,
  });

  const sendReview = async (e) => {
    e.stopPropagation();
    if (review.Rating === 0) {
      return;
    }
    try {
      const response = await fetch("/api/sendReview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...review,
          Story: Number(review.Story),
          Rating: Number(review.Rating),
          Acting: Number(review.Acting),
          genres: genres.map((genre) => genre.id),
          releaseDate: releaseDate.slice(0, 4),
          runtime,
        }),
      });

      if (response.ok) {
        setActivated(false);
        enableScroll();
        setSubmitted("Submitted");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const getReview = async () => {
      try {
        const response = await fetch(
          `/api/getReview?mediaId=${mediaId}&mediaType=${mediaType}`
        );

        if (response.status === 201) {
          const datas = await response.json();
          const data = datas.data;
          const {
            Acting,
            Review,
            Story,
            Rating,
            Descriptions,
            FriendsShare,
            PublicShare,
          } = data;

          setReview({
            mediaId,
            Rating,
            Acting,
            Story,
            Review,
            PublicShare,
            FriendsShare,
            Descriptions: Descriptions || ["", ""],
            MediaType: mediaType,
          });
        } else {
          setReview({
            mediaId: mediaId,
            Rating: 0,
            Acting: 0,
            Story: 0,
            Review: "",
            FriendsShare: true,
            PublicShare: false,
            Descriptions: ["", ""],
            MediaType: mediaType,
          });
        }
        if (response.status === 404) {
          const data = await response.json();
          setFilmReleased(data.isReleased);
        }
      } catch (error) {
        console.log(`Errors: ${error}`);
      }
    };

    getReview();
  }, [mediaId, mediaType]);

  const updateSectionScore = (score, type) => {
    setReview((prevReview) => ({
      ...prevReview,
      [type]: score,
    }));
  };

  const handleAttributeChange = (index, event) => {
    const value = event.target.value;
    setReview((prevReview) => {
      const newDescriptions = [...prevReview.Descriptions];
      newDescriptions[index] = value;
      return { ...prevReview, Descriptions: newDescriptions };
    });
  };

  const activateRating = () => {
    setActivated(true);
    disableScroll();
  };

  const exitRating = () => {
    setActivated(false);
    enableScroll();
  };

  const title = mediaType === "movie" ? "Movie" : "Series";

  return (
    <>
      <button
        className={styles["rate-button"]}
        onClick={activateRating}
        disabled={!user || !filmReleased || submitted === "Submitted"}
      >
        {!filmReleased
          ? "Yet to be released"
          : !user
          ? "Log In to Rate"
          : submitted === "Submitted"
          ? "Submitted"
          : `Rate the ${title}`}
      </button>

      {activated && (
        <div className={styles["backdrop"]} onClick={exitRating}>
          {submitted !== "Submitted Review" ? (
            <section className={styles["rating-section"]}>
              <div></div>
              <MainRating
                defaultRating={review.Rating ?? 0}
                sectionScore={(score) =>
                  updateSectionScore(Number(score), "Rating")
                }
              />

              <div className={styles["category-ratings"]}>
                <div
                  className={styles["category-rating"]}
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <div className={styles["star-rating"]}>
                    <StarRating
                      sectionScore={(score) =>
                        updateSectionScore(Number(score), "Acting")
                      }
                      defaultRating={review.Story ?? 0}
                    />
                  </div>
                  <h3 className={styles["category-name"]}>Acting</h3>
                </div>

                <div
                  className={styles["category-rating"]}
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <div className={styles["star-rating"]}>
                    <StarRating
                      sectionScore={(score) =>
                        updateSectionScore(Number(score), "Story")
                      }
                      defaultRating={review.Story ?? 0}
                    />
                  </div>
                  <h3 className={styles["category-name"]}>Story</h3>
                </div>
              </div>

              <div className={styles["describe-section"]}>
                <h1>Describe the film:</h1>
                <div>
                  <select
                    name="Select"
                    value={review.Descriptions[0]}
                    onChange={(e) => handleAttributeChange(0, e)}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                    }}
                  >
                    <option value="">Select...</option>
                    {Object.keys(filmAttributes).map((key) => (
                      <option key={key} value={key}>
                        {filmAttributes[key]}
                      </option>
                    ))}
                  </select>

                  <select
                    name="Select"
                    value={review.Descriptions[1]}
                    onChange={(e) => handleAttributeChange(1, e)}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <option value="">Select...</option>
                    {Object.keys(filmAttributes).map((key) => (
                      <option key={key} value={key}>
                        {filmAttributes[key]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <textarea
                cols="70"
                rows="20"
                value={review.Review}
                onChange={(e) =>
                  setReview({ ...review, Review: e.target.value })
                }
                onClick={(e) => e.stopPropagation()}
                className={styles.textarea}
              ></textarea>
              <button className={styles["submit-button"]} onClick={sendReview}>
                {submitted}
              </button>
              <div className={styles["advanced-section"]}>
                <h1
                  onClick={(e) => {
                    e.stopPropagation();
                    setArrowRotate(!arrowRotate);
                  }}
                  className={styles["advanced-title"]}
                >
                  Share{" "}
                  <span>
                    <IoIosArrowDown
                      style={{
                        transform: arrowRotate ? "rotate(-90deg)" : "",
                        transition: "all 0.3s ease-in-out",
                      }}
                    />
                  </span>
                </h1>

                {!arrowRotate && (
                  <div className={styles["advanced-details"]}>
                    <div>
                      <h1>Share With Friends:</h1>
                      <ToggleSwitch
                        toggled={review.FriendsShare}
                        onToggle={handleToggleFriend}
                      />
                    </div>
                    <div>
                      <h1>Share with the public:</h1>
                      <ToggleSwitch
                        toggled={review.PublicShare}
                        onToggle={handleTogglePublic}
                      />
                    </div>
                  </div>
                )}
              </div>
            </section>
          ) : submitted === "Submitted Review" ? (
            <div className={styles["rated-sign"]}>
              Your Review has been submitted
            </div>
          ) : (
            <h1></h1>
          )}
        </div>
      )}
    </>
  );
}

export default RatingSection;
