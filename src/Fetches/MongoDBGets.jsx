export async function getFilmRatings(mediaID) {
  const localURL = "http://localhost:3000";
  const productionURL = "https://movie-stuff.vercel.app";
  try {
    const response = await fetch(`${productionURL}/api/getFilmRatings`, {
      method: "GET",
      headers: {
        authorization: `${mediaID}`,
      },
    });

    if (!response.ok) {
      console.log("errorsss");
      throw new Error(`Error: ${response.status}`);
    }

    const data = await response.json();
    const rating = Math.round(parseFloat(data.Rating) * 20);

    const ratings = {
      Rating: rating,
      NumberReviews: data.NumberReviews,
      Acting: data.Acting,
      Story: data.Story,
      Directing: data.Directing,
      SortedDescriptions: data.sortedDescriptions,
    };

    return ratings;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
