import styles from "./page.module.css";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import HomeMain from "@/components/HomePage/Home";

export default function Home() {
  return (
    <>
      <section className={styles.homePage}>
        <header className={styles["header"]}>
          <Header background={true} />
        </header>
        <HomeMain />
        <footer>
          <Footer />
        </footer>
      </section>
    </>
  );
}
