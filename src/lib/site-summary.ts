// ──────────────────────────────────────────
// 클라이언트 컴포넌트(머리글·바닥글·오류 화면)가 쓰는 교회 정보 요약.
// 파일을 읽는 getSite()는 서버에서만 쓸 수 있으므로, 루트 layout이
// 필요한 값만 골라 SiteProvider로 내려 준다.
// (이 파일은 서버 전용이다 — 클라이언트에서는 SiteSummary 타입만 가져다 쓴다.)
// ──────────────────────────────────────────

import type { Site } from "@/lib/content/schema";
import { fullAddress, latestMotto } from "@/lib/content/site-format";
import { googleMapEmbedUrl } from "@/lib/directions";
import { mediaUrl } from "@/lib/media";
import type { NavKey } from "@/lib/nav";

export { fullAddress, latestMotto };

export interface SiteSummary {
  name: string;
  nameEn: string;
  denomination: string;
  vision: string;
  latestMotto: string;
  address: string;
  phone: string;
  phoneHref: string;
  fax?: string;
  email?: string;
  youtube?: string;
  instagram?: string;
  /** 바닥글 지도(구글 지도 퍼가기 주소, 키 없음) */
  mapEmbedUrl: string;
  /** 하위 페이지 머리 띠의 사진(주소는 풀어 둠) — 주 메뉴 키마다. 없는 메뉴는 SubFrame의 기본 사진 */
  subTopPhotos: Partial<Record<NavKey, { src: string; y: number }>>;
}

/** "02-714-0041~3" → "tel:027140041" (대표번호의 첫 번호만 사용) */
export function telHref(phone: string): string {
  const first = phone.split(/[~,/]/)[0] ?? phone;
  return `tel:${first.replace(/[^\d+]/g, "")}`;
}

export function buildSiteSummary(site: Site): SiteSummary {
  return {
    name: site.name,
    nameEn: site.nameEn,
    denomination: site.denomination,
    vision: site.vision,
    latestMotto: latestMotto(site)?.text ?? "",
    address: site.address.road,
    phone: site.phone,
    phoneHref: telHref(site.phone),
    fax: site.fax,
    email: site.email,
    youtube: site.sns.youtube,
    instagram: site.sns.instagram,
    mapEmbedUrl: googleMapEmbedUrl(site),
    subTopPhotos: Object.fromEntries(
      Object.entries(site.subTopPhotos).flatMap(([key, photo]) =>
        photo ? [[key, { src: mediaUrl(photo.image), y: photo.y }]] : [],
      ),
    ),
  };
}
