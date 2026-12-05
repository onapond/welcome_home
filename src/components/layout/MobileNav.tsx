"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import NavLink from "./NavLink";
import { usePathname } from "next/navigation";
import { ChevronDown, X } from "lucide-react";
import { NAV_ITEMS, navLocate, type DetailLists } from "@/lib/nav";
import { useLocationHash } from "@/lib/use-location-hash";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  /** 닫힐 때 포커스를 돌려줄 요소(머리글의 메뉴 열기 버튼) */
  returnFocusRef: RefObject<HTMLElement | null>;
  /** 상세 글의 소속 목록(SubFrame과 같은 값 — 경로 막대와 같은 메뉴를 펼친다) */
  detailLists: DetailLists;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
/** 데스크톱 메뉴가 펼쳐지는 폭(Header의 desk = 1200px). 이 폭이 되면 열린 서랍을 닫는다. */
const DESKTOP_QUERY = "(min-width: 1200px)";

/**
 * 옛 사이트(웹처치)와 같은 서랍 메뉴: 오른쪽에서 나오는 파란 판, 주 메뉴를 누르면
 * 하위 메뉴가 펼쳐진다(한 번에 하나). 닫기 단추는 서랍 왼쪽 바깥 위에 붙는다.
 */
export default function MobileNav({ isOpen, onClose, returnFocusRef, detailLists }: MobileNavProps) {
  const pathname = usePathname();
  const hash = useLocationHash();
  const url = pathname + hash;
  // 펼친 주 메뉴. 고르기 전에는 지금 페이지가 속한 메뉴가 펼쳐져 있다.
  // 주소 · 책갈피가 바뀌면(뒤로 가기로 같은 주소에 돌아와도) 고른 것을 버린다.
  const [picked, setPicked] = useState<string | null | undefined>(undefined);
  const [pickedAt, setPickedAt] = useState(url);
  if (pickedAt !== url) {
    setPickedAt(url);
    setPicked(undefined);
  }
  const expanded = picked !== undefined ? picked : (navLocate(pathname, { hash, detailLists })?.section.label ?? null);
  const drawerRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  // 메뉴 항목을 골라 닫을 때는 메뉴 열기 버튼(화면 맨 위)으로 포커스를 돌리지 않는다 — 고른 곳에 머문다.
  const skipReturnFocus = useRef(false);
  // 같은 페이지 책갈피(/about → #staff)를 고르면, 서랍이 닫히고 스크롤 잠금이 풀린 뒤 그 자리로 옮긴다
  // (잠긴 동안 브라우저의 책갈피 이동은 스크롤되지 않을 수 있다).
  const pendingAnchor = useRef<string | null>(null);
  // 부모가 매 렌더마다 새 onClose를 넘겨도 아래 효과가 다시 돌지 않도록 ref로 들고 있는다.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // 열림: 포커스를 서랍 안으로 옮기고, Tab을 서랍 안에 가두고, Esc로 닫고, 배경 스크롤 · 배경 화면을 막는다.
  // 닫힘: 메뉴 열기 버튼으로 포커스를 돌려준다.
  useEffect(() => {
    if (!isOpen) {
      if (wasOpen.current && !skipReturnFocus.current) returnFocusRef.current?.focus();
      wasOpen.current = false;
      skipReturnFocus.current = false;
      const anchor = pendingAnchor.current && document.getElementById(pendingAnchor.current);
      pendingAnchor.current = null;
      if (anchor) {
        anchor.scrollIntoView();
        // 다음 Tab이 그 구역에서 시작하도록 포커스도 옮긴다(화면은 움직이지 않게)
        if (!anchor.hasAttribute("tabindex")) anchor.setAttribute("tabindex", "-1");
        anchor.focus({ preventScroll: true });
      }
      return;
    }
    wasOpen.current = true;
    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // 열린 동안 휴대폰 아래 고정 버튼을 감춘다 (globals.css)
    document.documentElement.setAttribute("data-mobile-nav-open", "");
    // 서랍 뒤 화면(머리글 밖의 본문 · 바닥글 등)은 키보드 · 스크린리더가 닿지 않게 막는다.
    const drawer = drawerRef.current;
    const background = Array.from(document.body.children).filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement &&
        !el.inert &&
        !el.hasAttribute("data-mobile-nav-backdrop") && // 눌러서 닫는 판은 살려 둔다
        !(drawer && el.contains(drawer)),
    );
    background.forEach((el) => {
      el.inert = true;
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !drawerRef.current) return;
      // 접힌 하위 목록(hidden) 안의 링크는 Tab이 가지 않으므로 순환 대상에서 뺀다.
      const items = Array.from(drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => !el.closest("[hidden]"),
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const inside = active instanceof Node && drawerRef.current.contains(active);
      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onViewport = (e: MediaQueryListEvent) => {
      if (e.matches) onCloseRef.current();
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onViewport);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onViewport);
      document.body.style.overflow = previousOverflow;
      document.documentElement.removeAttribute("data-mobile-nav-open");
      background.forEach((el) => {
        el.inert = false;
      });
    };
  }, [isOpen, returnFocusRef]);

  // 주소가 바뀌면(뒤로 가기 포함) 열린 서랍을 닫는다 — 배경 막기 · 스크롤 잠금도 함께 풀린다.
  useEffect(() => {
    if (!wasOpen.current) return;
    skipReturnFocus.current = true;
    onCloseRef.current();
  }, [url]);

  /*
    열림/닫힘을 CSS transform 전환으로 처리한다. 항상 마운트해 두고 화면 밖으로
    밀어두므로, 닫는 애니메이션도 자연스럽게 재생된다.
    닫힌 동안에는 inert로 키보드·스크린리더 접근을 막는다.
  */
  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/50 transition-opacity duration-200 desk:hidden"
        style={{
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
        }}
        onClick={onClose}
        aria-hidden="true"
        data-mobile-nav-backdrop=""
      />

      {/* Drawer */}
      <nav
        id="mobile-nav"
        ref={drawerRef}
        className="fixed top-0 right-0 z-50 h-full w-[70%] max-w-sm bg-bar transition-transform duration-300 ease-in-out desk:hidden"
        // 닫기 단추(50px)가 서랍 왼쪽 바깥에 붙어 있으므로, 닫힐 때 그만큼 더 민다.
        style={{ transform: isOpen ? "translateX(0)" : "translateX(calc(100% + 50px))" }}
        aria-label="모바일 메뉴"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="메뉴 닫기"
          className="absolute right-full top-0 flex h-[50px] w-[50px] items-center justify-center bg-bar text-white"
        >
          <X className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
        </button>

        <ul className="h-full overflow-y-auto px-5 pb-10 pt-4">
          {NAV_ITEMS.map((item, i) => {
            const open = expanded === item.label;
            const panelId = `mobile-nav-sub-${i}`;
            return (
              <li key={item.label} className="border-b border-white/70">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setPicked(open ? null : item.label)}
                  className="flex w-full items-center justify-between pb-3 pt-4 text-left text-[22px] font-semibold text-[#eeeeee]"
                >
                  {item.label}
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </button>
                <ul id={panelId} hidden={!open} className="pb-3">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <NavLink
                        href={child.href}
                        onClick={(e) => {
                          // 새 탭 · 새 창으로 여는 조작이면 이 탭의 서랍은 그대로 둔다
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                          const [path, id] = child.href.split("#");
                          if (id && path === pathname) pendingAnchor.current = id;
                          skipReturnFocus.current = true;
                          onClose();
                        }}
                        className="block py-2 pl-2 text-[17px] font-medium text-white/80 hover:text-white"
                      >
                        {child.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
