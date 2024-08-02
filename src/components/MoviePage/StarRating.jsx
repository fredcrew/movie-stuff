// "use client";

// import React, { useState, useEffect } from "react";
// import { FaStar, FaRegStar } from "react-icons/fa";
// import styles from "./RatingSection.module.css";

// function StarRating({ sectionScore, defaultRating }) {
//   const [subRating, setSubRating] = useState(
//     defaultRating === undefined ? null : defaultRating
//   );
//   const [subHover, setSubHover] = useState(0);

//   useEffect(() => {
//     if (subRating !== null) {
//       setSubHover(subRating);
//     } else {
//       return;
//     }
//   }, [subRating, subHover]);

//   const handleMouseMove = (i) => {
//     setSubHover(i);
//   };

//   const showNoFulltar = () => {
//     if (subRating !== null) {
//       setSubHover(subRating);
//     } else {
//       setSubHover(0);
//     }
//   };

//   const handleClick = (ratingValue) => {
//     setSubRating(ratingValue);
//     sectionScore(ratingValue);
//   };

//   return (
//     <>
//       <div className={styles["stars-all"]}>
//         {[...Array(5)].map((_, i) => {
//           const ratingValue = i + 1;
//           return (
//             <label key={i}>
//               <input
//                 type="radio"
//                 name="rating"
//                 className={styles["categories-rating"]}
//                 value={ratingValue}
//               />

//               {ratingValue > subHover ? (
//                 <FaRegStar
//                   size={25}
//                   onMouseMove={() => handleMouseMove(ratingValue)}
//                   onMouseLeave={showNoFulltar}
//                   style={{ color: "green" }}
//                   onClick={() => handleClick(ratingValue)}
//                 />
//               ) : (
//                 <FaStar
//                   size={25}
//                   onMouseMove={() => handleMouseMove(ratingValue)}
//                   style={{ color: "green" }}
//                   onMouseLeave={showNoFulltar}
//                   onClick={() => handleClick(ratingValue)}
//                 />
//               )}
//             </label>
//           );
//         })}
//       </div>
//     </>
//   );
// }

// export default StarRating;

import React, { useState, useEffect } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";
import styles from "./RatingSection.module.css";

function StarRating({ sectionScore, defaultRating }) {
  const [subRating, setSubRating] = useState(defaultRating ?? null);
  const [subHover, setSubHover] = useState(0);

  useEffect(() => {
    if (subRating !== null) {
      setSubHover(subRating);
    } else {
      setSubHover(0);
    }
  }, [subRating]);

  const handleMouseMove = (i) => {
    setSubHover(i);
  };

  const showNoFullStar = () => {
    if (subRating !== null) {
      setSubHover(subRating);
    } else {
      setSubHover(0);
    }
  };

  const handleClick = (ratingValue) => {
    setSubRating(ratingValue);
    sectionScore(ratingValue);
  };

  return (
    <div className={styles["stars-all"]}>
      {[...Array(5)].map((_, i) => {
        const ratingValue = i + 1;
        return (
          <div
            key={i}
            onMouseMove={() => handleMouseMove(ratingValue)}
            onMouseLeave={showNoFullStar}
            onClick={() => handleClick(ratingValue)}
            className={styles["star"]}
          >
            {ratingValue > subHover ? (
              <FaRegStar size={25} style={{ color: "green" }} />
            ) : (
              <FaStar size={25} style={{ color: "green" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default StarRating;
