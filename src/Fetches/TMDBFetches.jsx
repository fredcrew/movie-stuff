// const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
// const baseURL = "https://api.themoviedb.org/3";

// const img_url = "https://image.tmdb.org/t/p/original";
// const trendingMoviesLink = `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}`;

// export async function fetchBackgroundImage() {
//   try {
//     const response = await fetch(trendingMoviesLink);
//     const moviesResponse = await response.json();
//     const randomNumberMovies = Math.floor(
//       Math.random() * moviesResponse.results.length
//     );
//     const movieId = moviesResponse.results[randomNumberMovies].id;
//     const apiUrl = `https://api.themoviedb.org/3/movie/${movieId}/images?api_key=${apiKey}`;
//     const imagesResponse = await (await fetch(apiUrl)).json();
//     const filteredImages = imagesResponse.backdrops.filter(
//       (movie) => movie.width > 2000
//     );

//     const randomNumberImages = Math.floor(
//       Math.random() * filteredImages.length
//     );

//     const movieImagePath = `${img_url}${filteredImages[randomNumberImages].file_path}`;

//     const apiLink = `https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}`;
//     const response2 = await fetch(apiLink);
//     const movieData = await response2.json();

//     if (!movieData) {
//       throw new Error("Movie data not found");
//     }

//     const posterPath = `${img_url}${movieData.poster_path}`;
//     const rating = Math.round(movieData.vote_average * 10);

//     const data = {
//       title: movieData.title,
//       overview: movieData.overview,
//       rating: rating,
//       posterPath: posterPath,
//       id: movieData.id,
//       width: filteredImages[randomNumberImages].width,
//       height: filteredImages[randomNumberImages].height,
//     };

//     return {
//       movieId,
//       movieImagePath,
//       data,
//     };
//   } catch (error) {
//     console.error("Error fetching movie data:", error);
//     throw new Error("Internal server error");
//   }
// }

const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const baseURL = "https://api.themoviedb.org/3";

const img_url = "https://image.tmdb.org/t/p/original";
const trendingMoviesLink = `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}`;

let cachedData = null;
let cacheTimestamp = null;
const cacheDuration = 60 * 60 * 1000; // 1 hour in milliseconds

export async function fetchBackgroundImage() {
  // Check if the cache is still valid
  const now = Date.now();
  if (cachedData && cacheTimestamp && now - cacheTimestamp < cacheDuration) {
    console.log("Serving from cache");
    return cachedData;
  }

  try {
    // Fetch trending movies
    const response = await fetch(trendingMoviesLink);
    const moviesResponse = await response.json();
    const randomNumberMovies = Math.floor(
      Math.random() * moviesResponse.results.length
    );
    const movieId = moviesResponse.results[randomNumberMovies].id;

    // Fetch movie images
    const apiUrl = `https://api.themoviedb.org/3/movie/${movieId}/images?api_key=${apiKey}`;
    const imagesResponse = await (await fetch(apiUrl)).json();
    const filteredImages = imagesResponse.backdrops.filter(
      (movie) => movie.width > 2000
    );

    const randomNumberImages = Math.floor(
      Math.random() * filteredImages.length
    );

    const movieImagePath = `${img_url}${filteredImages[randomNumberImages].file_path}`;

    // Fetch movie details
    const apiLink = `https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}`;
    const response2 = await fetch(apiLink);
    const movieData = await response2.json();

    if (!movieData) {
      throw new Error("Movie data not found");
    }

    const posterPath = `${img_url}${movieData.poster_path}`;
    const rating = Math.round(movieData.vote_average * 10);

    // Prepare data to be cached
    const data = {
      title: movieData.title,
      overview: movieData.overview,
      rating: rating,
      posterPath: posterPath,
      id: movieData.id,
      width: filteredImages[randomNumberImages].width,
      height: filteredImages[randomNumberImages].height,
    };

    cachedData = {
      movieId,
      movieImagePath,
      data,
    };
    cacheTimestamp = now; // Update cache timestamp

    return cachedData;
  } catch (error) {
    console.error("Error fetching movie data:", error);
    throw new Error("Internal server error");
  }
}

async function fetchFromTMDb(endpoint) {
  try {
    const response = await fetch(`${baseURL}${endpoint}?api_key=${apiKey}`);
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error("Error fetching data from TMDb:", error);
    return [];
  }
}

export async function getTrendingMovies() {
  return await fetchFromTMDb("/trending/movie/week");
}

export async function getTrendingShows() {
  return await fetchFromTMDb("/trending/tv/week");
}

export async function getNowPlaying() {
  return await fetchFromTMDb("/movie/now_playing");
}

export async function getUpcoming() {
  return await fetchFromTMDb("/movie/upcoming");
}

export async function getVideoTrailer(mediaId, mediaType) {
  const videoURL = `https://api.themoviedb.org/3/${mediaType}/`;

  try {
    const response = await fetch(
      `${videoURL + mediaId}/videos?api_key=${apiKey}`
    );
    const data = await response.json();

    const trailers = data.results.filter((obj) => /trailer/i.test(obj.name));
    const key = trailers[0].key;
    return key;
  } catch (error) {
    console.log(error);
  }
}

export async function getFilmData(mediaId, mediaType) {
  try {
    if (!mediaType) {
      return;
    }
    const filmAPI = await (
      await fetch(
        `https://api.themoviedb.org/3/${mediaType}/${mediaId}?api_key=${apiKey}`
      )
    ).json();

    const poster = img_url + filmAPI.poster_path;
    const rating = Math.round(filmAPI.vote_average * 10);
    const runtime = filmAPI.runtime
      ? `${Math.floor(filmAPI.runtime / 60)} hr ${Math.round(
          filmAPI.runtime % 60
        )} mins`
      : "N/A";

    const data = {
      title: filmAPI.title ? filmAPI.title : filmAPI.name,
      overview: filmAPI.overview,
      tagLine: filmAPI.tagline,
      rating: rating,
      poster: poster,
      id: filmAPI.id,
      releaseDate: filmAPI.release_date,
      runtime: runtime,
      genres: filmAPI.genres,
      budget: filmAPI.budget,
      revenue: filmAPI.revenue,
      orginalLanguage: filmAPI.original_language,
      productionCompanies: filmAPI.production_companies,
      firstAirDate: filmAPI.first_air_date,
      lastAirDate: filmAPI.last_air_date,
      noSeasons: filmAPI.number_of_seasons,
      noEpisodes: filmAPI.number_of_episodes,
    };

    return data;
  } catch (error) {
    console.log(`Error in question: ${error}`);
  }
}

export async function getCreditsData(mediaId, mediaType) {
  const creditsURL = `https://api.themoviedb.org/3/${mediaType}/${mediaId}/credits`;

  try {
    const response = await fetch(`${creditsURL}?api_key=${apiKey}`);
    const data = await response.json();

    const uniqueCrewMembers = new Map();

    data.crew.forEach((crew) => {
      if (!uniqueCrewMembers.has(crew.id)) {
        uniqueCrewMembers.set(crew.id, {
          name: crew.name,
          profilePath: crew.profile_path ? img_url + crew.profile_path : null,
          id: crew.id,
        });
      }
    });

    const filteredCrewList = Array.from(uniqueCrewMembers.values())
      .filter((crew) => crew.profilePath)
      .slice(0, 12);

    const castMembers = data.cast
      .map((member) => ({
        name: member.name,
        character: member.character,
        profilePath: member.profile_path ? img_url + member.profile_path : null,
        id: member.id,
      }))
      .filter((member) => member.profilePath)
      .slice(0, 12);

    const results = {
      crewList: filteredCrewList,
      castList: castMembers,
    };

    return results;
  } catch (error) {
    console.log(error);
  }
}

export async function getVideoTrailers(mediaId, mediaType) {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/${mediaType}/${mediaId}/videos?api_key=${apiKey}`
    );
    const data = await response.json();

    if (response.ok) {
      return data.results;
    }
  } catch (error) {
    console.error("Error fetching video trailer:");
  }
}

export async function getMovieImages(mediaId, mediaType) {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/${mediaType}/${mediaId}/images?api_key=${apiKey}`
    );
    const data = await response.json();

    return data;
  } catch (error) {
    console.log(error);
  }
}
