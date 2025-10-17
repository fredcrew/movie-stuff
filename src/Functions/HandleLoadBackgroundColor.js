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
        const dominantColor = colorThief.getColor(img);

        const generateNearbyColor = (color, factor) => {
          return color.map((component) =>
            Math.max(0, Math.min(255, component + factor))
          );
        };

        const color1 = generateNearbyColor(dominantColor, 55);
        const color2 = generateNearbyColor(dominantColor, -55);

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
