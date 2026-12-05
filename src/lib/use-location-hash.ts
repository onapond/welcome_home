import { useSyncExternalStore } from "react";

// 주소의 책갈피(#giving 등)를 모든 부품이 하나의 구독으로 함께 읽는다.
// Next의 Link로 같은 페이지 안을 옮길 때는 hashchange가 나지 않고 history.pushState만 불린다 —
// 그래서 history.pushState · replaceState를 한 번 감싸 주소가 바뀐 직후 알린다(늦게 바뀌어도 놓치지 않는다).
const listeners = new Set<() => void>();
let installed = false;

function notify() {
  listeners.forEach((listener) => listener());
}

function install() {
  if (installed) return;
  installed = true;
  window.addEventListener("hashchange", notify);
  window.addEventListener("popstate", notify);
  for (const method of ["pushState", "replaceState"] as const) {
    const original = window.history[method];
    window.history[method] = function (this: History, ...args: Parameters<History["pushState"]>) {
      original.apply(this, args);
      notify();
    };
  }
}

function subscribe(onChange: () => void) {
  install();
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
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
