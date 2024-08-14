"use client";

import React from "react";
import Link from "next/link";
import styles from "./MiddleSection.module.css";

export function ShowMoreImages({ mediaId, mediaType }) {
  return (
    <Link
      className={styles["show-more-button"]}
      href={{
        pathname: "/MorePage",
        query: { mediaId, mediaType, type: "Images" },
      }}
    >
      Show all
    </Link>
  );
}

export function ShowMoreVideos({ mediaId, mediaType }) {
  return (
    <Link
      className={styles["show-more-button"]}
      href={{
        pathname: "/MorePage",
        query: { mediaId, mediaType, type: "videos" },
      }}
    >
      Show all
    </Link>
  );
}
