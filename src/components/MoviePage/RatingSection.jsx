"use client";

import React, { useState, useEffect } from "react";
import styles from "./RatingSection.module.css";
import { FaRegStarHalfStroke, FaRegStar } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import StarRating from "./StarRating";
import { useApi } from "@/Functions/APIContext";
import ToggleSwitch from "./ToggleSwitch";

function RatingSection({ mediaId, mediaType }) {
  const [activated, setActivated] = useState(false);
  const [submitted, setSubmitted] = useState("Submit Rating");
  const [rating, setRating] = useState(null);
  const [ratingMeaning, setRatingMeaning] = useState("");
  const [hover, setHover] = useState(0);
  const [arrowRotate, setArrowRotate] = useState(true);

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
    Rating: null,
    Acting: null,
    Story: null,
    Review: "",
    FriendsShare: false,
    PublicShare: true,
    Descriptions: ["", ""],
    MediaType: mediaType,
  });

  const sendReview = async (e) => {
    e.stopPropagation();
    try {
      if (
        review.Rating === null &&
        review.Acting === null &&
        review.Story === null &&
        review.Descriptions &&
        Array.isArray(review.Descriptions) &&
        review.Descriptions.every((desc) => desc === "")
      ) {
        return;
      }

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
        const response = await fetch(`/api/getReview?mediaId=${mediaId}`);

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

          setRating(Rating);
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
      } catch (error) {
        console.log(`Errors: ${error}`);
      }
    };

    getReview();
  }, [mediaId, mediaType]);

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
    FeelGood: "Feel Good",
    Fun: "Fun",
    ThoughtProvoking: "Thought Provoking",
    EmotionallyImpacting: "Emotionally Impacting",
    Powerful: "Powerful",
    Gripping: "Gripping",
    Authentic: "Authentic",
    Moving: "Moving",
    Stupid: "Stupid",
    Bizarre: "Bizarre",
    Suspenseful: "Suspenseful",
    Romantic: "Romantic",
    Dark: "Dark",
    Funny: "Funny",
    Intimate: "Intimate",
    ActionPacked: "Action-Packed",
  };

  const handleAttributeChange = (index, event) => {
    const value = event.target.value;
    setReview((prevReview) => {
      const newDescriptions = [...prevReview.Descriptions];
      newDescriptions[index] = value;
      return { ...prevReview, Descriptions: newDescriptions };
    });
  };

  const disableScroll = () => {
    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
    document.body.style.top = `-${scrollY}px`;
  };

  const enableScroll = () => {
    const scrollY = document.body.style.top;
    document.body.style.position = "";
    document.body.style.width = "";
    document.body.style.top = "";
    window.scrollTo(0, parseInt(scrollY || "0") * -1);
  };

  const activateRating = () => {
    setActivated(true);
    disableScroll();
  };

  const exitRating = () => {
    setActivated(false);
    enableScroll();
  };

  return (
    <>
      <button
        className={styles["rate-button"]}
        onClick={activateRating}
        disabled={!user}
      >
        {user && submitted !== "Submitted"
          ? "Rate the Film"
          : user && submitted === "Submitted"
          ? "Submitted"
          : "Log In to Rate"}
      </button>

      {activated && (
        <div className={styles["backdrop"]} onClick={exitRating}>
          {submitted !== "Submitted Review" ? (
            <section className={styles["rating-section"]}>
              <div
                className={styles["main-rating"]}
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                }}
              >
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
                          onClick={(e) => {
                            setRating(ratingValue - 0.5);
                            setReview((prevReview) => ({
                              ...prevReview,
                              Rating: hover,
                            }));
                            e.stopPropagation();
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
                          onClick={(e) => {
                            setRating(ratingValue);
                            setReview((prevReview) => ({
                              ...prevReview,
                              Rating: hover,
                            }));
                            e.stopPropagation();
                          }}
                        />
                      )}
                    </label>
                  );
                })}
                <h2
                  style={{
                    marginTop: "5px",
                    scale: "1.2",
                  }}
                  className={styles["rating-meaning"]}
                >
                  {ratingMeaning ? ratingMeaning : "Overall Score"}
                </h2>
              </div>

              {review.Rating !== null ? (
                <div className={styles["category-ratings"]}>
                  <div
                    className={styles["category-rating"]}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                    }}
                  >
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

                  <div
                    className={styles["category-rating"]}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                    }}
                  >
                    <div className={styles["star-rating"]}>
                      <StarRating
                        sectionScore={(score) =>
                          updateSectionScore(score, "Story")
                        }
                        defaultRating={review.Story}
                      />
                    </div>
                    <h3 className={styles["category-name"]}>Story</h3>
                  </div>
                </div>
              ) : (
                <div className={styles["category-ratings"]}>
                  <div className={styles["category-rating"]}>
                    <div className={styles["star-rating"]}>
                      <StarRating sectionScore={0} />
                    </div>
                    <h3 className={styles["category-name"]}>Acting</h3>
                  </div>

                  <div className={styles["category-rating"]}>
                    <div className={styles["star-rating"]}>
                      <StarRating sectionScore={0} />
                    </div>
                    <h3 className={styles["category-name"]}>Story</h3>
                  </div>
                </div>
              )}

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
