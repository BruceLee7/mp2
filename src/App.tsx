import { Routes, Route, Navigate, Link } from "react-router-dom";
import ListPage from "./pages/ListPage";
import GalleryPage from "./pages/GalleryPage";
import DetailPage from "./pages/DetailPage";
import { ResultProvider } from "./state/ResultContext";
import styles from "./styles/layout.module.css";

export default function App() {
  return (
    <ResultProvider>
      <nav className={styles.nav}>
        <Link to="/" className={styles.brand}>AIC Explorer</Link>
        <div className={styles.gap}/>
        <Link to="/" className={styles.navlink}>List</Link>
        <Link to="/gallery" className={styles.navlink}>Gallery</Link>
      </nav>

      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<ListPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/detail/:id" element={<DetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className={styles.footer}>© {new Date().getFullYear()} MP2 – AIC</footer>
    </ResultProvider>
  );
}
