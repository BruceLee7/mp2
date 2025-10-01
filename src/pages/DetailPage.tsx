import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getArtwork, toIiif } from "../api/aic";
import card from "../styles/card.module.css";
import detail from "../styles/detail.module.css";


export default function DetailPage() {
  const { id } = useParams();
  const [art, setArt] = useState<any>(null);
  const [seq, setSeqState] = useState<number[]>([]);

  useEffect(() => {
    const s = sessionStorage.getItem("seq");
    if (s) setSeqState(JSON.parse(s));
  }, []);

  useEffect(() => {
    const onStorage = () => {
      const s = sessionStorage.getItem("seq");
      if (s) setSeqState(JSON.parse(s));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!id) return;
    getArtwork(id).then(setArt);
  }, [id]);

  const nav = useNavigate();
  const idx = useMemo(() => (art ? seq.findIndex((x) => x === art.id) : -1), [seq, art]);

  const goPrev = () => {
    if (!seq.length) return;
    const i = idx >= 0 ? (idx - 1 + seq.length) % seq.length : 0;
    nav(`/detail/${seq[i]}`);
  };
  const goNext = () => {
    if (!seq.length) return;
    const i = idx >= 0 ? (idx + 1) % seq.length : 0;
    nav(`/detail/${seq[i]}`);
  };

  if (!art) return <div>Loading...</div>;
  const img = toIiif(art.image_id, 843);

  return (
    <div>
      <div className={detail.breadcrumb}>
        <Link to="/">← List</Link>
        <Link to="/gallery">Gallery</Link>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 24 }}>
        <div>
          <img src={img} alt={art.title} className={card.thumb} style={{ width: "100%", height: 360 }} />
        </div>
        <div>
          <h1 style={{ marginTop: 0 }}>
            {art.title} <span style={{ color: "#888", fontSize: 18 }}>#{art.id}</span>
          </h1>
          <div>{art.artist_title ?? "Unknown"}</div>
          <div>{art.date_display ?? ""}</div>
          <div>Department: {art.department_title ?? "-"}</div>
          <div>Type: {art.artwork_type_title ?? "-"}</div>
          <div>Style: {art.style_title ?? "-"}</div>
          <div>Medium: {art.medium_display ?? "-"}</div>
          <div>Dimensions: {art.dimensions ?? "-"}</div>

          <div className={detail.btns}>
          <button className={detail.btn} onClick={goPrev}>← Previous</button>
          <button className={detail.btn} onClick={goNext}>Next →</button>
          </div>
        </div>
      </div>
    </div>
  );
}
