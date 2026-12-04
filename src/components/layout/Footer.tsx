"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Instagram, Youtube } from "lucide-react";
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

/**
 * 남색 바닥글(벧엘교회 구성 참고, 12/4 교회 선택 6번 · 색은 사이트 남색에 맞춤):
 * 왼쪽에 교회 이름 · 주소 · 전화 · SNS, 오른쪽에 지도, 맨 아래 저작권 줄.
 */
export default function Footer({ buildYear }: { buildYear: number }) {
  const site = useSite();
  const year = useCurrentYear(buildYear);
  const sns = [
    { href: site.youtube, label: "유튜브", Icon: Youtube },
    { href: site.instagram, label: "청년부 인스타그램", Icon: Instagram },
  ].filter((s): s is { href: string; label: string; Icon: typeof Youtube } => Boolean(s.href));

  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-4 py-10 md:grid-cols-[1fr_1.5fr] md:items-center md:gap-12 md:py-12">
        <div>
          <p className="text-2xl font-bold">{site.name}</p>
          <address className="mt-4 space-y-0.5 text-sm not-italic leading-relaxed text-white/85">
            <p>{site.address}</p>
            <p>
              TEL : <a href={site.phoneHref}>{site.phone}</a>
            </p>
            {site.fax && <p>FAX : {site.fax}</p>}
            {site.email && (
              <p>
                E-mail : <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            )}
          </address>
          <ul className="mt-5 flex items-center gap-3 text-[13px] text-white/85">
            <li>
              <Link href="/privacy" className="hover:text-white">
                개인정보처리방침
              </Link>
            </li>
            <li aria-hidden="true" className="text-white/40">
              |
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                문의하기
              </Link>
            </li>
          </ul>
          {sns.length > 0 && (
            <ul className="mt-5 flex gap-2.5">
              {sns.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <iframe
          src={site.mapEmbedUrl}
          title={`${site.name} 위치 지도`}
          className="block h-64 w-full border-0 bg-white/5 md:h-[300px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="border-t border-white/15 px-4 py-6 text-center text-xs leading-relaxed text-white/60">
        <p>
          {site.denomination} {site.name}
        </p>
        <p>
          Copyright © {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
