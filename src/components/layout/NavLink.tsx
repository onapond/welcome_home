"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * 메뉴 링크. 지금 페이지와 경로가 같은 곳(/about → /about#history 등)은 브라우저 기본 링크로 그린다.
 * Next의 Link는 책갈피가 붙은 주소로 처음 들어온 페이지에서 같은 페이지 링크에 책갈피를 겹쳐 붙인다
 * (/about#history에서 「섬기는 분들」 → /about#history#staff). 기본 링크는 hashchange도 내므로
 * 머리 띠 · 경로 막대가 따라 바뀐다(lib/use-location-hash.ts).
 */
export default function NavLink({ href, ...rest }: ComponentProps<"a"> & { href: string }) {
  const pathname = usePathname();
  if (href.split("#")[0] === pathname) return <a href={href} {...rest} />;
  return <Link href={href} {...rest} />;
}
