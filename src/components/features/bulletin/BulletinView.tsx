import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";
import Markdown from "@/components/ui/Markdown";
import { fmtDate } from "@/components/features/news/shared";
import type { Bulletin } from "@/lib/content";
import { getBulletins } from "@/lib/content";
import { isEmbeddableMedia, mediaUrl } from "@/lib/media";
import { bulletinWeekKey } from "@/lib/legacy-redirect";

export function bulletinTitle(b: Bulletin): string {
  return b.title ?? `${fmtDate(b.date)} 주보`;
}

/**
 * One bulletin shown in place: the week's other PDFs, the PDF itself and the
 * notices. Used by the detail page and, for the newest bulletin, at the top of
 * /news/bulletin so 교회소식 opens straight onto this week's bulletin (as the
 * old site's weekly viewer did).
 */
export default function BulletinView({ bulletin: b }: { bulletin: Bulletin }) {
  const pdf = b.pdf ? mediaUrl(b.pdf) : null;
  // Embed only store keys and "/" site paths. Any https:// PDF gets a plain
  // link: an outside file may not be the PDF its name says.
  const embed = b.pdf ? isEmbeddableMedia(b.pdf) : false;
  const title = bulletinTitle(b);
  // Some weeks have several PDFs (often with the same title) and one old
  // weekly link; each page lists the whole week so none is a dead end. Grouped
  // by the old week (the key the redirect uses), else by date for new ones.
  const key = bulletinWeekKey(b);
  const week = getBulletins()
    .filter((x) => (key ? bulletinWeekKey(x) === key : !bulletinWeekKey(x) && x.date === b.date))
    .sort((x, y) => x.id.localeCompare(y.id));

  return (
    <>
        {week.length > 1 && (
          <nav aria-label="이 주의 주보" className="mt-6">
            <p className="text-sm" style={{ color: "var(--color-dark-soft)" }}>
              이 주에는 주보가 {week.length}개 있습니다.
            </p>
            <ul className="flex flex-wrap gap-2 mt-2">
              {week.map((w, i) => {
                const current = w.id === b.id;
                return (
                  <li key={w.id}>
                    <Link
                      href={`/news/bulletin/${w.id}`}
                      aria-current={current ? "page" : undefined}
                      className="inline-block px-4 py-1.5 text-sm font-semibold"
                      style={
                        current
                          ? { backgroundColor: "var(--color-primary)", color: "var(--color-white)" }
                          : { border: "1px solid var(--color-primary)", color: "var(--color-primary)" }
                      }
                    >
                      주보 {i + 1}
                      {w.title && w.title !== title && <span className="font-normal"> · {w.title}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        {pdf && embed ? (
          <>
            <a
              href={pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 text-sm font-semibold"
              style={{ backgroundColor: "var(--color-primary)", color: "var(--color-white)" }}
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              PDF 열기·내려받기
              <span className="sr-only">(새 창)</span>
            </a>
            <iframe
              // 쪽 목록을 닫고 폭에 맞춰 크게 보이게 (브라우저 PDF 보기 옵션)
              src={`${pdf}#view=FitH&navpanes=0`}
              title={`${title} PDF 미리보기`}
              loading="lazy"
              // 1200px 이상: 옆 메뉴(200px + 간격 48px) 아래 빈자리까지 왼쪽으로 넓힌다. 옆 메뉴 끝(상세 페이지 기준)과 겹치지 않게 위 간격을 늘림. 교회소식 하위 메뉴가 늘면 다시 확인
              className="mt-6 w-full rounded-xl border-0 bg-white desk:mt-12 desk:-ml-[248px] desk:w-[calc(100%+248px)]"
              style={{ height: "90vh", minHeight: "640px", border: "1px solid rgba(43,58,140,0.1)" }}
            />
          </>
        ) : pdf ? (
          <a
            href={pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 text-sm font-semibold"
            style={{ backgroundColor: "var(--color-primary)", color: "var(--color-white)" }}
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            PDF 열기
            <span className="sr-only">(새 창)</span>
          </a>
        ) : (
          <p className="mt-6 text-sm" style={{ color: "var(--color-dark-soft)" }}>
            이 주보의 PDF는 아직 등록되지 않았습니다.
          </p>
        )}

        {b.body && (
          <section className="mt-10" aria-label="광고">
            <Markdown>{b.body}</Markdown>
          </section>
        )}
    </>
  );
}
