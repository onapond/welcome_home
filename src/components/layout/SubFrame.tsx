"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Home } from "lucide-react";
import { useSite } from "./SiteProvider";
import { NAV_ITEMS, navLocate, type DetailLists, type NavChild } from "@/lib/nav";
import { useLocationHash } from "@/lib/use-location-hash";

/** 머리 띠의 기본 사진 — content/site.yaml subTopPhotos에 그 메뉴가 없을 때(메뉴 밖 페이지 포함). */
const SUB_TOP_FALLBACK = { src: "/images/site/community-students.webp", y: 53 };

/**
 * 홈을 뺀 모든 페이지의 공통 틀:
 * 사진 띠(주 메뉴 이름 · 지금 메뉴) → 남색 경로 막대(홈 · 주 메뉴 고르기 · 하위 메뉴 고르기) → 본문.
 * 사진 띠는 12/4 사용자 「기존 사이트의 형태도 조금은 바뀌어야」로 옛 사이트의 구름 띠를 바꾼 것 —
 * 교회 사진(content/site.yaml subTopPhotos)을 남색으로 어둡게 깔고 제목을 왼쪽에 둔다.
 * 「지금 메뉴」는 주소 · 책갈피(#) · detailLists(금요예배 설교 · 새가족소개 글)로 정한다(nav.ts navLocate).
 * 1200px 이상에서는 본문 왼쪽에 옆 메뉴(네모 칸, 지금 페이지는 남색 채움)가 붙는다.
 * 그보다 좁으면 옆 메뉴 대신 경로 막대의 고르기 칸으로 옮겨 다닌다.
 */
export default function SubFrame({ children, detailLists }: { children: ReactNode; detailLists: DetailLists }) {
  const site = useSite();
  const pathname = usePathname();
  const hash = useLocationHash();
  const here = navLocate(pathname, { hash, detailLists });
  const photo = (here && site.subTopPhotos[here.section.key]) ?? SUB_TOP_FALLBACK;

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
      <div className="relative h-[clamp(120px,15vw,240px)] overflow-hidden bg-primary">
        <Image
          src={photo.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: `50% ${photo.y}%` }}
        />
        <div className="sub-top-shade absolute inset-0" />
        <div className="relative mx-auto flex h-full max-w-[1200px] flex-col justify-center px-4">
          <p className="text-2xl font-semibold text-white desk:text-4xl">{here?.section.label ?? site.name}</p>
          {here && <p className="mt-1.5 text-sm text-white/80 desk:mt-2.5 desk:text-base">{here.child.label}</p>}
        </div>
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
                  <NavLink href={child.href} className="box-link" aria-current={currentOf(child, here.child, pathname + hash)}>
                    {child.label}
                  </NavLink>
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

/** 지금 페이지면 "page", 그 목록의 상세 페이지면 "true"(둘 다 남색 채움). url = 경로 + 책갈피 */
function currentOf(child: NavChild, current: NavChild, url: string): "page" | "true" | undefined {
  if (child.href !== current.href) return undefined;
  return child.href === url || child.href === url.split("#")[0] ? "page" : "true";
}

type Picker = "section" | "child";

/** 경로 막대. key={pathname}으로 다시 만들어지므로 페이지를 옮기면 펼친 목록이 닫힌다. */
function PathBar({ sectionLabel, childLabel }: { sectionLabel?: string; childLabel?: string }) {
  const [open, setOpen] = useState<Picker | null>(null);
  const barRef = useRef<HTMLElement>(null);
  // Esc로 닫을 때 포커스를 돌려줄, 목록을 연 버튼
  const buttonRefs = useRef<Partial<Record<Picker, HTMLButtonElement | null>>>({});
  const section = NAV_ITEMS.find((item) => item.label === sectionLabel);

  // 펼친 목록은 바깥을 누르거나 Esc로 닫는다. Esc면 목록을 연 버튼으로 포커스를 돌려준다.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (e.target instanceof Node && !barRef.current?.contains(e.target)) setOpen(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      buttonRefs.current[open]?.focus();
      setOpen(null);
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
        ref={(el) => {
          buttonRefs.current[which] = el;
        }}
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
            <NavLink href={item.href} aria-current={item.label === current ? "true" : undefined} onClick={() => setOpen(null)}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </li>
  );

  return (
    <nav
      ref={barRef}
      aria-label="현재 위치"
      className="bg-bar"
      // 키보드 포커스가 막대 밖으로 나가면 펼친 목록을 닫는다(그 뒤 Esc가 포커스를 되가져가지 않게).
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(null);
      }}
    >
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
