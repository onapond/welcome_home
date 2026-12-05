"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * 처음 들어온 주소에 책갈피가 있었다면 그 경로(/about#history로 들어왔으면 "/about").
 * Next는 첫 주소를 책갈피째 기억했다가, 나중에 그 경로로 Link 이동할 때 책갈피를 겹쳐 붙인다
 * (/about#history → 공동체 → 「섬기는 분들」 = /about#history#staff). 그 경로로 가는 링크는 기본 링크로 그린다.
 */
const INITIAL_HASHED_PATH = typeof window !== "undefined" && window.location.hash ? window.location.pathname : null;

/**
 * 메뉴 링크. 지금 페이지와 경로가 같은 곳(/about → /about#history 등)과 위의 경로는 브라우저 기본 링크로 그린다.
 * 같은 페이지 기본 링크는 hashchange를 내므로 머리 띠 · 경로 막대가 따라 바뀐다(lib/use-location-hash.ts).
 */
export default function NavLink({ href, ...rest }: ComponentProps<"a"> & { href: string }) {
  const pathname = usePathname();
  const path = href.split("#")[0];
  if (path === pathname || path === INITIAL_HASHED_PATH) return <a href={href} {...rest} />;
  return <Link href={href} {...rest} />;
}
