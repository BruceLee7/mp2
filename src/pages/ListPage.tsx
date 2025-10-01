import { useEffect, useMemo, useState } from "react";
import SearchBar from "../components/SearchBar";
import SortControls, { SortKey, SortOrder } from "../components/SortControls";
import { searchArtworks, type ArtworkLite, toIiif } from "../api/aic";
import { useResultSeq } from "../state/ResultContext";
import form from "../styles/form.module.css";
import card from "../styles/card.module.css";
import { Link } from "react-router-dom";
import useDebounce from "../hooks/useDebounce";

export default function ListPage() {
  const [q, setQ] = useState("");
  const dq = useDebounce(q, 300);
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<ArtworkLite[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { setSeq } = useResultSeq();

  const [sortKey, setSortKey] = useState<SortKey>("title");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const { items } = await searchArtworks(dq, 30, 0, { has_image: true });
        if (cancelled) return;
        setItems(items);
        setSeq(items.map((i) => i.id));
        const ids = items.map((i) => i.id);
        setSeq(ids);
        sessionStorage.setItem("seq", JSON.stringify(items.map((i) => i.id)));
      } catch (e: any) {
        setError(e?.message ?? "Failed to fetch");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [dq, setSeq]);

  const sorted = useMemo(() => {
    const arr = [...items];
    arr.sort((a, b) => {
      const dir = sortOrder === "asc" ? 1 : -1;
      const va = (a as any)[sortKey] ?? "";
      const vb = (b as any)[sortKey] ?? "";
      return (
        (typeof va === "string" ? va.localeCompare(vb) : va - vb) * dir
      );
    });
    return arr;
  }, [items, sortKey, sortOrder]);

  return (
    <div>
      <h1>List</h1>
      <div className={form.row}>
        <SearchBar value={q} onChange={setQ} />
      </div>
      <SortControls
        sortKey={sortKey}
        sortOrder={sortOrder}
        setSortKey={setSortKey}
        setSortOrder={setSortOrder}
      />

      {loading && <div>Loading...</div>}
      {error && <div role="alert" className={form.error}>{error}</div>}

      {!loading && !error && (
        <ul className={card.list}>
          {sorted.map((a) => (
            <li key={a.id} className={card.row}>
              {/* 点击图片 → 跳详情 */}
              <Link to={`/detail/${a.id}`}>
                <img
                  className={card.rowthumb}
                  src={toIiif(a.image_id, 200)}
                  alt={a.title}
                />
              </Link>

              <div className={card.left}>
                {/* 点击标题 → 跳详情 */}
                <div className={card.title}>
                  <Link to={`/detail/${a.id}`} className={card.titlelink}>
                    {a.title}
                  </Link>
                </div>
                <div className={card.meta}>
                  {a.artist_title ?? "Unknown"} • {a.date_display ?? ""}
                </div>
              </div>

              {/* 原来的按钮 */}
              <Link to={`/detail/${a.id}`} className={card.link}>
                Details ➜
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
