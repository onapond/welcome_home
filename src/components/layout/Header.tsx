"use client";

import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, Youtube } from "lucide-react";
import MobileNav from "./MobileNav";
import { useSite } from "./SiteProvider";
import { NAV_ITEMS, NAV_MAX_CHILDREN } from "@/lib/nav";

/**
 * 옛 사이트(웹처치)와 같은 머리글: 흰 바탕에 로고 줄 + 메뉴 줄, 화면에 붙지 않고 본문과 함께 올라간다.
 * 메뉴 줄 어디에든 마우스를 올리면(또는 키보드로 들어오면) 모든 하위 메뉴가 남색 네모 상자로
 * 한꺼번에 내려온다 — 열림/닫힘은 CSS(globals.css의 .gnb)가 한다.
 */
export default function Header() {
  const site = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);
  // 마우스로 항목을 눌러 페이지를 옮기면, 마우스가 메뉴를 벗어날 때까지 드롭다운을 닫아 둔다.
  const [closed, setClosed] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // detail은 마우스 클릭이면 1 이상, Enter 키면 0 — 키보드 사용자의 메뉴는 닫지 않는다.
  const closeOnPointer = (e: MouseEvent) => {
    if (e.detail > 0) setClosed(true);
  };

  return (
    <>
      <header className="relative z-40 bg-white">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3 desk:py-4">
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
                className="flex h-11 w-11 items-center justify-center text-black transition-colors hover:text-[#ff0000]"
              >
                <Youtube className="h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}
          </div>

          {/* 1200px보다 좁으면 메뉴 줄 대신 서랍 메뉴 */}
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

        <nav
          className="gnb relative hidden border-t border-line desk:block"
          aria-label="주 메뉴"
          data-closed={closed ? "" : undefined}
          onMouseLeave={() => setClosed(false)}
          style={{ "--gnb-rows": NAV_MAX_CHILDREN } as CSSProperties}
        >
          <ul className="mx-auto flex max-w-[1200px]">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="relative flex-1 text-center">
                <Link
                  href={item.href}
                  onClick={closeOnPointer}
                  className="block pb-3.5 pt-4 text-xl font-semibold text-primary transition-colors hover:text-secondary"
                >
                  {item.label}
                </Link>
                <ul className="gnb-sub menu-box absolute left-1/2 top-full z-10 w-44">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link href={child.href} onClick={closeOnPointer}>
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} returnFocusRef={menuButtonRef} />
    </>
  );
}
