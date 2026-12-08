import { NextResponse } from "next/server";
import {
  PROVIDER,
  STATE_COOKIE,
  STATE_MAX_AGE,
  cmsClient,
  isTrustedOrigin,
  popupResponse,
  requestToken,
  trustedOriginsFor,
} from "@/lib/cms-auth";

// GET: 관리 화면의 「GitHub로 로그인」 창 — GitHub 로그인 화면으로 보낸다.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const trusted = trustedOriginsFor(request);
  if (url.searchParams.get("provider") !== PROVIDER) {
    return popupResponse({ error: "GitHub 로그인만 쓸 수 있습니다.", errorCode: "UNSUPPORTED_BACKEND" }, trusted);
  }
  const client = cmsClient();
  if (!client) {
    return popupResponse({ error: "로그인 설정이 아직 없습니다. 개발자에게 알려 주세요.", errorCode: "MISCONFIGURED_CLIENT" }, trusted);
  }
  const state = crypto.randomUUID().replaceAll("-", "");
  const params = new URLSearchParams({
    client_id: client.id,
    redirect_uri: `${url.origin}/api/cms/callback`,
    state,
  });
  const res = NextResponse.redirect(`https://github.com/login/oauth/authorize?${params}`, 302);
  res.headers.set(
    "Set-Cookie",
    `${STATE_COOKIE}=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api/cms; Max-Age=${STATE_MAX_AGE}`,
  );
  res.headers.set("Cache-Control", "no-store");
  return res;
}

// POST: 관리 화면이 만료된 토큰을 갱신한다({ grant_type: "refresh_token", refresh_token }).
export async function POST(request: Request) {
  const noStore = { "Cache-Control": "no-store" };
  if (!isTrustedOrigin(request.headers.get("Origin"))) {
    return NextResponse.json({ error: "unsupported_domain" }, { status: 403, headers: noStore });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    body = null;
  }
  const { grant_type, refresh_token } = (body ?? {}) as Record<string, unknown>;
  if (grant_type !== "refresh_token" || typeof refresh_token !== "string" || !refresh_token) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400, headers: noStore });
  }
  if (!cmsClient()) {
    return NextResponse.json({ error: "misconfigured_client" }, { status: 500, headers: noStore });
  }
  const result = await requestToken({ grant_type, refresh_token });
  if (!result) {
    return NextResponse.json({ error: "token_request_failed" }, { status: 502, headers: noStore });
  }
  return NextResponse.json(result, { status: result.error ? 400 : 200, headers: noStore });
}
