import styles from "../styles/form.module.css";

export type SortKey = "title" | "date_start" | "artist_title";
export type SortOrder = "asc" | "desc";

export default function SortControls({
  sortKey, sortOrder, setSortKey, setSortOrder,
}: {
  sortKey: SortKey; sortOrder: SortOrder;
  setSortKey: (k: SortKey) => void; setSortOrder: (o: SortOrder) => void;
}) {
  return (
    <div className={styles.row}>
      <label>Sort:&nbsp;
        <select className={styles.select} value={sortKey} onChange={(e)=>setSortKey(e.target.value as SortKey)}>
          <option value="title">Title</option>
          <option value="date_start">Date (start)</option>
          <option value="artist_title">Artist</option>
        </select>
      </label>
      <label>Order:&nbsp;
        <select className={styles.select} value={sortOrder} onChange={(e)=>setSortOrder(e.target.value as SortOrder)}>
          <option value="asc">Ascending ↑</option>
          <option value="desc">Descending ↓</option>
        </select>
      </label>
    </div>
  );
}
