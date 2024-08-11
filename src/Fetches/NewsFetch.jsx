export async function fetchMovieNews(query) {
  const url = new URL("https://newsapi.org/v2/everything");
  url.searchParams.append("q", query);
  url.searchParams.append("language", "en");
  url.searchParams.append("apiKey", "da69f5c7a372465195f0242004a870a4");
  url.searchParams.append("pageSize", 6);

  try {
    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error("Failed to fetch news");
    }

    const data = await response.json();
    return data.articles;
  } catch (error) {
    console.error("Error fetching news:", error);
    return []; // or handle error as appropriate
  }
}
