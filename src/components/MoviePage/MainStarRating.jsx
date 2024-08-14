// "use client";

// import React, { useState, useEffect } from "react";
// import { FaRegStarHalfStroke, FaRegStar } from "react-icons/fa6";
// import { FaStar } from "react-icons/fa";

// function MainRating({ sectionScore, defaultRating }) {
//   const [hover, setHover] = useState(0);
//   const [subRating, setSubRating] = useState(defaultRating ?? 0);

//   useEffect(() => {
//     setHover(subRating);
//   }, [subRating]);

//   const handleMouseMove = (i, e) => {
//     const rect = e.target.getBoundingClientRect();
//     const x = e.clientX - rect.left;

//     if (x > 25) {
//       setHover(i);
//     } else {
//       setHover(i - 0.5);
//     }
//   };

//   const handleMouseLeave = () => {
//     console.log(subRating);
//     setHover(subRating);
//   };

//   const handleClick = (starNumber, e) => {
//     e.stopPropagation();
//     console.log(starNumber);

//     const rect = e.target.getBoundingClientRect();
//     const x = e.clientX - rect.left;

//     if (x > 25) {
//       setHover(starNumber);
//       sectionScore(starNumber);
//       setSubRating(starNumber);
//     } else {
//       setHover(starNumber - 0.5);
//       sectionScore(starNumber - 0.5);
//       setSubRating(starNumber - 0.5);
//     }
//   };

//   return (
//     <>
//       <div style={{ display: "flex", marginBottom: "40px" }}>
//         {[1, 2, 3, 4, 5].map((starNumber) => {
//           return (
//             <div
//               key={starNumber}
//               onMouseMove={(e) => handleMouseMove(starNumber, e)}
//               onMouseLeave={handleMouseLeave}
//               onClick={(e) => handleClick(starNumber, e)}
//             >
//               {starNumber - 0.5 === hover ? (
//                 <FaRegStarHalfStroke size={60} style={{ color: "darkcyan" }} />
//               ) : starNumber <= hover ? (
//                 <FaStar size={60} style={{ color: "darkcyan" }} />
//               ) : (
//                 <FaRegStar size={60} style={{ color: "darkcyan" }} />
//               )}
//             </div>
//           );
//         })}
//       </div>
//     </>
//   );
// }

// export default MainRating;

"use client";

import React, { useState, useEffect } from "react";
import { FaRegStarHalfStroke, FaRegStar } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";

function MainRating({ sectionScore, defaultRating }) {
  const [hover, setHover] = useState(0);
  const [subRating, setSubRating] = useState(defaultRating ?? 0);

  useEffect(() => {
    setHover(subRating);
  }, [subRating]);

  const handleMouseMove = (i, e) => {
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const starWidth = rect.width;

    if (x > starWidth / 2) {
      setHover(i);
    } else {
      setHover(i - 0.5);
    }
  };

  const handleMouseLeave = () => {
    setHover(subRating);
  };

  const handleClick = (starNumber, e) => {
    e.stopPropagation();
    console.log(starNumber);

    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const starWidth = rect.width;

    if (x > starWidth / 2) {
      setSubRating(starNumber);
      sectionScore(starNumber);
    } else {
      setSubRating(starNumber - 0.5);
      sectionScore(starNumber - 0.5);
    }
  };

  return (
    <>
      <div style={{ display: "flex", marginBottom: "40px" }}>
        {[1, 2, 3, 4, 5].map((starNumber) => {
          return (
            <div
              key={starNumber}
              onMouseMove={(e) => handleMouseMove(starNumber, e)}
              onMouseLeave={handleMouseLeave}
              onClick={(e) => handleClick(starNumber, e)}
              style={{ position: "relative" }}
            >
              {starNumber - 0.5 === hover ? (
                <FaRegStarHalfStroke size={60} style={{ color: "darkcyan" }} />
              ) : starNumber <= hover ? (
                <FaStar size={60} style={{ color: "darkcyan" }} />
              ) : (
                <FaRegStar size={60} style={{ color: "darkcyan" }} />
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

export default MainRating;
