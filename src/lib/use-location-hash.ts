import { useSyncExternalStore } from "react";

// 주소의 책갈피(#giving 등). 같은 페이지로 가는 메뉴는 브라우저 기본 링크(NavLink)라 hashchange가 난다.
// 다른 페이지로 가는 Next 링크는 경로가 바뀌어 다시 그려질 때 함께 읽힌다.
function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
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
