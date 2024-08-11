"use client";

import React, { useState, useEffect } from "react";
import { getFilmRatings } from "@/Fetches/MongoDBGets";
import styles from "./TopSection.module.css";

function MovieStuffRatings({ mediaId }) {
  const [filmRatings, setFilmRatings] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const ratings = await getFilmRatings(mediaId);
        setFilmRatings(ratings);
      } catch (error) {
        console.error("Error fetching film ratings:", error);
      }
    }

    fetchData();
  }, [mediaId]);

  return (
    <p className={styles["score-value"]}>
      {filmRatings ? `${filmRatings.Rating}%` : `N/A`}
    </p>
  );
}
export default MovieStuffRatings;
