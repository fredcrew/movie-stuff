"use client";

import { useEffect } from "react";
import ColorThief from "colorthief";

function HandleClickClient({ posterPath }) {
  useEffect(() => {
    const img = document.createElement("img");
    img.crossOrigin = "Anonymous";
    img.src = `https://image.tmdb.org/t/p/w300${posterPath}?api_key=bacf2fc34ab8b71db7949942e4b1d87f`;

    const extractColor = async () => {
      try {
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
        });

        const colorThief = new ColorThief();
        const dominantColor = colorThief.getColor(img);
        const darkenedColor = dominantColor.map((component) =>
          Math.round(component / 3.5)
        );

        const darkenedColorString = `rgb(${darkenedColor.join(",")})`;
        document.documentElement.style.setProperty(
          "--dominant-color",
          darkenedColorString
        );
      } catch (error) {
        console.error("Error extracting colors:", error);
      }
    };

    extractColor();
  }, [posterPath]);

  return null;
}

export default HandleClickClient;
