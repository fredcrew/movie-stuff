import ColorThief from "colorthief";

async function HandleClick(poster_path) {
  const img = document.createElement("img");
  img.crossOrigin = "Anonymous";
  img.src = `https://image.tmdb.org/t/p/w500${poster_path}?api_key=bacf2fc34ab8b71db7949942e4b1d87f`;
  try {
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
    });
    const colorThief = new ColorThief();
    const dominantColor = colorThief.getColor(img);
    const darkenedColor = dominantColor.map((component) =>
      Math.round(component / 4)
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

export default HandleClick;

// async function HandleClick(poster_path) {
//   const img = document.createElement("img");
//   img.crossOrigin = "Anonymous";
//   img.src = `https://image.tmdb.org/t/p/w500${poster_path}?api_key=bacf2fc34ab8b71db7949942e4b1d87f`;

//   try {
//     await new Promise((resolve, reject) => {
//       img.onload = resolve;
//       img.onerror = reject;
//     });

//     const colorThief = new ColorThief();
//     const dominantColor = colorThief.getColor(img);

//     const generateNearbyColor = (color, factor) => {
//       return color.map((component) =>
//         Math.max(0, Math.min(255, component + factor))
//       );
//     };

//     const color1 = generateNearbyColor(dominantColor, 55);
//     const color2 = generateNearbyColor(dominantColor, -55);

//     const darkenColor = (color) => {
//       const darkeningFactor = 0.25;
//       return color.map((component) =>
//         Math.max(Math.round(component * darkeningFactor), 0)
//       );
//     };

//     const darkenedDominant = darkenColor(dominantColor);
//     const darkenedColor1 = darkenColor(color1);
//     const darkenedColor2 = darkenColor(color2);

//     // Create the gradient string
//     const gradient = [
//       `rgb(${darkenedDominant.join(",")})`,
//       `rgb(${darkenedColor1.join(",")})`,
//       `rgb(${darkenedColor2.join(",")})`,
//     ].join(", ");

//     // Apply the gradient and trigger the transition
//     const homePage = document.querySelector(".homePage");

//     // Update the CSS variable for the gradient
//     document.documentElement.style.setProperty(
//       "--gradient-background",
//       `linear-gradient(to right, ${gradient})`
//     );

//     // Add the class to trigger the transition
//     homePage.classList.add("gradient-active");

//     // Optional: Remove the class after some time if needed
//     // setTimeout(() => homePage.classList.remove("gradient-active"), 1000);
//   } catch (error) {
//     console.error("Error extracting colors:", error);
//   }
// }

// export default HandleClick;
