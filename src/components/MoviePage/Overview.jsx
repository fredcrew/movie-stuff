"use client";
import React, { useState } from "react";
import styles from "./TopSection.module.css";

function Overview({ overview, tagLine }) {
  const [isExpanded, setIsExpanded] = useState(true);

  const toggleOverview = () => {
    // setIsExpanded(!isExpanded);
  };

  return (
    <>
      <div
        className={`${styles["tag-overview"]} ${
          isExpanded ? styles.expanded : ""
        }`}
      >
        <h1>{tagLine}</h1>
        <p onClick={toggleOverview}>{overview}</p>
        <div
          className={styles["fade-overlay"]}
          style={{ display: isExpanded ? "none" : "block" }}
        ></div>
      </div>
    </>
  );
}

export default Overview;
