import { useSyncExternalStore } from "react";

// 주소의 책갈피(#giving 등). Next의 Link로 같은 페이지 안을 옮길 때는 hashchange가 나지 않으므로
// 링크를 누른 뒤에도 다시 읽는다(라우터가 주소를 바꾼 다음 — 바로 한 번, 조금 뒤 한 번).
function subscribe(onChange: () => void) {
  const timers: number[] = [];
  const later = () => {
    timers.push(window.setTimeout(onChange, 0), window.setTimeout(onChange, 150));
  };
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", later);
  document.addEventListener("click", later, true);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", later);
    document.removeEventListener("click", later, true);
    timers.forEach((t) => window.clearTimeout(t));
  };
}

/** 지금 주소의 책갈피("#giving" · 없으면 ""). 서버 HTML과 첫 렌더는 ""이다. */
export function useLocationHash(): string {
  return useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => "",
  );
}
