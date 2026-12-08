import { STATE_COOKIE, popupResponse, requestToken, trustedOriginsFor } from "@/lib/cms-auth";

// GitHub 로그인에서 돌아오는 곳 — code를 토큰으로 바꿔 관리 화면에 넘긴다.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const trusted = trustedOriginsFor(request);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = request.headers
    .get("Cookie")
    ?.split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${STATE_COOKIE}=`))
    ?.slice(STATE_COOKIE.length + 1);

  if (!code || !state) {
    return popupResponse({ error: "GitHub에서 로그인 확인을 받지 못했습니다.", errorCode: "AUTH_CODE_REQUEST_FAILED" }, trusted);
  }
  if (!cookie || cookie !== state) {
    return popupResponse({ error: "로그인 시간이 지났거나 다른 창에서 시작했습니다. 다시 시도해 주세요.", errorCode: "CSRF_DETECTED" }, trusted);
  }
  const result = await requestToken({ code, redirect_uri: `${url.origin}/api/cms/callback` });
  const token = typeof result?.access_token === "string" ? result.access_token : "";
  if (!token) {
    return popupResponse({ error: "GitHub에서 로그인 토큰을 받지 못했습니다. 다시 시도해 주세요.", errorCode: "TOKEN_REQUEST_FAILED" }, trusted);
  }
  const refreshToken = typeof result?.refresh_token === "string" ? result.refresh_token : undefined;
  return popupResponse({ token, refreshToken }, trusted);
}
