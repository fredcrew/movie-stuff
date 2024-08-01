import React from "react";
import MovieCard from "../MovieCard/MovieCard";
import {
  fetchBackgroundImage,
  getTrendingMovies,
  getTrendingShows,
  getNowPlaying,
  getUpcoming,
} from "../../Fetches/TMDBFetches";
import { fetchMovieNews } from "../../Fetches/NewsFetch";
import Image from "next/image";
import BackdropDetails from "./BackdropDetails";
import TopOfWeek from "./TopOfWeek";
import "./Home.css";
import MoviesForAllMain from "./MoviesForAll/moviesForAll";

async function HomeTop() {
  const functionData = await fetchBackgroundImage();
  const movieImagePath = functionData?.movieImagePath;
  const trendingMovies = await getTrendingMovies();
  const trendingShows = await getTrendingShows();
  const nowPlaying = await getNowPlaying();
  const upcoming = await getUpcoming();
  const news = await fetchMovieNews();

  return (
    <>
      <div className="image-container">
        <Image
          // src={movieImagePath}
          src="https://image.tmdb.org/t/p/original/p6AbOJvMQhBmffd0PIv0u8ghWeY.jpg?api_key=bacf2fc34ab8b71db7949942e4b1d87f"
          alt="Movie Stuff Film of the week"
          id="background-image"
          width={functionData.data.width}
          height={functionData.data.height}
        />
      </div>

      <BackdropDetails details={functionData} />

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

      <header id="trending-header">Recent News</header>
      <div className="news-list">
        {news.map((article, index) => (
          <div key={index} className="news-item">
            <Image
              src={article.urlToImage}
              alt="Article"
              width={200}
              height={200}
            />
            <div className="news-item-content">
              <h3>{article.title.slice(0, 100)}</h3>
              <p>{article.description}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default HomeTop;
