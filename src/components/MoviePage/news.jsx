import React from "react";
import styles from "./MiddleSection.module.css";
import { fetchMovieNews } from "@/Fetches/NewsFetch";

async function News({ title }) {
  const news = await fetchMovieNews(title);

  return (
    <>
      <section className={styles["recent-news-section"]}>
        <button className={styles["heading"]}>Related News</button>
        <div className={styles["recent-news-parent"]}>
          {news &&
            news.map((single, index) => (
              <a
                className={styles["recent-news"]}
                key={index}
                href={single.url}
                target="_blank"
              >
                <img
                  src={single.urlToImage}
                  height={120}
                  width={170}
                  alt="Recent News"
                />
                <p>{single.description}</p>
              </a>
            ))}
        </div>
      </section>
    </>
  );
}

export default News;
