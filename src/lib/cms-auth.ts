// ──────────────────────────────────────────
// 관리 화면(/admin, Sveltia CMS)의 GitHub 로그인
// ──────────────────────────────────────────
//
// 공식 인증 서버(github.com/sveltia/sveltia-cms-auth)와 같은 주고받기를 이 사이트의
// /api/cms/auth · /api/cms/callback 에서 한다. 로그인은 GitHub App으로 —
// 권한은 이 저장소의 Contents · Pull requests 쓰기뿐이고, 토큰은 8시간마다 갱신된다.
//
// 흐름: 관리 화면이 새 창으로 /api/cms/auth 를 연다 → GitHub 로그인 화면 →
// /api/cms/callback 이 code를 토큰으로 바꾸고, 그 창이 관리 화면(opener)에
// "authorizing:github" 신호를 보낸다 → 관리 화면이 같은 신호로 답하면, 답한 쪽 주소가
// 믿는 주소일 때만 토큰을 그 주소로 보낸다.

import { SITE_URL } from "@/lib/site";

export const PROVIDER = "github";
/** 로그인 시작과 돌아오기 사이에 위조 요청을 막는 값(10분). */
export const STATE_COOKIE = "cms-oauth-state";
export const STATE_MAX_AGE = 600;

export function cmsClient(): { id: string; secret: string } | null {
  const id = process.env.CMS_GITHUB_CLIENT_ID?.trim();
  const secret = process.env.CMS_GITHUB_CLIENT_SECRET?.trim();
  return id && secret ? { id, secret } : null;
}

/** 토큰을 받아도 되는 관리 화면 주소 — 운영 주소(www · 맨 도메인), 개발 중에는 localhost. */
export function isTrustedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  let url: URL;
  try {
    url = new URL(origin);
  } catch {
    return false;
  }
  if (url.origin !== origin) return false;
  const site = new URL(SITE_URL);
  const apex = site.hostname.replace(/^www\./, "");
  if (url.protocol === "https:" && (url.hostname === apex || url.hostname === `www.${apex}`)) {
    return url.port === "";
  }
  return process.env.NODE_ENV !== "production" && url.protocol === "http:" && url.hostname === "localhost";
}

/** GitHub의 토큰 교환(처음 받기 · 갱신). 실패하면 null. */
export async function requestToken(params: Record<string, string>): Promise<Record<string, unknown> | null> {
  const client = cmsClient();
  if (!client) return null;
  try {
    const res = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ ...params, client_id: client.id, client_secret: client.secret }),
      cache: "no-store",
    });
    const data: unknown = await res.json();
    return data && typeof data === "object" ? (data as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

// <script> 안에 넣는 값 — "</script>"로 끊기지 않게 < 를 바꾼다.
const serialize = (value: unknown) => JSON.stringify(value ?? null).replaceAll("<", "\\u003c");

/**
 * 로그인 창이 관리 화면에 결과를 넘기는 HTML. 토큰은 신호에 답한 쪽이 믿는 주소일 때만 보낸다
 * (오류 문구에는 비밀이 없어 아무 주소에나 보낸다). 브라우저가 이 주소를 직접 검사하므로,
 * 다른 사이트가 이 창을 열어도 토큰을 받을 수 없다.
 */
export function popupResponse(
  result: { token: string; refreshToken?: string } | { error: string; errorCode: string },
  trustedOrigins: string[],
): Response {
  const ok = "token" in result;
  const content = ok
    ? { provider: PROVIDER, token: result.token, refreshToken: result.refreshToken }
    : { provider: PROVIDER, error: result.error, errorCode: result.errorCode };
  const handshake = `authorizing:${PROVIDER}`;
  const message = `authorization:${PROVIDER}:${ok ? "success" : "error"}:${JSON.stringify(content)}`;
  const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>로그인</title></head><body><p>${
    ok ? "로그인했습니다. 이 창은 곧 닫힙니다." : "로그인하지 못했습니다. 이 창을 닫고 다시 시도해 주세요."
  }</p><script>
(() => {
  const trusted = ${serialize(trustedOrigins)};
  const hasToken = ${serialize(ok)};
  const handshake = ${serialize(handshake)};
  const message = ${serialize(message)};
  window.addEventListener("message", ({ data, origin }) => {
    if (data !== handshake) return;
    if (hasToken && !trusted.includes(origin)) return;
    window.opener?.postMessage(message, origin);
  });
  window.opener?.postMessage(handshake, "*");
})();
</script></body></html>`;
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Set-Cookie": `${STATE_COOKIE}=; HttpOnly; Secure; SameSite=Lax; Path=/api/cms; Max-Age=0`,
    },
  });
}

/** 지금 요청이 들어온 주소를 기준으로, 토큰을 받아도 되는 관리 화면 주소 목록. */
export function trustedOriginsFor(request: Request): string[] {
  const own = new URL(request.url).origin;
  const site = new URL(SITE_URL);
  const apex = site.hostname.replace(/^www\./, "");
  return [own, `https://${apex}`, `https://www.${apex}`].filter(
    (o, i, all) => all.indexOf(o) === i && isTrustedOrigin(o),
  );
}
