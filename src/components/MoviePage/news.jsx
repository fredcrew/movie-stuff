"use client";
import React, { useEffect, useState } from "react";
import styles from "./MiddleSection.module.css";
// import { fetchMovieNews } from "@/Fetches/NewsFetch";

function News({ title }) {
  const [news, setNews] = useState([]);

  useEffect(() => {
    async function fetchMovieNews() {
      const url = new URL("https://newsapi.org/v2/everything");
      url.searchParams.append("q", title);
      url.searchParams.append("language", "en");
      url.searchParams.append("apiKey", "da69f5c7a372465195f0242004a870a4");
      url.searchParams.append("pageSize", 6);

      try {
        const response = await fetch(url.toString());

        if (!response.ok) {
          throw new Error("Failed to fetch news");
        }

        const data = await response.json();
        console.log(data);
        setNews(data.articles);
      } catch (error) {
        console.error("Error fetching news:", error);
        return [];
      }
    }
    fetchMovieNews();
  }, [title]);

  return (
    <>
      <section className={styles["recent-news-section"]}>
        <h1>Related News</h1>
        <div className={styles["recent-news-parent"]}>
          {news &&
            news.map((single, index) => (
              <div className={styles["recent-news"]} key={index}>
                <img
                  src={single.urlToImage}
                  height={120}
                  width={170}
                  alt="Recent News"
                />
                <p>{single.description}</p>
              </div>
            ))}
        </div>
      </section>
    </>
  );
}

export default News;
