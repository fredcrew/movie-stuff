import styles from "./page.module.css";
import Header from "../../components/Header/Header";
import FilmBanner from "../../components/MoviePage/FilmBanner";
import TopSection from "../../components/MoviePage/TopSection";
import Footer from "../../components/Footer/Footer";
import MiddleSection from "../../components/MoviePage/MiddleSection";
import BottomSection from "../../components/MoviePage/BottomSection";

export default function MoviePage({ searchParams }) {
  return (
    <div className={styles.moviePage}>
      <header>
        <Header />
      </header>
      <main>
        <FilmBanner
          mediaId={searchParams.mediaId}
          mediaType={searchParams.mediaType}
        />
        <TopSection
          mediaId={searchParams.mediaId}
          mediaType={searchParams.mediaType}
        />

        <MiddleSection
          mediaId={searchParams.mediaId}
          mediaType={searchParams.mediaType}
        />

        <BottomSection
          mediaId={searchParams.mediaId}
          mediaType={searchParams.mediaType}
        />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
