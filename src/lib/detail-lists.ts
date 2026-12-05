// 서버 전용: 주소만으로 목록을 알 수 없는 상세 글의 소속 목록(nav.ts DetailLists).
// 설교 상세(/sermons/{id})는 주일예배 · 금요예배가, 소식 상세(/news/{id})는 소식 · 새가족소개가 같은 주소 꼴을 쓴다.
import { getNews, getSermons } from "@/lib/content";
import { FRIDAY_KIND, NEWCOMER_CATEGORY } from "@/lib/content/schema";
import type { DetailLists } from "@/lib/nav";

export const FRIDAY_LIST = "/sermons/friday";
export const NEWCOMER_LIST = "/news/newcomers";

export function getDetailLists(): DetailLists {
  return {
    [FRIDAY_LIST]: getSermons()
      .filter((s) => s.kind === FRIDAY_KIND)
      .map((s) => `/sermons/${s.id}`),
    [NEWCOMER_LIST]: getNews()
      .filter((n) => n.category === NEWCOMER_CATEGORY)
      .map((n) => `/news/${n.id}`),
  };
}
