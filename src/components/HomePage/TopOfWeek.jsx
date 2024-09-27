// "use client";

// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import HandleClick from "@/Functions/HandleClick";

// // API constants
// const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
// const img_url = "https://image.tmdb.org/t/p/w300";

// function TopOfWeek() {
//   const [topFilm, setTopFilm] = useState(null);
//   const [personalFilm, setPersonalFilm] = useState(null);
//   const [user, setUser] = useState(null);

//   // Fetch user data on component mount
//   useEffect(() => {
//     const fetchUserData = async () => {
//       try {
//         const response = await fetch("/api/getUserData");
//         if (!response.ok) {
//           setUser(null);
//         }

//         const data = await response.json();
//         setUser(data);
//       } catch (error) {
//         setUser(null);
//       }
//     };

//     fetchUserData();
//   }, []);

//   // Fetch personal film based on user data
//   useEffect(() => {
//     const getPersonalFilm = async () => {
//       if (user && user.personalFilm !== 0) {
//         try {
//           const response = await fetch(
//             `https://api.themoviedb.org/3/movie/${user.personalFilm}?api_key=${apiKey}`
//           );
//           if (response.ok) {
//             const data = await response.json();
//             setPersonalFilm(data);
//           }
//         } catch (error) {
//           setPersonalFilm(null);
//           console.error("Failed to fetch personal film:", error);
//         }
//       }
//     };

//     getPersonalFilm();
//   }, [user]);

//   // Fetch top film of the week
//   useEffect(() => {
//     const getTopFilm = async () => {
//       try {
//         const response = await fetch("/api/getMovieStuffFilm");
//         if (response.ok) {
//           const data = await response.json();
//           setTopFilm(data.data);
//         }
//       } catch (error) {
//         console.error("Failed to fetch top film:", error);
//       }
//     };

//     getTopFilm();
//   }, []);

//   return (
//     <section id="top-week-section">
//       {/* Top Film of the Week */}
//       {topFilm && (
//         <Link
//           className="ms-top-film-whole"
//           href={{
//             pathname: "/MoviePage",
//             query: { mediaId: topFilm.id, mediaType: "movie" },
//           }}
//           onMouseEnter={() => HandleClick(topFilm.poster_path)}
//         >
//           <img
//             src={img_url + topFilm.poster_path}
//             className="ms-top-poster"
//             alt="MovieStuff Film of the Week"
//           />
//           <div className="ms-top-film-details">
//             <h1 id="ms-top-title">Movie Stuff Film Of the Week</h1>
//             <h1 className="ms-top-film-title">{topFilm.title}</h1>
//           </div>
//         </Link>
//       )}

//       {/* Personal Film of the Week */}
//       {personalFilm && (
//         <Link
//           className="ms-top-film-whole"
//           href={{
//             pathname: "/MoviePage",
//             query: { mediaId: personalFilm.id, mediaType: "movie" },
//           }}
//           onMouseEnter={() => HandleClick(personalFilm.poster_path)}
//         >
//           <img
//             src={img_url + personalFilm.poster_path}
//             className="ms-top-poster"
//             alt="Your Personal Film of the Week"
//           />
//           <div className="ms-top-film-details">
//             <h1 id="ms-top-title">Your Personal Film of the Week</h1>
//             <h1 className="ms-top-film-title">{personalFilm.title}</h1>
//           </div>
//         </Link>
//       )}
//     </section>
//   );
// }

// export default TopOfWeek;

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import HandleClick from "@/Functions/HandleClick";

// API constants
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const img_url = "https://image.tmdb.org/t/p/w300";

function TopOfWeek() {
  const [topFilm, setTopFilm] = useState(null);
  const [personalFilm, setPersonalFilm] = useState(null);
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [loadingPersonalFilm, setLoadingPersonalFilm] = useState(true);

  // Fetch user data on component mount
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch("/api/getUserData");
        if (!response.ok) {
          setUser(null);
          return; // Exit early if response is not ok
        }

        const data = await response.json();
        setUser(data);
      } catch (error) {
        setUser(null);
        console.error("Error fetching user data:", error);
      } finally {
        setLoadingUser(false); // Ensure loading state is updated
      }
    };

    fetchUserData();
  }, []);

  // Fetch personal film based on user data
  useEffect(() => {
    const getPersonalFilm = async () => {
      if (user && user.personalFilm) {
        // Ensure user and personalFilm are valid
        try {
          const response = await fetch(
            `https://api.themoviedb.org/3/movie/${user.personalFilm}?api_key=${apiKey}`
          );
          if (response.ok) {
            const data = await response.json();
            setPersonalFilm(data);
          } else {
            console.warn("Failed to fetch personal film:", response.status);
          }
        } catch (error) {
          setPersonalFilm(null);
          console.error("Failed to fetch personal film:", error);
        } finally {
          setLoadingPersonalFilm(false); // Ensure loading state is updated
        }
      } else {
        setLoadingPersonalFilm(false); // No personal film to load
      }
    };

    getPersonalFilm();
  }, [user]);

  // Fetch top film of the week
  useEffect(() => {
    const getTopFilm = async () => {
      try {
        const response = await fetch("/api/getMovieStuffFilm");
        if (response.ok) {
          const data = await response.json();
          setTopFilm(data.data);
        } else {
          console.warn("Failed to fetch top film:", response.status);
        }
      } catch (error) {
        console.error("Failed to fetch top film:", error);
      }
    };

    getTopFilm();
  }, []);

  return (
    <section id="top-week-section">
      {/* Loading User Data */}
      {loadingUser && <p></p>}

      {/* Top Film of the Week */}
      {topFilm && (
        <Link
          className="ms-top-film-whole"
          href={{
            pathname: "/MoviePage",
            query: { mediaId: topFilm.id, mediaType: "movie" },
          }}
          onMouseEnter={() => HandleClick(topFilm.poster_path)}
        >
          <img
            src={img_url + topFilm.poster_path}
            className="ms-top-poster"
            alt="MovieStuff Film of the Week"
          />
          <div className="ms-top-film-details">
            <h1 id="ms-top-title">Movie Stuff Film Of the Week</h1>
            <h1 className="ms-top-film-title">{topFilm.title}</h1>
          </div>
        </Link>
      )}

      {/* Personal Film of the Week */}
      {loadingPersonalFilm ? (
        <p>Loading your personal film...</p>
      ) : personalFilm ? (
        <Link
          className="ms-top-film-whole"
          href={{
            pathname: "/MoviePage",
            query: { mediaId: personalFilm.id, mediaType: "movie" },
          }}
          onMouseEnter={() => HandleClick(personalFilm.poster_path)}
        >
          <img
            src={img_url + personalFilm.poster_path}
            className="ms-top-poster"
            alt="Your Personal Film of the Week"
          />
          <div className="ms-top-film-details">
            <h1 id="ms-top-title">Your Personal Film of the Week</h1>
            <h1 className="ms-top-film-title">{personalFilm.title}</h1>
          </div>
        </Link>
      ) : (
        <p></p>
      )}
    </section>
  );
}

export default TopOfWeek;
