"use client";
import React, { useState, useEffect } from "react";
import styles from "./index.module.css";
import { disableScroll, enableScroll } from "@/Functions/Scroll";
import { IoIosArrowForward } from "react-icons/io";

import MainStarBlock from "./mainStarRating";
import CategoryRatings from "./categoryRatings";
import DescriptionSelects from "./descriptionsSelect";
import ReviewTextarea from "./reviewTextArea";
import SeasonRatings from "./seasonRatings";
import TagInput from "./tagInput";
import ShareToggles from "./shareToggles";

export default function RatingSection({
  mediaId,
  mediaType,
  genres = [],
  releaseDate = "",
  runtime = 0,
  filmData,
}) {
  const [review, setReview] = useState({
    mediaId,
    Rating: 0,
    Acting: 0,
    Story: 0,
    Review: "",
    FriendsShare: true,
    PublicShare: false,
    Descriptions: ["", ""],
    MediaType: mediaType,
    tags: [],
  });

  const [allSeasonReviews, setAllSeasonReviews] = useState([]);
  const [activated, setActivated] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [seasonRateShow, setSeasonRateShow] = useState(false);
  const [chosenSeason, setChosenSeason] = useState(1);
  const [tagSuggestions, setTagSuggestions] = useState([]);

  // check login
  useEffect(() => {
    async function checkLogin() {
      const res = await fetch("/api/showAccount", { method: "POST" });
      setIsLoggedIn(res.status === 201);
    }
    checkLogin();
  }, []);

  useEffect(() => {
    const getReview = async () => {
      try {
        const res = await fetch(
          `/api/getReview?mediaId=${mediaId}&mediaType=${mediaType}`
        );
        const json = await res.json();
        const data = json.data;

        if (res.status === 201 && data) {
          setTagSuggestions(json.allUserTags);
        }

        if (res.status === 201 && data) {
          setReview({
            mediaId,
            MediaType: mediaType,
            Rating: data.Rating,
            Acting: data.Acting,
            Story: data.Story,
            Review: data.Review,
            FriendsShare: data.FriendsShare,
            PublicShare: data.PublicShare,
            Descriptions: data.Descriptions || ["", ""],
            tags: data.tags || [],
          });
          setAllSeasonReviews(data.SeasonReviews || []);
        } else {
          setReview({
            mediaId,
            MediaType: mediaType,
            Rating: 0,
            Acting: 0,
            Story: 0,
            Review: "",
            FriendsShare: true,
            PublicShare: false,
            Descriptions: ["", ""],
            tags: data?.tags || [],
          });
          setAllSeasonReviews([]);
        }
        if (res.status === 404) {
          setFilmReleased(json.isReleased);
        }
      } catch (err) {
        console.error("Error fetching review:", err);
      }
    };
    getReview();
  }, [mediaId, mediaType]);

  const handleToggle = (field, value) => {
    setReview((prev) => ({ ...prev, [field]: value }));
  };

  const handleSeasonChange = (seasonIndex) => {
    setChosenSeason(seasonIndex);
  };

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
          title: filmData.title,
          posterPath: filmData.posterPath,
        }),
      });

      if (response.ok) {
        setActivated(false);
        enableScroll();
        setSubmitted(true);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const activateRating = () => {
    setActivated(true);
    disableScroll();
  };

  if (!isLoggedIn)
    return (
      <div className={styles["rate-section"]}>
        {" "}
        <h1 className={styles["rate-section-title-cover"]}>Log in to review</h1>
      </div>
    );
  if (submitted)
    return (
      <div className={styles["rate-section"]}>
        {" "}
        <h1 className={styles["rate-section-title-cover"]}>Submitted</h1>
      </div>
    );

  return (
    <div className={styles["rate-section"]}>
      <MainStarBlock
        rating={review.Rating}
        onExpand={activateRating}
        setReview={setReview}
        onlyShowStars={false}
        showRatingMeaning={false}
      />
      {activated && (
        <div
          className={styles.backdrop}
          onClick={() => {
            enableScroll();
            setActivated(false);
          }}
        >
          <section className={styles["rating-section"]}>
            {mediaType === "tv" && (
              <div className={styles["season-rating-bar"]}>
                <div
                  style={{
                    display: "flex",
                    width: "fit-content",
                    cursor: "pointer",
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSeasonRateShow(!seasonRateShow);
                  }}
                >
                  <h1>Rate By Season</h1>
                  <span>
                    <IoIosArrowForward
                      className={styles.arrow}
                      style={{
                        transform: seasonRateShow ? "rotate(90deg)" : "",
                        transition: "all 0.3s ease",
                        scale: 1.4,
                        color: "white",
                      }}
                    />
                  </span>
                </div>

                {seasonRateShow && (
                  <div className={styles.seasons}>
                    {Array.from({ length: filmData.noSeasons }, (_, index) => (
                      <p
                        key={index}
                        style={{
                          color: chosenSeason === index + 1 ? "white" : "grey",
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSeasonChange(index + 1);
                        }}
                      >
                        S:{index + 1}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}
            {!seasonRateShow ? (
              <>
                <MainStarBlock
                  rating={review.Rating}
                  setReview={setReview}
                  onlyShowStars={true}
                  showRatingMeaning={true}
                />

                <CategoryRatings
                  acting={review.Acting}
                  story={review.Story}
                  onChange={(type, score) =>
                    setReview((r) => ({ ...r, [type]: score }))
                  }
                />

                <DescriptionSelects
                  descriptions={review.Descriptions}
                  onChange={(i, desc) =>
                    setReview((r) => {
                      const D = [...r.Descriptions];
                      D[i] = desc;
                      return { ...r, Descriptions: D };
                    })
                  }
                />

                <ReviewTextarea
                  text={review.Review}
                  onChange={(val) => setReview((r) => ({ ...r, Review: val }))}
                />
                <button
                  className={styles["submit-button"]}
                  onClick={sendReview}
                >
                  Submit
                </button>

                <div
                  className={styles["advanced-section"]}
                  onClick={(e) => e.stopPropagation()}
                >
                  <ShareToggles
                    friends={review.FriendsShare}
                    onFriends={(v) => handleToggle("FriendsShare", v)}
                    publicShare={review.PublicShare}
                    onPublic={(v) => handleToggle("PublicShare", v)}
                  />

                  <TagInput
                    tags={review.tags}
                    tagSuggestions={tagSuggestions}
                    setReview={setReview}
                    onRemove={(tag) =>
                      setReview((r) => ({
                        ...r,
                        tags: r.tags.filter((t) => t !== tag),
                      }))
                    }
                  />
                </div>
              </>
            ) : (
              <>
                <SeasonRatings
                  noSeasons={filmData.noSeasons}
                  chosenSeason={chosenSeason}
                  setAllSeasonReviews={setAllSeasonReviews}
                  allSeasonReviews={allSeasonReviews}
                  onSeason={(s) => setChosenSeason(s)}
                />
                <div
                  className={styles["advanced-section"]}
                  onClick={(e) => e.stopPropagation()}
                >
                  <ShareToggles
                    friends={review.FriendsShare}
                    onFriends={(v) => handleToggle("FriendsShare", v)}
                    publicShare={review.PublicShare}
                    onPublic={(v) => handleToggle("PublicShare", v)}
                  />
                </div>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
