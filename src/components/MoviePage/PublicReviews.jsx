// "use client";

// import React, { useState, useEffect } from "react";
// import styles from "./publicReviews.module.css";
// import { BiSolidLike, BiSolidDislike } from "react-icons/bi";
// import { FcLike } from "react-icons/fc";
// import { MdQuestionMark } from "react-icons/md";
// import ProfilePicture from "../UserImages/ProfilePicture";
// import Stars from "@/Functions/Stars";
// import { enableScroll, disableScroll } from "@/Functions/Scroll";

// function PublicReviews({ mediaId, title }) {
//   const [reviews, setReviews] = useState([]);
//   const [activeReview, setActiveReview] = useState(null);
//   const [comment, setComment] = useState("");

//   const [popupPosition, setPopupPosition] = useState({ top: 0, left: 0 });

//   const sendLikes = async (type) => {
//     try {
//       const response = await fetch("/api/sendComment", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           UserId: activeReview.UserId,
//           content: type,
//           mediaId,
//           title,
//         }),
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`);
//       }

//       return await response.json();
//     } catch (error) {
//       console.error("Error sending comment:", error);
//       throw error;
//     }
//   };

//   const sendComment = async () => {
//     if (!comment) return;

//     try {
//       const response = await fetch("/api/sendComment", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           UserId: activeReview.UserId,
//           content: comment,
//           mediaId,
//           title,
//         }),
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! Status: ${response.status}`);
//       }

//       if (response.status === 200) {
//         deactivate();
//       } else {
//         alert("Error");
//       }
//     } catch (error) {
//       console.error("Error sending comment:", error);
//     }
//   };

//   const activate = (review, e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     const viewportHeight = window.innerHeight;

//     const popupHeight = 220;
//     const margin = 10;

//     const shouldPositionAbove =
//       rect.bottom + popupHeight + margin > viewportHeight;

//     setPopupPosition({
//       top: shouldPositionAbove
//         ? rect.top - rect.height - 80
//         : rect.top + rect.height + 5,
//       left: rect.left,
//     });

//     setActiveReview(review);
//     disableScroll();
//   };

//   const deactivate = () => {
//     setActiveReview(null);
//     setComment("");
//     enableScroll();
//   };

//   useEffect(() => {
//     const getReviews = async () => {
//       try {
//         const response = await fetch(
//           `/api/getPublicReviews?mediaId=${mediaId}`
//         );
//         const data = await response.json();

//         if (response.status === 200) {
//           setReviews(data.publicShareReviews.concat(data.friendsShareReviews));
//         } else {
//           setReviews([]);
//         }
//       } catch (error) {
//         console.log(error);
//       }
//     };
//     getReviews();
//   }, [mediaId]);

//   return (
//     <>
//       <section className={styles["recent-reviews-section"]}>
//         <button className={styles["heading"]}>Reviews</button>
//         <div className={styles["recent-reviews-parent"]}>
//           {reviews.length > 0 ? (
//             reviews.map((review, i) => (
//               <div
//                 onClick={(e) => activate(review, e)}
//                 key={i}
//                 className={`${styles["recent-review"]} ${
//                   activeReview === review ? styles["active"] : ""
//                 }`}
//               >
//                 <div className={styles["top-section"]}>
//                   <div className={styles["profile-picture"]}>
//                     <ProfilePicture fontSize={20} user={review.review} />
//                   </div>
//                   <h1>{review.review.userName}</h1>
//                   <div className={styles["rating"]}>
//                     <Stars score={review.review.Rating} size={0.8} />
//                   </div>
//                 </div>
//                 <p>{review.review.Review}</p>
//               </div>
//             ))
//           ) : (
//             <div style={{ color: "white" }}>No Reviews</div>
//           )}
//         </div>
//       </section>
//       {activeReview && (
//         <div className={styles["overlay"]} onClick={deactivate}>
//           {activeReview && (
//             <div
//               style={{
//                 top: popupPosition.top,
//                 left: popupPosition.left,
//                 position: "absolute",
//                 width: "360px",
//               }}
//             >
//               <div className={styles["like-section"]}>
//                 <BiSolidLike
//                   className={styles["item"]}
//                   onClick={() => sendLikes("BiSolidLike")}
//                 />
//                 <FcLike
//                   className={styles["item"]}
//                   onClick={() => sendLikes("FcLike")}
//                 />
//                 <BiSolidDislike
//                   className={styles["item"]}
//                   onClick={() => sendLikes("BiSolidDislike")}
//                 />
//                 <MdQuestionMark
//                   className={styles["item"]}
//                   onClick={() => sendLikes("MdQuestionMark")}
//                 />
//               </div>
//               <div className={styles["comment-section"]}>
//                 <h1>Add a comment</h1>
//                 <textarea
//                   value={comment}
//                   onChange={(e) => setComment(e.target.value)}
//                 ></textarea>
//                 <button onClick={sendComment}>Submit</button>
//               </div>
//             </div>
//           )}
//         </div>
//       )}
//     </>
//   );
// }

// export default PublicReviews;

"use client";

import React, { useState, useEffect } from "react";
import styles from "./publicReviews.module.css";
import { BiSolidLike, BiSolidDislike } from "react-icons/bi";
import { FcLike } from "react-icons/fc";
import { MdQuestionMark } from "react-icons/md";
import ProfilePicture from "../UserImages/ProfilePicture";
import Stars from "@/Functions/Stars";
import { enableScroll, disableScroll } from "@/Functions/Scroll";

function PublicReviews({ mediaId, title }) {
  const [reviews, setReviews] = useState([]);
  const [activeReview, setActiveReview] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  // const [comment, setComment] = useState("");

  const [popupPosition, setPopupPosition] = useState({ top: 0, left: 0 });

  const sendLikes = async (type) => {
    try {
      const response = await fetch("/api/sendComment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          UserId: activeReview.UserId,
          content: type,
          mediaId,
          title,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      setShowFeedback(true);

      setTimeout(() => {
        setShowFeedback(false);
      }, 800);

      return await response.json();
    } catch (error) {
      console.error("Error sending comment:", error);
      throw error;
    }
  };

  // const sendComment = async () => {
  //   if (!comment) return;

  //   try {
  //     const response = await fetch("/api/sendComment", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         UserId: activeReview.UserId,
  //         content: comment,
  //         mediaId,
  //         title,
  //       }),
  //     });

  //     if (!response.ok) {
  //       throw new Error(`HTTP error! Status: ${response.status}`);
  //     }

  //     if (response.status === 200) {
  //       deactivate();
  //     } else {
  //       alert("Error");
  //     }
  //   } catch (error) {
  //     console.error("Error sending comment:", error);
  //   }
  // };

  const activate = (review, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    const popupHeight = 220;
    const margin = 10;

    const shouldPositionAbove =
      rect.bottom + popupHeight + margin > viewportHeight;

    setPopupPosition({
      top: shouldPositionAbove
        ? rect.top - rect.height + 115
        : rect.top + rect.height + 5,
      left: rect.left,
    });

    setActiveReview(review);
    disableScroll();
  };

  const deactivate = () => {
    setActiveReview(null);
    // setComment("");
    enableScroll();
  };

  useEffect(() => {
    const getReviews = async () => {
      try {
        const response = await fetch(
          `/api/getPublicReviews?mediaId=${mediaId}`
        );
        const data = await response.json();

        if (response.status === 200) {
          setReviews(data.publicShareReviews.concat(data.friendsShareReviews));
        } else {
          setReviews([]);
        }
      } catch (error) {
        console.log(error);
      }
    };
    getReviews();
  }, [mediaId]);

  return (
    <>
      <section className={styles["recent-reviews-section"]}>
        <button className={styles["heading"]}>Reviews</button>
        <div className={styles["recent-reviews-parent"]}>
          {reviews.length > 0 ? (
            reviews.map((review, i) => (
              <div
                onClick={(e) => activate(review, e)}
                key={i}
                className={`${styles["recent-review"]} ${
                  activeReview === review ? styles["active"] : ""
                }`}
              >
                <div className={styles["top-section"]}>
                  <div className={styles["profile-picture"]}>
                    <ProfilePicture fontSize={20} user={review.review} />
                  </div>
                  <h1>{review.review.userName}</h1>
                  <div className={styles["rating"]}>
                    <Stars score={review.review.Rating} size={0.8} />
                  </div>
                </div>
                <p>{review.review.Review}</p>
              </div>
            ))
          ) : (
            <div style={{ color: "white" }}>No Reviews</div>
          )}
        </div>
      </section>

      {showFeedback && (
        <div
          className={styles["feedback-popup"]}
          style={{
            top: popupPosition.top,
            left: popupPosition.left + 100,
          }}
        >
          <h1 style={{ margin: 0 }}>Sent!</h1>
        </div>
      )}

      {activeReview && (
        <div className={styles["overlay"]} onClick={deactivate}>
          {activeReview && (
            <div
              className={styles["like-section"]}
              style={{
                top: popupPosition.top,
                left: popupPosition.left,
              }}
            >
              <BiSolidLike
                className={styles["item"]}
                onClick={() => sendLikes("BiSolidLike")}
                style={{ color: "yellow" }}
              />
              <FcLike
                className={styles["item"]}
                style={{ color: "red" }}
                onClick={() => sendLikes("FcLike")}
              />
              <BiSolidDislike
                className={styles["item"]}
                style={{ color: "red" }}
                onClick={() => sendLikes("BiSolidDislike")}
              />
              <MdQuestionMark
                className={styles["item"]}
                style={{ color: "lightblue" }}
                onClick={() => sendLikes("MdQuestionMark")}
              />
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default PublicReviews;
