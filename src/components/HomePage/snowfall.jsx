"use client";
import { useEffect } from "react";
import "./snowfall.css";

function SnowfallEffect() {
  useEffect(() => {
    const createSnowflake = () => {
      const snowflake = document.createElement("div");
      snowflake.classList.add("snowflake");
      snowflake.textContent = "❄";
      document.body.appendChild(snowflake);

      const size = Math.random() * 20 + 10 + "px";
      const position = Math.random() * window.innerWidth + "px";
      const duration = Math.random() * 20 + 25 + "s";
      const startTop = Math.random() * (window.innerHeight * 3.0) - 100 + "px";

      snowflake.style.top = startTop;
      snowflake.style.left = position;
      snowflake.style.fontSize = size;
      snowflake.style.animationDuration = duration;

      setTimeout(() => {
        snowflake.remove();
      }, parseFloat(duration) * 1000);
    };

    const interval = setInterval(createSnowflake, 75);
    return () => {
      clearInterval(interval);
      document.querySelectorAll(".snowflake").forEach((snowflake) => {
        snowflake.remove();
      });
    };
  }, []);

  return null;
}

export default SnowfallEffect;
