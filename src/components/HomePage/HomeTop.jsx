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

async function HomeTop() {
  const trendingMovies = await getTrendingMovies();
  const trendingShows = await getTrendingShows();
  const nowPlaying = await getNowPlaying();
  const upcoming = await getUpcoming();
  const news = await fetchMovieNews("films");

  return (
    <div className="home-page">
      <BackgroundImage />
      <TopOfWeek />

      <header id="trending-header">Trending Movies This Week</header>
      <div className="trending-movies-section" id="trending-movies-section">
        {trendingMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            title={movie.title}
            posterPath={movie.poster_path}
            id={movie.id}
            overview={movie.overview}
            voteAverage={movie.vote_average}
            voteCount={movie.vote_count}
            imgURL={"https://image.tmdb.org/t/p/w500"}
            mediaType="movie"
          />
        ))}
      </div>

      <header id="trending-header">Trending Shows This Week</header>

      <div className="trending-shows-section" id="trending-shows-section">
        {trendingShows.map((show) => (
          <MovieCard
            key={show.id}
            title={show.name}
            posterPath={show.poster_path}
            id={show.id}
            overview={show.overview}
            voteAverage={show.vote_average}
            voteCount={show.vote_count}
            imgURL={"https://image.tmdb.org/t/p/w500"}
            mediaType="tv"
          />
        ))}
      </div>

      <header id="trending-header">Now In Theatres</header>

      <div className="trending-shows-section" id="trending-shows-section">
        {nowPlaying.map((nowPlaying) => (
          <MovieCard
            key={nowPlaying.id}
            title={nowPlaying.original_title}
            posterPath={nowPlaying.poster_path}
            id={nowPlaying.id}
            overview={nowPlaying.overview}
            voteAverage={nowPlaying.vote_average}
            voteCount={nowPlaying.vote_count}
            imgURL={"https://image.tmdb.org/t/p/w500"}
            mediaType="movie"
          />
        ))}
      </div>

      <MoviesForAllMain />

      <header id="trending-header">New and Upcoming</header>
      <div className="trending-shows-section" id="trending-shows-section">
        {upcoming.map((upcoming) => (
          <MovieCard
            key={upcoming.id}
            title={upcoming.original_title}
            posterPath={upcoming.poster_path}
            id={upcoming.id}
            overview={upcoming.overview}
            voteAverage={upcoming.vote_average}
            voteCount={upcoming.vote_count}
            imgURL={"https://image.tmdb.org/t/p/w500"}
            mediaType="movie"
          />
        ))}
      </div>

      <GenreMovies />

      <header id="trending-header">Recent News</header>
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
  );
}

export default HomeTop;
