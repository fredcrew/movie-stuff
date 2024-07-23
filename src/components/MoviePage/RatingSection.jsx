"use client";

import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import StarRating from "./StarRating";
import { FaRegStarHalfStroke, FaRegStar } from "react-icons/fa6";
import styles from "./RatingSection.module.css";

function RatingSection({ mediaType, mediaID }) {
  const [rating, setRating] = useState(null);
  const [hover, setHover] = useState(0);
  const [ratingMeaning, setRatingMeaning] = useState("");
  const [submitted, setSubmitted] = useState("Submit Rating");

  const isLoggedIn = true;

  const [review, setReview] = useState({
    mediaID: mediaID,
    Rating: null,
    Acting: null,
    Story: null,
    Directing: null,
    Review: "",
    Descriptions: ["", ""],
    MediaType: mediaType,
  });

  const sendReview = async () => {
    try {
      if (
        review.Rating === null ||
        review.Acting === null ||
        review.Story === null ||
        review.Directing === null ||
        (review.Descriptions &&
          Array.isArray(review.Descriptions) &&
          review.Descriptions.every((desc) => desc === ""))
      ) {
        setSubmitted("Please fill all areas");
        return;
      }

      const response = await fetch("/api/sendReview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(review),
      });

      if (response.ok) {
        setSubmitted("Submitted Review");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const getReview = async () => {
      try {
        const response = await fetch(`/api/getReview?mediaID=${mediaID}`);

        if (response.status === 201) {
          const datas = await response.json();
          const data = datas.data;
          const { Acting, Review, Directing, Story, Rating, Descriptions } =
            data;

          setReview({
            mediaID,
            Rating,
            Acting,
            Story,
            Directing,
            Review,
            Descriptions: Descriptions || ["", ""],
            MediaType: mediaType,
          });

          setRating(Rating);
        } else {
          setReview({
            mediaID: mediaID,
            Rating: 0,
            Acting: 0,
            Story: 0,
            Directing: 0,
            Review: "",
            Descriptions: ["", ""],
            MediaType: mediaType,
          });
        }
      } catch (error) {
        console.log(`Errors: ${error}`);
      }
    };

    getReview();
  }, [mediaID, mediaType]);

  useEffect(() => {
    if (rating !== null) {
      setHover(rating);
    }
  }, [rating, setHover]);

  const handleMouseMove = (i, event) => {
    const rect = event.target.getBoundingClientRect();
    const x = event.clientX - rect.left;

    if (x > 25) {
      setHover(i + 0.5);
    } else {
      setHover(i);
    }
  };

  const showNoHalfStar = () => {
    if (rating !== null) {
      setHover(rating);
    } else {
      setHover(0);
    }
  };

  const getRatingMeaning = (hover) => {
    switch (hover) {
      case 0.5:
      case 1:
        return "Awful Film";
      case 1.5:
      case 2:
        return "Pretty Rubbish";
      case 2.5:
      case 3:
        return "Getting Better";
      case 3.5:
      case 4:
        return "Good";
      case 4.5:
        return "Really Good";
      case 5:
        return "Amazing";
      default:
        return "";
    }
  };

  useEffect(() => {
    setRatingMeaning(getRatingMeaning(hover));
  }, [hover]);

  const updateSectionScore = (score, type) => {
    setReview((prevReview) => ({
      ...prevReview,
      [type]: score,
    }));
  };

  const filmAttributes = {
    EmotionalImpact: "Emotionally Impacting",
    VisuallyStunning: "Visually Stunning",
    ThoughtProvoking: "Thought Provoking",
    Stupid: "Stupid",
    Fun: "Fun",
    FeelGood: "Feel Good",
    Inspiring: "Inspiring",
    Intense: "Intense",
  };

  const handleAttributeChange = (index, event) => {
    const value = event.target.value;
    console.log(value);
    setReview((prevReview) => {
      const newDescriptions = [...prevReview.Descriptions];
      newDescriptions[index] = value;
      return { ...prevReview, Descriptions: newDescriptions };
    });
  };

  const heartToggle = () => {
    setLiked(!liked);
  };

  return (
    <section
      className={`${styles["rhs-block"]} ${styles["user-rating-section"]}`}
    >
      {isLoggedIn === true && submitted !== "Submitted Review" ? (
        <section className={styles["rating-section"]}>
          <div className={styles["main-rating"]}>
            {[...Array(5)].map((star, i) => {
              const ratingValue = i + 1;

              return (
                <label key={i}>
                  <input
                    type="radio"
                    name="rating"
                    className={styles["categories-rating"]}
                    value={ratingValue}
                  />

                  {hover % 1 !== 0 && ratingValue - 0.5 === hover ? (
                    <FaRegStarHalfStroke
                      size={40}
                      onMouseMove={(event) =>
                        handleMouseMove(ratingValue - 0.5, event)
                      }
                      style={{ color: "darkcyan" }}
                      onClick={() => {
                        setRating(ratingValue - 0.5);
                        setReview((prevReview) => ({
                          ...prevReview,
                          Rating: hover,
                        }));
                      }}
                      onMouseLeave={showNoHalfStar}
                    />
                  ) : ratingValue > hover ? (
                    <FaRegStar
                      size={40}
                      onMouseMove={(event) =>
                        handleMouseMove(ratingValue - 0.5, event)
                      }
                      onMouseLeave={showNoHalfStar}
                      style={{ color: "darkcyan" }}
                    />
                  ) : (
                    <FaStar
                      size={40}
                      onMouseMove={() =>
                        handleMouseMove(ratingValue - 0.5, event)
                      }
                      style={{ color: "darkcyan" }}
                      onMouseLeave={showNoHalfStar}
                      onClick={() => {
                        setRating(ratingValue);
                        setReview((prevReview) => ({
                          ...prevReview,
                          Rating: hover,
                        }));
                      }}
                    />
                  )}
                </label>
              );
            })}
            <h2
              style={{
                marginBottom: hover ? "0px" : "22px",
                marginTop: "5px",
                scale: "1.2",
              }}
              className={styles["rating-meaning"]}
            >
              {ratingMeaning}
            </h2>
          </div>

          {review.Rating !== null ? (
            <div className={styles["category-ratings"]}>
              <div className={styles["category-rating"]}>
                <div className={styles["star-rating"]}>
                  <StarRating
                    sectionScore={(score) =>
                      updateSectionScore(score, "Acting")
                    }
                    defaultRating={review.Acting}
                  />
                </div>
                <h3 className={styles["category-name"]}>Acting</h3>
              </div>

              <div className={styles["category-rating"]}>
                <div className={styles["star-rating"]}>
                  <StarRating
                    sectionScore={(score) => updateSectionScore(score, "Story")}
                    defaultRating={review.Story}
                  />
                </div>
                <h3 className={styles["category-name"]}>Story</h3>
              </div>

              <div className={styles["category-rating"]}>
                <div className={styles["star-rating"]}>
                  <StarRating
                    sectionScore={(score) =>
                      updateSectionScore(score, "Directing")
                    }
                    defaultRating={review.Directing}
                  />
                </div>
                <h3 className={styles["category-name"]}>Directing</h3>
              </div>
            </div>
          ) : (
            <div></div>
          )}

          <div className={styles["describe-section"]}>
            <h1>Describe the film:</h1>
            <select
              name="Select"
              value={review.Descriptions[0]}
              onChange={(e) => handleAttributeChange(0, e)}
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
            >
              <option value="">Select...</option>
              {Object.keys(filmAttributes).map((key) => (
                <option key={key} value={key}>
                  {filmAttributes[key]}
                </option>
              ))}
            </select>
          </div>
          <textarea
            cols="70"
            rows="20"
            value={review.Review}
            onChange={(e) => setReview({ ...review, Review: e.target.value })}
            className={styles.textarea}
          ></textarea>
          <button onClick={sendReview}>{submitted}</button>
        </section>
      ) : isLoggedIn === true && submitted === "Submitted Review" ? (
        <div className={styles["rated-sign"]}>
          Your Review has been submitted
        </div>
      ) : (
        <h1>Please Log In to rate the film</h1>
      )}
    </section>
  );
}

export default RatingSection;
