import axios from "axios";

export const api = axios.create({
  baseURL: "https://api.artic.edu/api/v1",
  timeout: 10000,
  headers: { "AIC-User-Agent": "uiuc-mp2-aic" }
});

let IIIF_BASE = "https://www.artic.edu/iiif/2";
function syncIiifBase(resp: any) {
  const base = resp?.data?.config?.iiif_url;
  if (base) IIIF_BASE = base;
}

export function toIiif(image_id?: string | null, width = 400) {
  if (!image_id) return "";
  return `${IIIF_BASE}/${image_id}/full/${width},/0/default.jpg`;
}

export type ArtworkLite = {
  id: number;
  title: string;
  artist_title?: string | null;
  date_display?: string | null;
  date_start?: number | null;
  department_title?: string | null;
  image_id?: string | null;
};

export async function getArtwork(id: string | number) {
  const fields =
    "id,title,artist_title,artist_display,date_display,date_start,date_end,department_title,style_title,artwork_type_title,medium_display,dimensions,image_id";
  const resp = await api.get(`/artworks/${id}`, { params: { fields } });
  syncIiifBase(resp);
  return resp.data?.data;
}

/**
 * 搜索作品（支持 facets）
 * @param q 搜索关键词
 * @param limit 每页数量
 * @param from 偏移
 * @param filters 附加过滤条件
 */
export async function searchArtworks(
  q: string,
  limit = 24,
  from = 0,
  filters: Record<string, any> = {}
): Promise<{ items: ArtworkLite[]; facets?: any }> {
  const params: any = {
    q,
    size: limit,
    from,
    fields: "id,title,image_id,artist_title,date_display,department_title",
    facets: "department_title",   // ⭐ 要求返回部门分类
    ...filters,
  };

  const resp = await api.get(`/artworks/search`, { params });
  syncIiifBase(resp);

  const data = resp.data;
  const items: ArtworkLite[] = data.data.map((d: any) => ({
    id: d.id,
    title: d.title,
    artist_title: d.artist_title,
    date_display: d.date_display,
    date_start: d.date_start,
    department_title: d.department_title,
    image_id: d.image_id,
  }));

  return {
    items,
    facets: data.facets || data.aggregations,  // ⭐ 返回 facets
  };
}
