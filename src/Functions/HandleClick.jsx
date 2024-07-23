// import React from "react";
// import ColorThief from "colorthief";

// async function HandleClick(id, poster_path, filmOrShow) {
//   const img = new Image();
//   img.crossOrigin = "Anonymous";
//   img.src = `https://image.tmdb.org/t/p/w500${poster_path}?api_key=bacf2fc34ab8b71db7949942e4b1d87f`;

//   try {
//     await new Promise((resolve, reject) => {
//       img.onload = resolve;
//       img.onerror = reject;
//     });

//     const colorThief = new ColorThief();
//     const dominantColor = colorThief.getColor(img);

//     const darkenedColor = dominantColor.map((component) =>
//       Math.round(component / 3.2)
//     );
//     const darkenedColorString = `rgb(${darkenedColor.join(",")})`;

//     sessionStorage.setItem("chosenFilm", JSON.stringify(id));
//     sessionStorage.setItem("backgroundColor", darkenedColorString);
//     sessionStorage.setItem("filmOrShow", JSON.stringify(filmOrShow));
//   } catch (error) {
//     console.error("Error extracting colors:", error);
//   }
// }

// export default HandleClick;

"use client";

import React from "react";
import ColorThief from "colorthief";

async function HandleClick(id, poster_path, filmOrShow) {
  const img = new Image();
  img.crossOrigin = "Anonymous";
  img.src = `https://image.tmdb.org/t/p/w500${poster_path}?api_key=bacf2fc34ab8b71db7949942e4b1d87f`;

  try {
    await new Promise((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("Image loading error"));
    });

    const colorThief = new ColorThief();
    const dominantColor = colorThief.getColor(img);

    const darkenedColor = dominantColor.map((component) =>
      Math.round(component / 3.2)
    );
    const darkenedColorString = `rgb(${darkenedColor.join(",")})`;

    sessionStorage.setItem("chosenFilm", JSON.stringify(id));
    sessionStorage.setItem("backgroundColor", darkenedColorString);
    sessionStorage.setItem("filmOrShow", JSON.stringify(filmOrShow));
  } catch (error) {
    console.error("Error extracting colors:", error);
  }
}

export default HandleClick;
