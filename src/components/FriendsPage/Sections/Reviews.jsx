// "use client";
// import React, { useState, useEffect, useCallback } from "react";
// import Stars from "../../../Functions/Stars";
// import Image from "next/image";
// import Link from "next/link";
// const APIKEY = "bacf2fc34ab8b71db7949942e4b1d87f";
// const imageURL = "https://image.tmdb.org/t/p/w500";

// function Reviews({ currentFriend }) {
//   const [myFriends, setMyFriends] = useState(null);
//   const [friendReviews, setFriendReviews] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedGenre, setSelectedGenre] = useState("");
//   const [selectedRatingFilter, setSelectedRatingFilter] = useState("");

//   useEffect(() => {
//     const getMyFriends = async () => {
//       try {
//         const response = await fetch("/api/getMyFriends", {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         });

//         const data = await response.json();

//         if (response.status === 200) {
//           const acceptedFriends = data.MyFriends.filter(
//             (friend) => friend.AcceptedRequest
//           );
//           setMyFriends(acceptedFriends);
//         }
//       } catch (error) {
//         console.log(error);
//       }
//     };
//     getMyFriends();
//   }, []);

//   async function fetchMovieData(movieId, type) {
//     const url = `https://api.themoviedb.org/3/${type}/${movieId}?api_key=${APIKEY}`;
//     const response = await fetch(url);

//     if (!response.ok) {
//       console.error(`Failed to fetch movie data for ID ${movieId}`);
//       return null;
//     }

//     const data = await response.json();
//     return data;
//   }

//   const getFriendReviews = useCallback(async (activeFriend) => {
//     try {
//       const response = await fetch(
//         `/api/getFriendReviews?friend=${activeFriend}`
//       );
//       const data = await response.json();

//       if (data.friendReviews.length > 0) {
//         const friendReviews = data.friendReviews;
//         const reviewsWithDetails = await Promise.all(
//           friendReviews.map(async (review) => {
//             const movieData = await fetchMovieData(
//               review.mediaID,
//               review.MediaType
//             );
//             return {
//               movieData,
//               review,
//             };
//           })
//         );

//         setFriendReviews(reviewsWithDetails);
//       } else {
//         console.log("wrong");
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   }, []);

//   useEffect(() => {
//     if (myFriends !== null) {
//       getFriendReviews(currentFriend);
//     }
//   }, [currentFriend, getFriendReviews, myFriends]);

//   function formatDate(dateString) {
//     const date = new Date(dateString);
//     const day = date.getDate();
//     const month = date.toLocaleString("default", { month: "long" });
//     const year = date.getFullYear();

//     const ordinalSuffix = (day) => {
//       if (day > 3 && day < 21) return "th";
//       switch (day % 10) {
//         case 1:
//           return "st";
//         case 2:
//           return "nd";
//         case 3:
//           return "rd";
//         default:
//           return "th";
//       }
//     };

//     return `${day}${ordinalSuffix(day)} ${month} ${year}`;
//   }

//   const filteredAndSortedReviews = friendReviews
//     .filter((review) => {
//       const titleMatches =
//         review.movieData &&
//         (review.movieData.title || review.movieData.name)
//           .toLowerCase()
//           .includes(searchQuery.toLowerCase());

//       const genreMatches =
//         selectedGenre === "" ||
//         (review.movieData &&
//           review.movieData.genres.some(
//             (genre) => genre.name === selectedGenre
//           ));

//       return titleMatches && genreMatches;
//     })
//     .sort((a, b) => {
//       if (selectedRatingFilter === "Highest Rated") {
//         return b.review.Rating - a.review.Rating;
//       } else if (selectedRatingFilter === "Lowest Rated") {
//         return a.review.Rating - b.review.Rating;
//       }
//       return 0;
//     });

//   return (
//     <div>
//       <section className="reviewed-section-header">
//         <select
//           className="select-filter"
//           value={selectedRatingFilter}
//           onChange={(e) => setSelectedRatingFilter(e.target.value)}
//         >
//           <option value="">Filter By: Ratings</option>
//           <option value="Highest Rated">Highest Rated</option>
//           <option value="Lowest Rated">Lowest Rated</option>
//         </select>
//         <select
//           className="select-filter"
//           value={selectedGenre}
//           onChange={(e) => setSelectedGenre(e.target.value)}
//         >
//           <option value="">Filter By: Genre</option>
//           <option value="Action">Action</option>
//           <option value="Romance">Romance</option>
//           <option value="Horror">Horror</option>
//           <option value="Thriller">Thriller</option>
//           <option value="Comedy">Comedy</option>
//           <option value="Drama">Drama</option>
//         </select>
//         <input
//           className="search-bar"
//           type="text"
//           placeholder="Search..."
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//         />
//       </section>
//       <section className="friend-reviews">
//         {Array.isArray(filteredAndSortedReviews) &&
//         filteredAndSortedReviews.length > 0 ? (
//           filteredAndSortedReviews.map((review) => (
//             <div className="movie-review-main" key={review.review.Review}>
//               <div className="reviewer-info">
//                 <div
//                   style={{
//                     color:
//                       review.review.Rating > 4
//                         ? "green"
//                         : review.review.Rating <= 2
//                         ? "red"
//                         : "yellow",
//                   }}
//                 >
//                   {review.review.Rating}
//                   <span>/5</span>
//                 </div>
//               </div>
//               <Link href="#" className="movie-main">
//                 <Image
//                   src={imageURL + review.movieData.poster_path}
//                   className="movie-review-poster"
//                   alt="moviestuff"
//                   height={100}
//                   width={100}
//                 />
//                 <div className="movie-review-info">
//                   <div className="movie-review-title">
//                     {review.movieData.title}
//                   </div>
//                   <div className="movie-review-overview">
//                     &quot{review.review.Review}&quot
//                   </div>
//                 </div>
//               </Link>
//               <section className="ratings">
//                 <div>
//                   <Stars score={review.review.Directing} size={"0.9"} />
//                   <h1>Directing</h1>
//                 </div>
//                 <div>
//                   <Stars score={review.review.Acting} size={"0.9"} />
//                   <h1>Acting</h1>
//                 </div>
//                 <div>
//                   <Stars score={review.review.Story} size={"0.9"} />
//                   <h1>Story</h1>
//                 </div>
//               </section>

//               <div className="review-date">
//                 {formatDate(review.review.updatedAt)}
//               </div>
//             </div>
//           ))
//         ) : (
//           <h1>No reviews found</h1>
//         )}
//       </section>
//     </div>
//   );
// }

// export default Reviews;
