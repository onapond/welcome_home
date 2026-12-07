import type { CSSProperties, ReactNode } from "react";
import { Inbox } from "lucide-react";

/** "YYYY-MM-DD" -> "YYYY.MM.DD" (string based, no timezone surprises) */
export function fmtDate(d: string): string {
  return d.replace(/-/g, ".");
}

/** First ~120 characters of a Markdown body as plain text (page descriptions). */
export function plainExcerpt(md: string): string {
  return md.replace(/[#>*_`\[\]()!-]/g, "").replace(/\s+/g, " ").trim().slice(0, 120);
}

export function EmptyState({ message, children }: { message: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
      <Inbox className="w-8 h-8" style={{ color: "rgba(43,58,140,0.25)" }} strokeWidth={1.5} aria-hidden="true" />
      <p className="text-sm" style={{ color: "var(--color-dark-soft)" }}>
        {message}
      </p>
      {children}
    </div>
  );
}

/** Filter chip: the site's square box — navy fill when picked (globals.css .box-link). */
export function chipStyle(active: boolean): CSSProperties {
  return {
    minHeight: "2.25rem",
    padding: "0.375rem 1rem 0.25rem",
    fontSize: "0.875rem",
    fontWeight: 500,
    cursor: "pointer",
    backgroundColor: active ? "var(--color-primary)" : "var(--color-white)",
    color: active ? "var(--color-white)" : "var(--color-dark)",
    border: `1px solid ${active ? "var(--color-primary)" : "var(--color-line-strong)"}`,
  };
}

export function MoreButton({ shown, total, onClick }: { shown: number; total: number; onClick: () => void }) {
  if (shown >= total) return null;
  return (
    <div className="flex justify-center mt-10">
      <button type="button" onClick={onClick} className="box-link px-10">
        더 보기 ({shown}/{total})
      </button>
    </div>
  );
}

export const CARD_BORDER = "1px solid rgba(43,58,140,0.07)";
