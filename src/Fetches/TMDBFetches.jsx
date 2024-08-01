const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const img_url = "https://image.tmdb.org/t/p/original";
const trendingMoviesLink = `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}`;

export async function fetchBackgroundImage() {
  try {
    const response = await fetch(trendingMoviesLink);
    const moviesResponse = await response.json();
    const randomNumberMovies = Math.floor(
      Math.random() * moviesResponse.results.length
    );
    const movieId = moviesResponse.results[randomNumberMovies].id;
    const apiUrl = `https://api.themoviedb.org/3/movie/${movieId}/images?api_key=${apiKey}`;
    const imagesResponse = await (await fetch(apiUrl)).json();
    const filteredImages = imagesResponse.backdrops.filter(
      (movie) => movie.width > 2000
    );

    const randomNumberImages = Math.floor(
      Math.random() * filteredImages.length
    );
    const movieImagePath = `${img_url}${
      filteredImages[randomNumberImages].file_path
    }?${Math.random()}`;

    console.log(filteredImages[randomNumberImages]);

    const apiLink = `https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}`;
    const response2 = await fetch(apiLink);
    const movieData = await response2.json();

    if (!movieData) {
      throw new Error("Movie data not found");
    }

    const posterPath = `${img_url}${movieData.poster_path}`;
    console.log(posterPath);
    const rating = Math.round(movieData.vote_average * 10);

    const data = {
      title: movieData.title,
      overview: movieData.overview,
      rating: rating,
      posterPath: posterPath,
      id: movieData.id,
      width: filteredImages[randomNumberImages].width,
      height: filteredImages[randomNumberImages].height,
    };

    return { movieId, movieImagePath, data };
  } catch (error) {
    console.log("There is an error", error);
    return null;
  }
}

export async function getTrendingMovies() {
  try {
    const trendingMoviesAPILink =
      "https://api.themoviedb.org/3/trending/movie/week";

    const response = await fetch(`${trendingMoviesAPILink}?api_key=${apiKey}`);
    const data = await response.json();

    const trendingMovies = data.results.slice(0, 13);

    return trendingMovies;
  } catch (error) {
    console.log(error);
  }
}

export async function getTrendingShows() {
  const trendingShowsAPILink = "https://api.themoviedb.org/3/trending/tv/week";

  try {
    const response = await fetch(`${trendingShowsAPILink}?api_key=${apiKey}`);
    const data = await response.json();

    const results = data.results.slice(0, 13);
    return results;
  } catch (error) {
    console.log(error);
  }
}

export async function getNowPlaying() {
  const nowPlayingAPILink = "https://api.themoviedb.org/3/movie/now_playing";

  try {
    const response = await fetch(`${nowPlayingAPILink}?api_key=${apiKey}`);
    const data = await response.json();
    const results = data.results.slice(0, 13);
    return results;
  } catch (error) {
    console.log(error);
  }
}

export async function getUpcoming() {
  const upcomingAPILink = "https://api.themoviedb.org/3/movie/upcoming";

  try {
    const response = await fetch(`${upcomingAPILink}?api_key=${apiKey}`);
    const data = await response.json();
    const result = data.results.slice(0, 13);
    return result;
  } catch (error) {
    console.log(error);
  }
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
      title: filmAPI.title,
      overview: filmAPI.overview,
      tagLine: filmAPI.tagline,
      rating: rating,
      poster: poster,
      id: filmAPI.id,
      releaseDate: filmAPI.release_date,
      runtime: runtime,
      genres: filmAPI.genres,
      name: filmAPI.name,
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
