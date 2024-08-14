export async function getFilmRatings(mediaId) {
  try {
    const response = await fetch(`/api/getFilmRatings`, {
      method: "GET",
      headers: {
        authorization: `${mediaId}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    const data = await response.json();
    const rating = Math.round(data.Rating * 20);

    const ratings = {
      Rating: rating,
      NumberReviews: data.NumberReviews,
      Acting: data.Acting,
      Story: data.Story,
      SortedDescriptions: data.sortedDescriptions,
    };

    return ratings;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
