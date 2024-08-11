import styles from "./page.module.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import TopSection from "@/components/MoviePage/TopSection";
import MiddleSection from "@/components/MoviePage/MiddleSection";

export default function MoviePage({ searchParams }) {
  return (
    <div className={styles.moviePage}>
      <header>
        <Header />
      </header>

      <TopSection
        mediaId={searchParams.mediaId}
        mediaType={searchParams.mediaType}
      />

      <MiddleSection
        mediaId={searchParams.mediaId}
        mediaType={searchParams.mediaType}
      />
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
