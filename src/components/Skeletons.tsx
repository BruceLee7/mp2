export default function Skeleton({ rows = 6, height = 64 }: { rows?: number; height?: number }) {
    return (
      <ul style={{ listStyle:"none", padding:0, margin:0, display:"grid", gap:12 }}>
        {Array.from({ length: rows }).map((_,i)=>(
          <li key={i} style={{ border:"1px solid var(--border)", borderRadius:"var(--radius)", padding:12 }}>
            <div style={{ width:"100%", height, background:"linear-gradient(90deg,#f2f4f7,#eef2f5,#f2f4f7)", backgroundSize:"200% 100%", animation:"shimmer 1.2s infinite" }}/>
          </li>
        ))}
        <style>{`@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>
      </ul>
    );
  }
  