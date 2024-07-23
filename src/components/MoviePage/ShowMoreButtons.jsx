"use client";

import React from "react";
import Link from "next/link";
import styles from "./BottomSection.module.css";

function ShowMoreImages({ mediaId, mediaType }) {
  return (
    <Link
      className={styles["show-more-button"]}
      href={{
        pathname: "/MoviePage/More",
        query: { mediaId, mediaType, Type: "Images" },
      }}
    >
      Show all
    </Link>
  );
}

export default ShowMoreImages;

export function ShowMoreVideos({ mediaId, mediaType }) {
  return (
    <Link
      className={styles["show-more-button"]}
      href={{
        pathname: "/MoviePage/More",
        query: { mediaId, mediaType, Type: "videos" },
      }}
    >
      Show all
    </Link>
  );
}
