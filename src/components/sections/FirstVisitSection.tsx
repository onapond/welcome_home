import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getHomePage, getVisitPage } from "@/lib/content/pages";
import { getIcon } from "@/lib/icons";

/**
 * 홈 「처음 오셨나요?」(벧엘교회 참고, 12/4 교회 선택 3번).
 * 왼쪽 안내 글은 home.yaml firstVisit, 오른쪽 단계는 새가족 페이지와 같은 visit.yaml steps를 쓴다.
 * 단계 그림은 사진 대신 아이콘이다(교회 사진이 생기면 바꾼다).
 */
export default function FirstVisitSection() {
  const { firstVisit } = getHomePage();
  const steps = getVisitPage().steps?.items ?? [];

  return (
    <section aria-labelledby="first-visit-title" className="mx-auto max-w-[1200px] px-4 py-12 md:py-16">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center">
        <div className="lg:w-[240px] lg:flex-none">
          <h2 id="first-visit-title" className="text-[26px] font-bold leading-tight text-dark">
            {firstVisit.title}
          </h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-dark-soft">{firstVisit.text}</p>
          <Link
            href={firstVisit.cta.href}
            className="mt-5 inline-flex items-center gap-2 bg-primary px-4 pb-1.5 pt-2 text-sm font-medium text-white hover:bg-primary-light"
          >
            {firstVisit.cta.label}
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {steps.length > 0 && (
          <ol className="grid flex-1 grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:flex lg:justify-between">
            {steps.map((step, i) => {
              const Icon = getIcon(step.icon);
              return (
                <li key={step.title} className="flex flex-col items-center text-center">
                  <span className="flex h-28 w-28 items-center justify-center rounded-full border-[6px] border-[#ececec] bg-bg-warm shadow-[0_4px_10px_rgb(0_0_0/0.12)] md:h-32 md:w-32">
                    <Icon className="h-10 w-10 text-primary" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="mt-4 text-sm font-bold text-dark">step{i + 1}</span>
                  <span className="mt-0.5 text-base text-dark">{step.title}</span>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
