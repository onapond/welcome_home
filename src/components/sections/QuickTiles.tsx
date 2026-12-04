import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getContactPage, getHomePage } from "@/lib/content/pages";

/**
 * 홈 바로가기 네모 칸(벧엘교회 참고, 12/4 교회 선택 4번). 회색 · 남색이 번갈아 나온다.
 * 칸 목록은 home.yaml quickLinks. giving: true인 칸에는 contact.yaml의 헌금 계좌를 함께 적는다.
 */
export default function QuickTiles() {
  const { quickLinks } = getHomePage();
  const giving = getContactPage().giving;

  return (
    <nav aria-label="바로가기" className="mx-auto max-w-[1200px] px-4 pb-12 md:pb-16">
      <ul className="grid grid-cols-2 lg:grid-cols-4">
        {quickLinks.map((tile, i) => {
          // 남색 칸: 2열(휴대폰 · 태블릿)에서는 바둑판, 4열(데스크톱)에서는 한 칸 걸러 — 색은 globals.css .quick-tile
          const darkNarrow = Math.floor(i / 2) % 2 !== i % 2;
          const darkWide = i % 2 === 1;
          return (
            <li key={tile.href}>
              <Link
                href={tile.href}
                data-dark-narrow={darkNarrow || undefined}
                data-dark-wide={darkWide || undefined}
                className="quick-tile group flex h-40 flex-col items-center justify-center gap-2 px-3 text-center md:h-[200px] lg:h-[240px]"
              >
                <span className="text-xl font-semibold md:text-[26px]">{tile.label}</span>
                {tile.giving && giving && (
                  <span className="quick-tile-sub text-xs md:text-sm">
                    {giving.bank} {giving.account}
                  </span>
                )}
                <span
                  className="quick-tile-arrow mt-3 flex h-8 w-8 items-center justify-center rounded-full transition-transform group-hover:translate-x-1 md:mt-6"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
