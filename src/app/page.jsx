import styles from "./page.module.css";
import Header from "../components/Header/Header";
import HomeTop from "../components/HomePage/HomeTop";
import Footer from "../components/Footer/Footer";

export default function Home() {
  return (
    <>
      <section className={styles.homePage}>
        <header className={styles["header"]}>
          <Header background={true} />
        </header>
        <HomeTop />
        <footer>
          <Footer />
        </footer>
      </section>
    </>
  );
}
