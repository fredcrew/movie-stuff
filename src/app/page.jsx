import styles from "./page.module.css";
import Header from "../components/Header/Header";
import HomeTop from "../components/HomePage/HomeTop";
import Footer from "../components/Footer/Footer";

export default function Home() {
  return (
    <div className={styles.homePage}>
      <header className={styles["header"]}>
        <Header background={true} />
      </header>
      <main>
        <HomeTop />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
