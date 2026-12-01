"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { useSite } from "./SiteProvider";

const noSubscribe = () => () => {};

/**
 * 저작권 표기의 연도. 서버 HTML과 첫 클라이언트 렌더는 빌드한 해(buildYear)를 쓰고,
 * 그 뒤에는 방문자 시계의 올해로 바뀐다 — 해가 바뀐 뒤 다시 빌드하지 않아도 맞는다.
 */
function useCurrentYear(buildYear: number): number {
  return useSyncExternalStore(
    noSubscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
}

/** 옛 사이트(웹처치)와 같은 바닥글: 윗선 하나, 가운데 정렬 회색 글 두 줄, 테두리 단추. */
export default function Footer({ buildYear }: { buildYear: number }) {
  const site = useSite();
  const year = useCurrentYear(buildYear);

  return (
    <footer className="border-t border-[#cccccc] px-4 py-8 text-center text-[13px] font-medium text-[#727272] desk:text-sm">
      <address className="not-italic">
        <span className="inline-block">{site.address}</span>{" "}
        <span className="inline-block">
          TEL. <a href={site.phoneHref}>{site.phone}</a>
        </span>{" "}
        {site.email && (
          <span className="inline-block">
            E-mail. <a href={`mailto:${site.email}`}>{site.email}</a>
          </span>
        )}
      </address>
      <p className="mt-1">
        Copyright © {year} {site.name}. All rights reserved.
      </p>
      <ul className="mt-4 flex justify-center gap-2">
        <li>
          <Link href="/privacy" className="box-link min-h-0 border-[#8d8d8d] px-2.5 pb-0.5 pt-1 text-[13px] text-[#727272]">
            개인정보처리방침
          </Link>
        </li>
        <li>
          <Link href="/contact" className="box-link min-h-0 border-[#8d8d8d] px-2.5 pb-0.5 pt-1 text-[13px] text-[#727272]">
            문의하기
          </Link>
        </li>
      </ul>
    </footer>
  );
}
