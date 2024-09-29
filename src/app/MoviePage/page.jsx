// import styles from "./page.module.css";
// import Header from "../../components/Header/Header";
// import Footer from "../../components/Footer/Footer";
// import TopSection from "@/components/MoviePage/TopSection";
// import MiddleSection from "@/components/MoviePage/MiddleSection";
// import { getFilmData, getVideoTrailer } from "@/Fetches/TMDBFetches";
// import { getFilmRatings } from "@/Fetches/MongoDBGets";
// import HandleClickClient from "@/Functions/HandleLoadBackgroundColor";

// export default async function MoviePage({ searchParams }) {
//   const filmData = await getFilmData(
//     searchParams.mediaId,
//     searchParams.mediaType
//   );
//   const videoTrailer = await getVideoTrailer(
//     searchParams.mediaId,
//     searchParams.mediaType
//   );

//   const filmRatings = await getFilmRatings(searchParams.mediaId);

//   if (!filmData) {
//     return (
//       <div
//         style={{
//           width: "100vw",
//           height: "100vw",
//           backgroundColor: "darkslategray",
//         }}
//       ></div>
//     );
//   }

//   return (
//     <div className={styles.moviePage}>
//       <header>
//         <Header />
//       </header>

//       {filmData.posterPath && (
//         <HandleClickClient posterPath={filmData.posterPath} />
//       )}

//       <TopSection
//         mediaId={searchParams.mediaId}
//         mediaType={searchParams.mediaType}
//         filmData={filmData}
//         videoTrailer={videoTrailer}
//         filmRatings={filmRatings}
//       />

//       <MiddleSection
//         mediaId={searchParams.mediaId}
//         mediaType={searchParams.mediaType}
//         filmData={filmData}
//         videoTrailer={videoTrailer}
//       />

//       <footer>
//         <Footer />
//       </footer>
//     </div>
//   );
// }

import styles from "./page.module.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import TopSection from "@/components/MoviePage/TopSection";
import MiddleSection from "@/components/MoviePage/MiddleSection";
import { getFilmData, getVideoTrailer } from "@/Fetches/TMDBFetches";
import { getFilmRatings } from "@/Fetches/MongoDBGets";
import HandleClickClient from "@/Functions/HandleLoadBackgroundColor";
import { cookies } from "next/headers";

export default async function MoviePage({ searchParams }) {
  const filmDataResponse = await getFilmData(
    searchParams.mediaId,
    searchParams.mediaType
  );
  const videoTrailer = await getVideoTrailer(
    searchParams.mediaId,
    searchParams.mediaType
  );
  const filmRatings = await getFilmRatings(searchParams.mediaId);

  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;

  const userResponse = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/getUserData`,
    {
      headers: {
        authorization: token,
      },
    }
  );
  const user = userResponse.ok ? await userResponse.json() : null;

  return (
    <div className={styles.moviePage}>
      <header>
        <Header />
      </header>

      {filmDataResponse.posterPath && (
        <HandleClickClient posterPath={filmDataResponse.posterPath} />
      )}

      <TopSection
        mediaId={searchParams.mediaId}
        mediaType={searchParams.mediaType}
        filmData={filmDataResponse}
        videoTrailer={videoTrailer}
        filmRatings={filmRatings}
        user={user}
      />

      <MiddleSection
        mediaId={searchParams.mediaId}
        mediaType={searchParams.mediaType}
        filmData={filmDataResponse}
        videoTrailer={videoTrailer}
      />

      <footer>
        <Footer />
      </footer>
    </div>
  );
}
