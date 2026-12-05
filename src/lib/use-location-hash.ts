import { useSyncExternalStore } from "react";

type NavigationLike = EventTarget;

// 주소의 책갈피(#giving 등). Next의 Link로 같은 페이지 안을 옮길 때는 hashchange가 나지 않는다.
// 주소 변경(pushState 포함)을 알려 주는 Navigation API가 있으면 그것으로 듣고,
// 없는 브라우저에서는 링크를 누른 뒤 다시 읽는다(바로 한 번, 조금 뒤 한 번 — 앞 클릭의 예약은 지운다).
function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  const navigation = (window as Window & { navigation?: NavigationLike }).navigation;
  if (navigation) {
    navigation.addEventListener("currententrychange", onChange);
    return () => {
      window.removeEventListener("hashchange", onChange);
      window.removeEventListener("popstate", onChange);
      navigation.removeEventListener("currententrychange", onChange);
    };
  }
  let timers: number[] = [];
  const later = () => {
    timers.forEach((t) => window.clearTimeout(t));
    timers = [window.setTimeout(onChange, 0), window.setTimeout(onChange, 150)];
  };
  document.addEventListener("click", later, true);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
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
