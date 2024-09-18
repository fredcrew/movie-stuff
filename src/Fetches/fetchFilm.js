const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

async function fetchFilm(id) {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}`
    );

    const data = await response.json();

    return {
      poster: data.poster_path,
      title: data.title,
      id: data.id,
      releaseDate: data.release_date,
    };
  } catch (error) {
    throw error;
  }
}

export default fetchFilm;
