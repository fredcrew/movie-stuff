const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const img_url = "https://image.tmdb.org/t/p/w780";

export async function getFilmBackdrop(mediaId, mediaType) {
  try {
    if (!mediaType || !mediaId) {
      return "no id or type";
    }

    const backdropAPI = await (
      await fetch(
        `https://api.themoviedb.org/3/${mediaType}/${mediaId}/images?api_key=${apiKey}`
      )
    ).json();

    const backdropPosterFull = img_url + backdropAPI.logos[0].file_path;
    return backdropPosterFull;
  } catch (error) {
    console.log(`Error in question: ${error}`);
    return "error";
  }
}

export async function getPublicReviews(mediaId) {
  try {
    const response = await (
      await fetch(`/api/getPublicReviews?mediaId=${mediaId}`)
    ).json();

    return response;
  } catch (error) {
    return "error";
  }
}
