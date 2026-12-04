// ──────────────────────────────────────────
// 사이트 메뉴 — Header · MobileNav · 하위 페이지 틀(SubFrame)이 함께 쓰는 단일 상수.
// 메뉴 구조는 라우트와 함께 움직이는 구조 정보라 코드에 둔다.
//
// 옛 사이트(웹처치)의 주 메뉴 네 개(교회소개 · 예배/찬양 · 교회앨범 · 교회소식)를
// 그대로 두고, 옛 사이트에 없던 새가족 안내 · 문의를 다섯째 메뉴로 붙였다.
// ──────────────────────────────────────────

export interface NavChild {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  /** 주 메뉴를 눌렀을 때 가는 곳 = 첫 하위 메뉴 */
  href: string;
  children: readonly NavChild[];
}

export const NAV_ITEMS: readonly NavItem[] = [
  {
    label: "교회소개",
    href: "/about",
    children: [
      { label: "소개 및 비전", href: "/about" },
      { label: "교회연혁", href: "/about#history" },
      { label: "섬기는 분들", href: "/about#staff" },
      { label: "공동체", href: "/community" },
      { label: "예배시간", href: "/visit/service-times" },
      { label: "오시는길", href: "/visit/service-times#location" },
    ],
  },
  {
    label: "예배/찬양",
    href: "/sermons",
    children: [
      { label: "주일예배", href: "/sermons" },
      { label: "금요예배", href: "/sermons/friday" },
      { label: "찬양", href: "/sermons/praise" },
    ],
  },
  {
    label: "교회앨범",
    href: "/news/gallery",
    children: [
      { label: "청파앨범", href: "/news/gallery" },
      { label: "특별영상", href: "/news/videos" },
      { label: "새가족소개", href: "/news/newcomers" },
    ],
  },
  {
    label: "교회소식",
    href: "/news",
    children: [
      { label: "소식", href: "/news" },
      { label: "주보", href: "/news/bulletin" },
      { label: "온라인헌금", href: "/contact#giving" },
    ],
  },
  {
    label: "새가족",
    href: "/visit",
    children: [
      { label: "새가족 안내", href: "/visit" },
      { label: "방문 예약", href: "/visit#reservation" },
      { label: "문의", href: "/contact" },
    ],
  },
];

/** 하위 메뉴가 가장 많은 주 메뉴의 항목 수 — 드롭다운 상자 높이를 맞추는 데 쓴다. */
export const NAV_MAX_CHILDREN = Math.max(...NAV_ITEMS.map((item) => item.children.length));

export interface NavLocation {
  section: NavItem;
  /** 이 경로의 하위 메뉴(목록의 상세 페이지는 그 목록). 책갈피(#) 항목은 고르지 않는다. */
  child: NavChild;
}

/**
 * 경로가 속한 주 메뉴와 하위 메뉴. 경로가 똑같은 항목이 먼저고, 없으면 가장 길게
 * 앞부분이 맞는 항목(/news/bulletin/2026-11-29 → 주보)이다. 책갈피(#)가 붙은 항목은
 * 같은 페이지 안의 위치라서 「지금 페이지」로 치지 않는다. 메뉴에 없는 경로(/privacy 등)는 undefined.
 */
export function navLocate(path: string): NavLocation | undefined {
  let best: NavLocation | undefined;
  let bestLength = -1;
  for (const section of NAV_ITEMS) {
    for (const child of section.children) {
      if (child.href.includes("#")) continue;
      if (child.href === path) return { section, child };
      if (path.startsWith(`${child.href}/`) && child.href.length > bestLength) {
        best = { section, child };
        bestLength = child.href.length;
      }
    }
  }
  return best;
}
