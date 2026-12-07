"use client";

import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type MouseEvent } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import Image from "next/image";
import { Menu, Youtube } from "lucide-react";
import MobileNav from "./MobileNav";
import { useSite } from "./SiteProvider";
import { NAV_ITEMS, NAV_MAX_CHILDREN, type DetailLists } from "@/lib/nav";

/**
 * 머리글: 흰 바탕 한 줄에 왼쪽 로고 · 오른쪽 주 메뉴(12/4 사용자 「기존 사이트의 형태도 조금은 바뀌어야」 —
 * 옛 사이트의 로고 줄 + 메뉴 줄 두 줄을 한 줄로 줄임). 화면에 붙지 않고 본문과 함께 올라간다.
 * 메뉴에 마우스를 올리면(또는 키보드로 들어오면) 모든 하위 메뉴가 머리글 아래로
 * 한꺼번에 내려온다 — 열림/닫힘은 CSS(globals.css의 .gnb)가 한다. 내려오는 흰 판은
 * 머리글(relative) 기준이라 화면 폭 전체에 깔린다.
 */
export default function Header({ detailLists }: { detailLists: DetailLists }) {
  const site = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);
  // 마우스로 항목을 눌러 페이지를 옮기면, 마우스가 메뉴를 벗어날 때까지 드롭다운을 닫아 둔다.
  const [closed, setClosed] = useState(false);
  // 마우스가 메뉴 위에 있는 동안(마우스로만 연 경우 포함) Esc를 어디서 눌러도 목록을 닫는다.
  const [hovered, setHovered] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!hovered) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setClosed(true);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [hovered]);

  // detail은 마우스 클릭이면 1 이상, Enter 키면 0 — 키보드 사용자의 메뉴는 닫지 않는다.
  const closeOnPointer = (e: MouseEvent) => {
    if (e.detail > 0) setClosed(true);
  };

  // Esc(포커스가 메뉴 안): 펼친 목록을 닫고 그 주 메뉴 이름으로 포커스를 옮긴다. 다음 Tab이나 메뉴 밖으로 나가면 다시 열린다.
  const onMenuKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "Escape") {
      const top = (e.target as HTMLElement).closest(".gnb > ul > li")?.querySelector<HTMLElement>(":scope > a");
      top?.focus();
      setClosed(true);
    } else if (e.key === "Tab" && closed) {
      setClosed(false);
    }
  };
  const onMenuBlur = (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setClosed(false);
  };

  return (
    <>
      <header className="relative z-40 border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3 desk:py-0">
          <div className="flex items-center gap-3 desk:gap-4">
            <Link href="/" className="flex-shrink-0" aria-label={`${site.name} 홈으로`}>
              <Image
                src="/images/logo-mark-h160.webp"
                alt={site.name}
                width={428}
                height={160}
                className="h-[50px] w-auto desk:h-[60px]"
                priority
              />
            </Link>
            {site.youtube && (
              <a
                href={site.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="유튜브 채널 (새 창)"
                className="flex h-11 w-11 items-center justify-center text-black transition-colors hover:text-secondary"
              >
                <Youtube className="h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}
          </div>

          <nav
            className="gnb hidden desk:block"
            aria-label="주 메뉴"
            data-closed={closed ? "" : undefined}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => {
              setHovered(false);
              setClosed(false);
            }}
            onKeyDown={onMenuKeyDown}
            onBlur={onMenuBlur}
            style={{ "--gnb-rows": NAV_MAX_CHILDREN } as CSSProperties}
          >
            <ul className="flex">
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="relative w-44 text-center">
                  {/* li:hover > a, not group-hover: Tailwind puts hover variants inside @media (hover:hover),
                      but the sub-list opens on plain li:hover (wide touch screens too) — keep the name sky there. */}
                  <NavLink
                    href={item.href}
                    onClick={closeOnPointer}
                    className="flex h-[92px] items-center justify-center pt-1 text-[19px] font-semibold text-primary transition-colors [li:focus-within>&]:text-secondary [li:hover>&]:text-secondary"
                  >
                    {item.label}
                  </NavLink>
                  <ul className="gnb-sub menu-box absolute left-1/2 top-full z-10 w-44">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <NavLink href={child.href} onClick={closeOnPointer}>
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </nav>

          {/* 1200px보다 좁으면 주 메뉴 대신 서랍 메뉴 */}
          <button
            ref={menuButtonRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center text-bar desk:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="메뉴 열기"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            <Menu className="h-9 w-9" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
      </header>

      <MobileNav
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        returnFocusRef={menuButtonRef}
        detailLists={detailLists}
      />
    </>
  );
}
