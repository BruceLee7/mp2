import { useEffect, useState } from "react";
import { searchArtworks, type ArtworkLite } from "../api/aic";
import ArtworkCard from "../components/ArtworkCard";
import { useResultSeq } from "../state/ResultContext";
import card from "../styles/card.module.css";

export default function GalleryPage() {
  const [items, setItems] = useState<ArtworkLite[]>([]);
  const [filter, setFilter] = useState<string>("all");
  const [loading, setLoading] = useState(false);
  const { setSeq } = useResultSeq();

  async function load() {
    setLoading(true);

    const r = await searchArtworks("", 48, 0, { has_image: true });

    let artworks = r.items;

    // ⭐ 本地 filter 逻辑
    if (filter === "authorAtoM") {
      artworks = artworks.filter(
        (a) =>
          a.artist_title &&
          /^[A-M]/i.test(a.artist_title.trim().charAt(0))
      );
    } else if (filter === "authorNtoZ") {
      artworks = artworks.filter(
        (a) =>
          a.artist_title &&
          /^[N-Z]/i.test(a.artist_title.trim().charAt(0))
      );
    } else if (filter === "titleAtoM") {
      artworks = artworks.filter(
        (a) => a.title && /^[A-M]/i.test(a.title.trim().charAt(0))
      );
    } else if (filter === "titleNtoZ") {
      artworks = artworks.filter(
        (a) => a.title && /^[N-Z]/i.test(a.title.trim().charAt(0))
      );
    }

    setItems(artworks);
    setSeq(artworks.map((i) => i.id));
    sessionStorage.setItem("seq", JSON.stringify(artworks.map((i) => i.id)));
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, [filter]);

  return (
    <div>
      <h1>Gallery</h1>

      {/* ⭐ Filter 下拉菜单 */}
      <div style={{ marginBottom: "16px" }}>
        <label>
          Filter:{" "}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="authorAtoM">Author A–M</option>
            <option value="authorNtoZ">Author N–Z</option>
            <option value="titleAtoM">Title A–M</option>
            <option value="titleNtoZ">Title N–Z</option>
          </select>
        </label>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : items.length === 0 ? (
        <div>No results found for this filter.</div>
      ) : (
        <div className={card.grid}>
          {items.map((a) => (
            <ArtworkCard key={a.id} a={a} />
          ))}
        </div>
      )}
    </div>
  );
}
