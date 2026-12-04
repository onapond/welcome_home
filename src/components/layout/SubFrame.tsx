"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Home } from "lucide-react";
import { useSite } from "./SiteProvider";
import { NAV_ITEMS, navLocate, type NavChild } from "@/lib/nav";

/**
 * 홈을 뺀 모든 페이지의 공통 틀 — 옛 사이트(웹처치)의 하위 페이지 모양:
 * 구름 띠(주 메뉴 이름) → 파란 경로 막대(홈 · 주 메뉴 고르기 · 하위 메뉴 고르기) → 본문.
 * 1200px 이상에서는 본문 왼쪽에 옆 메뉴(네모 칸, 지금 페이지는 남색 채움)가 붙는다.
 * 그보다 좁으면 옆 메뉴 대신 경로 막대의 고르기 칸으로 옮겨 다닌다.
 */
export default function SubFrame({ children }: { children: ReactNode }) {
  const site = useSite();
  const pathname = usePathname();
  const here = navLocate(pathname);

  // 페이지가 자기 <main>을 그리므로 여기서는 div — <main>을 겹치지 않는다.
  if (pathname === "/") {
    return (
      <div id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </div>
    );
  }

  return (
    <div className="flex-1">
      <div className="sub-top flex h-[72px] items-center justify-center desk:h-[114px]">
        <p className="sub-top-title text-xl font-semibold text-white desk:text-3xl">
          {here?.section.label ?? site.name}
        </p>
      </div>

      <PathBar key={pathname} sectionLabel={here?.section.label} childLabel={here?.child.label} />

      <div className="mx-auto max-w-[1200px] pb-16 pt-8 desk:grid desk:grid-cols-[200px_minmax(0,1fr)] desk:gap-12 desk:px-4 desk:pb-24 desk:pt-12">
        {here && (
          <nav aria-label={`${here.section.label} 메뉴`} className="hidden desk:block">
            <p className="border-b-2 border-primary pb-3 text-center text-2xl font-semibold text-primary">
              {here.section.label}
            </p>
            <ul className="mt-4 space-y-2">
              {here.section.children.map((child) => (
                <li key={child.href}>
                  <Link href={child.href} className="box-link" aria-current={currentOf(child, here.child, pathname)}>
                    {child.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div
          id="main-content"
          tabIndex={-1}
          className={`min-w-0 outline-none ${here ? "" : "desk:col-span-2"}`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/** 지금 페이지면 "page", 그 목록의 상세 페이지면 "true"(둘 다 남색 채움). */
function currentOf(child: NavChild, current: NavChild, pathname: string): "page" | "true" | undefined {
  if (child.href !== current.href) return undefined;
  return child.href === pathname ? "page" : "true";
}

type Picker = "section" | "child";

/** 경로 막대. key={pathname}으로 다시 만들어지므로 페이지를 옮기면 펼친 목록이 닫힌다. */
function PathBar({ sectionLabel, childLabel }: { sectionLabel?: string; childLabel?: string }) {
  const [open, setOpen] = useState<Picker | null>(null);
  const barRef = useRef<HTMLElement>(null);
  const section = NAV_ITEMS.find((item) => item.label === sectionLabel);

  // 펼친 목록은 바깥을 누르거나 Esc로 닫는다.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (e.target instanceof Node && !barRef.current?.contains(e.target)) setOpen(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const picker = (which: Picker, label: string, items: readonly NavChild[], current?: string) => (
    <li className="relative min-w-0 flex-1 border-r border-white/25 desk:w-[220px] desk:flex-none">
      <button
        type="button"
        aria-expanded={open === which}
        aria-controls={`path-bar-${which}`}
        onClick={() => setOpen(open === which ? null : which)}
        className="flex h-10 w-full items-center justify-between gap-2 px-3 pt-0.5 text-left text-[15px] font-medium text-white desk:h-[50px] desk:px-4 desk:text-base"
      >
        <span className="truncate">{label}</span>
        <ChevronDown
          className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 ${open === which ? "rotate-180" : ""}`}
          strokeWidth={2.5}
          aria-hidden="true"
        />
      </button>
      <ul id={`path-bar-${which}`} hidden={open !== which} className="menu-box absolute left-0 top-full z-20 w-full">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} aria-current={item.label === current ? "true" : undefined} onClick={() => setOpen(null)}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );

  return (
    <nav ref={barRef} aria-label="현재 위치" className="bg-bar">
      <ul className="mx-auto flex max-w-[1200px] desk:px-4">
        <li className="flex-none border-x border-white/25">
          <Link href="/" aria-label="홈" className="flex h-10 w-10 items-center justify-center text-white desk:h-[50px] desk:w-[50px]">
            <Home className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </Link>
        </li>
        {picker("section", sectionLabel ?? "메뉴", NAV_ITEMS, sectionLabel)}
        {section && picker("child", childLabel ?? section.label, section.children, childLabel)}
      </ul>
    </nav>
  );
}
