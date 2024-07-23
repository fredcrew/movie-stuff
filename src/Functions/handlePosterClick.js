"use client";
import ColorThief from "colorthief";

export async function HandlePosterClick(poster) {
  const img = new Image();
  img.crossOrigin = "Anonymous";
  img.src = `https://image.tmdb.org/t/p/w500${poster}?api_key=bacf2fc34ab8b71db7949942e4b1d87f`;

  try {
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
    });

    const colorThief = new ColorThief();
    const dominantColor = colorThief.getColor(img);

    const darkenedColor = dominantColor.map((component) =>
      Math.round(component / 3.2)
    );
    const darkenedColorString = `rgb(${darkenedColor.join(",")})`;

    document.documentElement.style.setProperty(
      "--dominant-color",
      darkenedColorString
    );
  } catch (error) {
    console.error("Error extracting colors:", error);
  }
}
