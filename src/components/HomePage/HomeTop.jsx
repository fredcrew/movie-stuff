import React from "react";
import MovieCard from "../MovieCard/MovieCard";
import {
  getTrendingMovies,
  getTrendingShows,
  getNowPlaying,
  getUpcoming,
} from "../../Fetches/TMDBFetches";
import { fetchMovieNews } from "../../Fetches/NewsFetch";
import TopOfWeek from "./TopOfWeek";
import "./Home.css";
import MoviesForAllMain from "./MoviesForAll/moviesForAll";
import BackgroundImage from "./BackgroundImage";
import GenreMovies from "./MoviesForAll/genreFilms";
import Features from "./features";
import ChristmasFilms from "./MoviesForAll/ChristmasFilms";

async function HomeTop() {
  const trendingMovies = await getTrendingMovies();
  const trendingShows = await getTrendingShows();
  const nowPlaying = await getNowPlaying();
  const upcoming = await getUpcoming();
  const news = await fetchMovieNews("films");

  return (
    <div className="home-page">
      <BackgroundImage />

      <Features />

      <TopOfWeek />

      <div className="bottom-home">
        <ChristmasFilms />

        <header className="trending-header">Trending Movies This Week</header>
        <div className="trending-section">
          {trendingMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              title={movie.title}
              posterPath={movie.poster_path}
              id={movie.id}
              voteAverage={movie.vote_average}
              voteCount={movie.vote_count}
              mediaType="movie"
            />
          ))}
        </div>

        <header className="trending-header">Trending Shows This Week</header>
        <div className="trending-section">
          {trendingShows.map((show) => (
            <MovieCard
              key={show.id}
              title={show.name}
              posterPath={show.poster_path}
              id={show.id}
              voteAverage={show.vote_average}
              voteCount={show.vote_count}
              mediaType="tv"
            />
          ))}
        </div>

        <header className="trending-header">Now In Theatres</header>
        <div className="trending-section">
          {nowPlaying.map((nowPlaying) => (
            <MovieCard
              key={nowPlaying.id}
              title={nowPlaying.original_title}
              posterPath={nowPlaying.poster_path}
              id={nowPlaying.id}
              voteAverage={nowPlaying.vote_average}
              voteCount={nowPlaying.vote_count}
              mediaType="movie"
            />
          ))}
        </div>

        <MoviesForAllMain />

        <header className="trending-header">New and Upcoming</header>
        <div className="trending-section">
          {upcoming.map((upcoming) => (
            <MovieCard
              key={upcoming.id}
              title={upcoming.original_title}
              posterPath={upcoming.poster_path}
              id={upcoming.id}
              voteAverage={upcoming.vote_average}
              voteCount={upcoming.vote_count}
              mediaType="movie"
            />
          ))}
        </div>

        <GenreMovies />

        {/* <header className="trending-header">Recent News</header> */}
        <div className="news-list">
          {news.map((article, index) => (
            <a
              key={index}
              className="news-item"
              href={article.url}
              target="_blank"
            >
              <img src={article.urlToImage} alt="Article" />
              <div className="news-item-content">
                <h3>{article.title.slice(0, 100)}</h3>
                <p>{article.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomeTop;
