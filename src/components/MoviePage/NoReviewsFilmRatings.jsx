"use client";

import React, { useState, useEffect } from "react";
import { getFilmRatings } from "@/Fetches/MongoDBGets";

function NoReviewsFilmRatings({ mediaId }) {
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

  return <p>{filmRatings ? filmRatings.NumberReviews : "0"}</p>;
}
export default NoReviewsFilmRatings;
