import { Link } from "react-router-dom";
import { ArtworkLite, toIiif } from "../api/aic";
import styles from "../styles/card.module.css";

export default function ArtworkCard({ a }: { a: ArtworkLite }) {
  const img = toIiif(a.image_id, 400);
  return (
    <Link to={`/detail/${a.id}`} className={styles.link}>
      <div className={styles.card}>
        <img className={styles.thumb} src={img} alt={a.title} />
        <div className={styles.title}>{a.title}</div>
        <div className={styles.meta}>{a.artist_title ?? "Unknown"} • {a.date_display ?? ""}</div>
      </div>
    </Link>
  );
}
