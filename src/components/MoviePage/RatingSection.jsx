// "use client";

// import React, { useState, useEffect } from "react";
// import styles from "./RatingSection.module.css";
// import StarRating from "./ratingSection/StarRating";
// import ToggleSwitch from "./ratingSection/ToggleSwitch";
// import MainRating from "./ratingSection/MainRatingStars";
// import { filmAttributes } from "@/Functions/FilmAttributes";
// import { enableScroll, disableScroll } from "@/Functions/Scroll";
// import { IoIosArrowForward } from "react-icons/io";

// function RatingSection({
//   mediaId,
//   mediaType,
//   genres = [],
//   releaseDate = "",
//   runtime = 0,
//   filmData,
// }) {
//   const [activated, setActivated] = useState(false);
//   const [submitted, setSubmitted] = useState("Submit Rating");
//   const [filmReleased, setFilmReleased] = useState(true);
//   const [seasonRateShow, setSeasonRateShow] = useState(false);
//   const [chosenSeason, setChosenSeason] = useState(1);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const suggestions = ["hello", "help", "hero", "height"];
//   const [inputValue, setInputValue] = useState("");
//   const [ghostText, setGhostText] = useState("");
//   const [tags, setTags] = useState([]);
//   const [review, setReview] = useState({
//     mediaId: mediaId,
//     Rating: 0,
//     Acting: 0,
//     Story: 0,
//     Review: "",
//     FriendsShare: true,
//     PublicShare: false,
//     Descriptions: ["", ""],
//     MediaType: mediaType,
//     tags,
//   });
//   const [allSeasonReviews, setAllSeasonReviews] = useState([]);

//   const handleTogglePublic = (newState) => {
//     setReview((prevReview) => ({
//       ...prevReview,
//       PublicShare: newState,
//     }));
//   };

//   const handleToggleFriend = (newState) => {
//     setReview((prevReview) => ({
//       ...prevReview,
//       FriendsShare: newState,
//     }));
//   };

//   const sendSeasonReview = async (e) => {
//     e.stopPropagation();

//     const allRatingsAreZero = allSeasonReviews.every(
//       (review) => review.Rating === 0
//     );

//     if (allRatingsAreZero) {
//       return;
//     }

//     if (review.Rating === 0) {
//       alert("Need to give a main review first");
//       return;
//     }

//     allSeasonReviews.push({
//       FriendsShare: review.FriendsShare,
//       PublicShare: review.PublicShare,
//       mediaId,
//       title: filmData.title,
//       posterPath: filmData.posterPath,
//     });
//     try {
//       const response = await fetch("/api/sendSeasonReview", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ reviews: allSeasonReviews }),
//       });

//       if (response.status === 201) {
//         setActivated(false);
//         enableScroll();
//         setSubmitted("Submitted");
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const sendReview = async (e) => {
//     e.stopPropagation();
//     if (review.Rating === 0) {
//       return;
//     }
//     try {
//       const response = await fetch("/api/sendReview", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           ...review,
//           Story: Number(review.Story),
//           Rating: Number(review.Rating),
//           Acting: Number(review.Acting),
//           genres: genres.map((genre) => genre.id),
//           releaseDate: releaseDate.slice(0, 4),
//           runtime,
//           title: filmData.title,
//           posterPath: filmData.posterPath,
//         }),
//       });

//       if (response.ok) {
//         setActivated(false);
//         enableScroll();
//         setSubmitted("Submitted");
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   //checked
//   useEffect(() => {
//     const loggedInCheck = async () => {
//       try {
//         const response = await fetch("/api/showAccount", {
//           method: "POST",
//         });

//         if (response.status === 201) {
//           setIsLoggedIn(true);
//         } else {
//           setIsLoggedIn(false);
//         }
//       } catch (error) {
//         setIsLoggedIn(false);
//       }
//     };
//     loggedInCheck();
//   }, []);

//   useEffect(() => {
//     const getReview = async () => {
//       try {
//         const response = await fetch(
//           `/api/getReview?mediaId=${mediaId}&mediaType=${mediaType}`
//         );

//         const datas = await response.json();
//         const data = datas.data;

//         const {
//           Acting,
//           Review,
//           Story,
//           Rating,
//           Descriptions,
//           FriendsShare,
//           PublicShare,
//           SeasonReviews,
//         } = data;

//         const userTags = data.tags;

//         setAllSeasonReviews(SeasonReviews || []);

//         if (response.status === 201) {
//           setReview({
//             mediaId,
//             Rating,
//             Acting,
//             Story,
//             Review,
//             PublicShare,
//             FriendsShare,
//             Descriptions: Descriptions || ["", ""],
//             MediaType: mediaType,
//             userTags,
//           });
//         } else {
//           setReview({
//             mediaId: mediaId,
//             Rating: 0,
//             Acting: 0,
//             Story: 0,
//             Review: "",
//             FriendsShare: true,
//             PublicShare: false,
//             Descriptions: ["", ""],
//             MediaType: mediaType,
//             userTags,
//           });

//           setTags(userTags);

//           setAllSeasonReviews([]);
//         }
//         if (response.status === 404) {
//           const data = await response.json();
//           setFilmReleased(data.isReleased);
//         }
//       } catch (error) {
//         console.log(error);
//       }
//     };

//     getReview();
//   }, [mediaId, mediaType]);

//   const updateSectionScore = (score, type) => {
//     setReview((prevReview) => ({
//       ...prevReview,
//       [type]: score,
//     }));
//   };

//   const updateSeasonScore = (score, season) => {
//     const existingReview = allSeasonReviews.findIndex(
//       (review) => review.seasonNumber === season
//     );

//     if (existingReview > -1) {
//       setAllSeasonReviews((prevSeasonReviews) => {
//         const updatedSeasonReviews = [...prevSeasonReviews];

//         updatedSeasonReviews[existingReview] = {
//           ...updatedSeasonReviews[existingReview],
//           Rating: Number(score),
//         };

//         return updatedSeasonReviews;
//       });
//     } else {
//       setAllSeasonReviews((prevSeasonReviews) => {
//         const updatedSeasonReviews = [...prevSeasonReviews];

//         updatedSeasonReviews.push({
//           seasonNumber: season,
//           Rating: Number(score),
//         });

//         return updatedSeasonReviews;
//       });
//     }
//   };

//   const handleSeasonChange = (seasonIndex) => {
//     setChosenSeason(seasonIndex);
//   };

//   const handleAttributeChange = (index, event) => {
//     const key = event.target.value;
//     const value = filmAttributes[key];

//     setReview((prevReview) => {
//       const newDescriptions = [...prevReview.Descriptions];
//       newDescriptions[index] = value;
//       return { ...prevReview, Descriptions: newDescriptions };
//     });
//   };

//   const activateRating = () => {
//     setActivated(true);
//     disableScroll();
//   };

//   const exitRating = () => {
//     setActivated(false);
//     enableScroll();
//   };

//   const sharedStyles = {
//     fontSize: "12px",
//     fontFamily: "inherit",
//     padding: "8px",
//     border: "none",
//     width: "80%",
//     border: "1px solid lightblue",
//     boxSizing: "border-box",
//     lineHeight: "1.4",
//     height: "25px",
//   };

//   const removeTag = (name) => {
//     tags.filter((item) => item !== name);
//   };

//   const updateGhost = (val) => {
//     const match = suggestions.find((s) =>
//       s.toLowerCase().startsWith(val.toLowerCase())
//     );
//     setGhostText(match && val ? match : "");
//   };

//   const handleTagInputChange = (e) => {
//     const val = e.target.value;
//     setInputValue(val);
//     updateGhost(val);
//   };

//   const handleKeyDownTagInput = (e) => {
//     if (e.key === "Tab" && ghostText) {
//       e.preventDefault();
//       setInputValue(ghostText);
//       setGhostText("");
//     }
//   };

//   const handleTagInputSubmit = (e) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       let value;
//       if (!ghostText) {
//         value = e.target.value.trim().toLowerCase();
//       } else {
//         value = ghostText;
//       }

//       if (value === "") return;
//       if (tags.includes(value)) return;

//       setTags((prevTags) => [value, ...prevTags]);
//       setReview((prevReview) => ({
//         ...prevReview,
//         tags: [value, ...prevReview.tags],
//       }));
//       e.target.value = "";
//     }
//   };

//   if (!filmReleased)
//     return (
//       <div className={styles["rate-section"]}>
//         <h1 className={styles["rate-section-title-cover"]}>
//           Yet to be released, come back later to review
//         </h1>
//       </div>
//     );
//   if (!isLoggedIn)
//     return (
//       <div className={styles["rate-section"]}>
//         <h1 className={styles["rate-section-title-cover"]}>Log in to review</h1>
//       </div>
//     );
//   if (submitted === "Submitted")
//     return (
//       <div className={styles["rate-section"]}>
//         <h1 className={styles["rate-section-title-cover"]}>Submitted</h1>
//       </div>
//     );

//   return (
//     <>
//       <div className={styles["rate-section"]}>
//         <div className={styles["rate-title"]}>Review</div>

//         {!seasonRateShow ? (
//           <MainRating
//             SIZE={40}
//             showRatingMeaning={false}
//             defaultRating={review.Rating ?? 0}
//             sectionScore={(score) =>
//               updateSectionScore(Number(score), "Rating")
//             }
//           />
//         ) : (
//           <MainRating
//             SIZE={40}
//             showRatingMeaning={false}
//             defaultRating={
//               allSeasonReviews.find(
//                 (review) => review.seasonNumber === chosenSeason
//               )?.Rating || 0
//             }
//             sectionScore={(Rating) =>
//               updateSeasonScore(Number(Rating), chosenSeason)
//             }
//           />
//         )}

//         <button
//           className={styles["expand-button"]}
//           onClick={activateRating}
//           disabled={!isLoggedIn || !filmReleased || submitted === "Submitted"}
//         >
//           Expand and Submit
//         </button>
//       </div>

//       {activated && (
//         <div className={styles["backdrop"]} onClick={exitRating}>
//           {submitted !== "Submitted Review" ? (
//             <section className={styles["rating-section"]}>
//               {mediaType === "tv" && (
//                 <div className={styles["season-rating-bar"]}>
//                   <div
//                     style={{
//                       display: "flex",
//                       width: "fit-content",
//                       cursor: "pointer",
//                     }}
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       setSeasonRateShow(!seasonRateShow);
//                     }}
//                   >
//                     <h1>Rate By Season</h1>
//                     <span>
//                       <IoIosArrowForward
//                         className={styles.arrow}
//                         style={{
//                           transform: seasonRateShow ? "rotate(90deg)" : "",
//                           transition: "all 0.3s ease",
//                           scale: 1.4,
//                           color: "white",
//                         }}
//                       />
//                     </span>
//                   </div>

//                   {seasonRateShow && (
//                     <div className={styles.seasons}>
//                       {Array.from(
//                         { length: filmData.noSeasons },
//                         (_, index) => (
//                           <p
//                             key={index}
//                             style={{
//                               color:
//                                 chosenSeason === index + 1 ? "white" : "grey",
//                             }}
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               handleSeasonChange(index + 1);
//                             }}
//                           >
//                             S:{index + 1}
//                           </p>
//                         )
//                       )}
//                     </div>
//                   )}
//                 </div>
//               )}

//               {!seasonRateShow ? (
//                 <>
//                   <MainRating
//                     defaultRating={review.Rating ?? 0}
//                     sectionScore={(score) =>
//                       updateSectionScore(Number(score), "Rating")
//                     }
//                   />

//                   <div className={styles["category-ratings"]}>
//                     <div
//                       className={styles["category-rating"]}
//                       onClick={(e) => {
//                         e.stopPropagation();
//                       }}
//                     >
//                       <div className={styles["star-rating"]}>
//                         <StarRating
//                           sectionScore={(score) =>
//                             updateSectionScore(Number(score), "Acting")
//                           }
//                           defaultRating={review.Story ?? 0}
//                         />
//                       </div>
//                       <h3 className={styles["category-name"]}>Acting</h3>
//                     </div>

//                     <div
//                       className={styles["category-rating"]}
//                       onClick={(e) => {
//                         e.stopPropagation();
//                       }}
//                     >
//                       <div className={styles["star-rating"]}>
//                         <StarRating
//                           sectionScore={(score) =>
//                             updateSectionScore(Number(score), "Story")
//                           }
//                           defaultRating={review.Story ?? 0}
//                         />
//                       </div>
//                       <h3 className={styles["category-name"]}>Story</h3>
//                     </div>
//                   </div>

//                   <div className={styles["describe-section"]}>
//                     <div>
//                       <select
//                         name="Select"
//                         value={
//                           Object.keys(filmAttributes).find(
//                             (key) =>
//                               filmAttributes[key] === review.Descriptions[0]
//                           ) || ""
//                         }
//                         onChange={(e) => handleAttributeChange(0, e)}
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           e.preventDefault();
//                         }}
//                       >
//                         <option value="">Select...</option>
//                         {Object.keys(filmAttributes).map((key) => (
//                           <option key={key} value={key}>
//                             {filmAttributes[key]}
//                           </option>
//                         ))}
//                       </select>

//                       <select
//                         name="Select"
//                         value={
//                           Object.keys(filmAttributes).find(
//                             (key) =>
//                               filmAttributes[key] === review.Descriptions[1]
//                           ) || ""
//                         }
//                         onChange={(e) => handleAttributeChange(1, e)}
//                         onClick={(e) => e.stopPropagation()}
//                       >
//                         <option value="">Select...</option>
//                         {Object.keys(filmAttributes).map((key) => (
//                           <option key={key} value={key}>
//                             {filmAttributes[key]}
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                   </div>

//                   <textarea
//                     cols="70"
//                     rows="20"
//                     value={review.Review}
//                     onChange={(e) =>
//                       setReview({ ...review, Review: e.target.value })
//                     }
//                     onClick={(e) => e.stopPropagation()}
//                     className={styles.textarea}
//                   ></textarea>
//                   <button
//                     className={styles["submit-button"]}
//                     onClick={sendReview}
//                   >
//                     {submitted}
//                   </button>
//                 </>
//               ) : (
//                 <div
//                   style={{
//                     display: "flex",
//                     flexDirection: "column",
//                     alignItems: "center",
//                   }}
//                 >
//                   <MainRating
//                     defaultRating={
//                       allSeasonReviews.find(
//                         (review) => review.seasonNumber === chosenSeason
//                       )?.Rating || 0
//                     }
//                     sectionScore={(Rating) =>
//                       updateSeasonScore(Number(Rating), chosenSeason)
//                     }
//                   />

//                   <button
//                     className={styles["submit-button"]}
//                     onClick={sendSeasonReview}
//                   >
//                     Submit Rating
//                   </button>
//                 </div>
//               )}

//               <div
//                 className={styles["advanced-section"]}
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 <div className={styles["share-section"]}>
//                   <div>
//                     <h1>Share With Friends:</h1>
//                     <ToggleSwitch
//                       toggled={review.FriendsShare}
//                       onToggle={handleToggleFriend}
//                     />
//                   </div>
//                   <div>
//                     <h1>Share with Public:</h1>
//                     <ToggleSwitch
//                       toggled={review.PublicShare}
//                       onToggle={handleTogglePublic}
//                     />
//                   </div>
//                 </div>

//                 <div className={styles["tag-section"]}>
//                   <h1>Tags</h1>
//                   <div style={{ position: "relative", width: "250px" }}>
//                     <input
//                       type="text"
//                       value={ghostText}
//                       disabled
//                       style={{
//                         ...sharedStyles,
//                         position: "absolute",
//                         top: 0,
//                         left: 0,
//                         borderRadius: "5px",
//                         color: "#ccc",
//                         backgroundColor: "transparent",
//                         borderColor: "transparent",
//                         zIndex: 1,
//                       }}
//                     />
//                     <input
//                       type="text"
//                       value={inputValue}
//                       onChange={handleTagInputChange}
//                       onKeyDown={(e) => {
//                         handleKeyDownTagInput(e), handleTagInputSubmit(e);
//                       }}
//                       style={{
//                         ...sharedStyles,
//                         position: "relative",
//                         backgroundColor: "transparent",
//                         borderRadius: "5px",
//                         zIndex: 2,
//                         color: "white",
//                       }}
//                       placeholder="Start typing..."
//                       autoComplete="off"
//                     />
//                   </div>

//                   <div className={styles["tags"]}>
//                     {tags.map((item, index) => (
//                       <button key={index} onClick={() => removeTag(item)}>
//                         {item}{" "}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </section>
//           ) : submitted === "Submitted Review" ? (
//             <div className={styles["rated-sign"]}>
//               Your Review has been submitted
//             </div>
//           ) : (
//             <h1></h1>
//           )}
//         </div>
//       )}
//     </>
//   );
// }

// export default RatingSection;
