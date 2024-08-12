"use client";

import React, { useState, useEffect } from "react";
import styles from "./TopSection.module.css";
import { getFilmBackdrop } from "./Fetches";

function Banner({ mediaId, mediaType }) {
  const [banner, setBanner] = useState("");
  useEffect(() => {
    const getBanner = async () => {
      const filmBanner = await getFilmBackdrop(mediaId, mediaType);
      console.log(filmBanner);
      setBanner(filmBanner);
    };
    getBanner();
  });
  return (
    <>
      <img src={banner} alt="film Banner" className={styles.banner} />
    </>
  );
}

export default Banner;
