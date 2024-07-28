"use client";

import React, { useState, useEffect } from "react";
import { getFilmRatings } from "@/Fetches/MongoDBGets";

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
    <div>
      <h1>Movie Stuff Rating</h1>
      {filmRatings ? <h2>{filmRatings.Rating}%</h2> : <h2>N/A</h2>}
    </div>
  );
}
export default MovieStuffRatings;
