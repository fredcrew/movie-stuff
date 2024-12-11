// "use client";

// import { useEffect } from "react";
// import ColorThief from "colorthief";

// function HandleClickClient({ posterPath }) {
//   useEffect(() => {
//     const img = document.createElement("img");
//     img.crossOrigin = "Anonymous";
//     img.src = `https://image.tmdb.org/t/p/w300${posterPath}?api_key=bacf2fc34ab8b71db7949942e4b1d87f`;

//     const extractColor = async () => {
//       try {
//         await new Promise((resolve, reject) => {
//           img.onload = resolve;
//           img.onerror = reject;
//         });

//         const colorThief = new ColorThief();
//         const dominantColor = colorThief.getColor(img);
//         const darkenedColor = dominantColor.map((component) =>
//           Math.round(component / 3.5)
//         );

//         const darkenedColorString = `rgb(${darkenedColor.join(",")})`;

//         document.documentElement.style.setProperty(
//           "--dominant-color",
//           darkenedColorString
//         );
//       } catch (error) {
//         console.error("Error extracting colors:", error);
//       }
//     };

//     extractColor();
//   }, [posterPath]);

//   return null;
// }

// export default HandleClickClient;

// "use client";

// import { useEffect } from "react";
// import ColorThief from "colorthief";

// function HandleClickClient({ posterPath }) {
//   useEffect(() => {
//     const img = document.createElement("img");
//     img.crossOrigin = "Anonymous";
//     img.src = `https://image.tmdb.org/t/p/w300${posterPath}?api_key=bacf2fc34ab8b71db7949942e4b1d87f`;

//     const extractColors = async () => {
//       try {
//         await new Promise((resolve, reject) => {
//           img.onload = resolve;
//           img.onerror = reject;
//         });

//         const colorThief = new ColorThief();
//         const palette = colorThief.getPalette(img, 3);

//         const darkenedGradient = palette
//           .map((color, index) => {
//             const darkeningFactor = 0.25;
//             const darkenedColor = color.map((component) =>
//               Math.max(Math.round(component * darkeningFactor), 0)
//             );
//             return `rgb(${darkenedColor.join(",")})`;
//           })
//           .join(", ");

//         document.documentElement.style.setProperty(
//           "--gradient-background",
//           `linear-gradient(to right, ${darkenedGradient})`
//         );
//       } catch (error) {
//         console.error("Error extracting colors:", error);
//       }
//     };

//     extractColors();
//   }, [posterPath]);

//   return null;
// }

// export default HandleClickClient;

"use client";

import { useEffect } from "react";
import ColorThief from "colorthief";

function HandleClickClient({ posterPath }) {
  useEffect(() => {
    const img = document.createElement("img");
    img.crossOrigin = "Anonymous";
    img.src = `https://image.tmdb.org/t/p/w300${posterPath}?api_key=bacf2fc34ab8b71db7949942e4b1d87f`;

    const extractColors = async () => {
      try {
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
        });

        const colorThief = new ColorThief();
        const dominantColor = colorThief.getColor(img); // Get the main dominant color

        // Calculate nearby colors by slightly adjusting the RGB values
        const generateNearbyColor = (color, factor) => {
          return color.map((component) =>
            Math.max(0, Math.min(255, component + factor))
          );
        };

        const color1 = generateNearbyColor(dominantColor, 55); // Lighten the dominant color slightly
        const color2 = generateNearbyColor(dominantColor, -55); // Darken the dominant color slightly

        // Darken the colors to make them more suitable for a gradient
        const darkenColor = (color) => {
          const darkeningFactor = 0.25;
          return color.map((component) =>
            Math.max(Math.round(component * darkeningFactor), 0)
          );
        };

        const darkenedDominant = darkenColor(dominantColor);
        const darkenedColor1 = darkenColor(color1);
        const darkenedColor2 = darkenColor(color2);

        // Create the gradient using these three colors
        const gradient = [
          `rgb(${darkenedDominant.join(",")})`,
          `rgb(${darkenedColor1.join(",")})`,
          `rgb(${darkenedColor2.join(",")})`,
        ].join(", ");

        console.log(gradient);

        // Set the gradient as the background
        document.documentElement.style.setProperty(
          "--gradient-background",
          `linear-gradient(to right, ${gradient})`
        );
      } catch (error) {
        console.error("Error extracting colors:", error);
      }
    };

    extractColors();
  }, [posterPath]);

  return null;
}

export default HandleClickClient;
