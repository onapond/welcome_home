/**
 * 하위 페이지 본문 맨 위의 제목 — 옛 사이트(웹처치)처럼 남색 큰 글씨, 왼쪽 정렬.
 * 구름 띠 · 경로 막대 · 옆 메뉴는 공통 틀(layout/SubFrame)이 그린다.
 */
export default function PageTitle({ title, lines }: { title: string; lines?: readonly string[] }) {
  return (
    <header className="page-wrap mb-8 desk:mb-10">
      <h1 className="text-[28px] font-semibold leading-tight text-primary desk:text-4xl">{title}</h1>
      {lines && lines.length > 0 && (
        <p className="mt-3 text-[15px] leading-relaxed text-dark-soft desk:text-base">
          {lines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </p>
      )}
    </header>
  );
}
