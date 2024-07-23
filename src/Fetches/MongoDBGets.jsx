export async function getFilmRatings(mediaID) {
  try {
    const response = await fetch("http://localhost:3000/api/getFilmRatings", {
      method: "GET",
      headers: {
        authorization: `${mediaID}`,
      },
    });

    if (!response.ok) {
      console.log("errorsss");
      // throw new Error(`Error: ${response.status}`);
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
