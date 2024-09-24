export async function getFilmRatings(mediaId) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/getFilmRatings?mediaId=${mediaId}`
    );

    if (!response.ok) {
      return;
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
    throw error;
  }
}
