import { useCallback } from "react";
const APIKEY = "bacf2fc34ab8b71db7949942e4b1d87f";

async function fetchMovieData(movieId, type) {
  const url = `https://api.themoviedb.org/3/${type}/${movieId}?api_key=${APIKEY}`;
  const response = await fetch(url);

  if (!response.ok) {
    console.error(`Failed to fetch movie data for ID ${movieId}`);
    return null;
  }

  const data = await response.json();
  return data;
}

const useGetFriendData = (
  currentFriend,
  setRecentReviews,
  setFiveStarFilms,
  setFriendData
) => {
  const getFriendData = useCallback(async () => {
    try {
      const response = await fetch(
        `/api/getFriendData?friend=${currentFriend}`
      );
      const data = await response.json();

      if (data.data[1]?.recentReviews?.length > 0) {
        const recentReviews = data.data[1].recentReviews;

        const reviewsWithMovieData = await Promise.all(
          recentReviews.map(async (movie) => {
            const movieData = await fetchMovieData(
              movie.mediaId,
              movie.mediaType
            );
            return { MovieData: movieData };
          })
        );

        setRecentReviews(reviewsWithMovieData.slice(0, 5));
        let totalLength = 0;
        let NoFilmsWatched = 0;

        reviewsWithMovieData.forEach((runtime) => {
          if (runtime.MovieData.runtime) {
            totalLength += runtime.MovieData.runtime;
            NoFilmsWatched += 1;
          }
        });

        const friendStuff = { ...data.data[0], totalLength, NoFilmsWatched };
        setFriendData(friendStuff);
      } else {
        setRecentReviews([]);
      }

      if (data.data[2]?.FStarReviews?.length > 0) {
        const FStarReviews = data.data[2].FStarReviews;

        const FStarReviewsWithDetail = await Promise.all(
          FStarReviews.map(async (movie) => {
            const FStarData = await fetchMovieData(
              movie.mediaId,
              movie.mediaType
            );
            return { FStarData };
          })
        );

        setFiveStarFilms(FStarReviewsWithDetail);
      } else {
        setFiveStarFilms([]);
      }
    } catch (error) {
      console.error(error);
    }
  }, [currentFriend, setRecentReviews, setFiveStarFilms, setFriendData]);

  return getFriendData;
};

export default useGetFriendData;
