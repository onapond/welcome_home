# 2026-12-07 검토 반영 재판정 요청 (Codex)

## 범위
- 커밋 `b67b807` 하나 (`git show b67b807`, 기준 `90d8d7d`). 브랜치 `fix/review-1207`.
- 원래 지적: `docs/reviews/2026-12-07-reviewer.md`(기준 축 · 설계서 축).
- 사용자 결정(12/7): 「화면 그대로 · 정리만」 — 화면이 바뀌는 지적(지도 두 번 · 슬라이더 잘림 · 다음 예배 표시 등)은 이번 범위가 아니다.

## 볼 기준
1. 이번에 고친 지적이 실제로 고쳐졌나: ③ 색 토큰 · ⑫ 레이어(「더 보기」 `px-10`) · ⑥ 화면낭독기 문구 · 상세 페이지 목록 이름(`navLocate`) · 308→307 · 클라이언트 중복 넘김 삭제 · 공유 그림 · 앱 · 메일 색 · `font-display`(700만 block) · 안 쓰는 명조 웹글꼴 삭제 · `onDark` 삭제 · 검토규칙 ⑥ ⑫ 문구.
2. **화면이 바뀐 곳이 없나** — 특히 `src/app/globals.css`에서 `@layer components`로 옮긴 규칙(`.menu-box` · `.gnb` · `.gnb-sub` · `.box-link`)이 이제 Tailwind 유틸리티에 져서 모양이 달라지는 요소가 없는지(그 클래스를 쓰는 모든 JSX의 유틸리티와 겹치는 속성), 주 메뉴 이름의 「하위 목록 안에서도 하늘색」(`group-hover` · `group-focus-within`)이 예전 CSS(`.gnb > ul > li:hover > a`)와 같은 조건에서 켜지는지.
3. 지운 명조 글꼴(`public/fonts/noto-serif-kr` · `src/app/fonts/noto-serif-kr.*` · `scripts/fonts/fetch-noto-serif-kr.mjs`)을 가리키는 곳이 남지 않았나. 공유 그림(`src/app/opengraph-image.tsx`)은 `src/assets/og`의 다른 글꼴을 쓰므로 영향 없어야 한다.
4. `docs/검토규칙.md` 전체 규칙으로 이 커밋이 새로 어긴 것.

## 결과
- 결과 파일 하나만 쓴다: `docs/reviews/2026-12-07-review-fix-codex.md`
- 첫 줄에 판정: 「통과」 또는 「고칠 것 있음」. 지적마다 `파일:줄` · 근거 · 재현.
- 제품 코드 · 커밋 · push · `.env` · 외부 서비스 쓰기 금지. `npm run build` 등 `.next`를 건드리는 명령 금지(이미 빌드해 둔 서버가 3010에서 돈다 — 필요하면 `curl http://127.0.0.1:3010/...`로 읽기만).

## 2차 (1차 결과 `docs/reviews/2026-12-07-review-fix-codex.md` 「고칠 것 있음」 3건 반영 후)
- 범위: 커밋 `b67b807` + 그 다음 커밋 하나(`git show HEAD`).
- 볼 것: 1차 지적 1~3이 고쳐졌나(특히 1 — `Header.tsx` 주 메뉴 이름이 `[li:hover>&]` · `[li:focus-within>&]` 임의 변형으로 바뀜. 생성 CSS가 `@media (hover:hover)` 밖인지, 넓은 터치 화면 · 마우스 · 키보드에서 예전 `.gnb > ul > li:hover > a`와 같은 조건에 켜지는지), 이 커밋이 새로 어긴 것.
- 결과는 같은 파일 `docs/reviews/2026-12-07-review-fix-codex.md` 맨 위에 「## 2차」 절로 덧붙인다(1차 내용은 그대로 둔다). 첫 줄 판정 「통과」 또는 「고칠 것 있음」. 3010 서버는 새 빌드로 다시 띄워 둠.

## 3차 (2차 남은 지적 3 — `docs/검토규칙.md` 범위 밖 항목 반영 후)
- 범위: `git show HEAD` 하나(문서만).
- 볼 것: `docs/검토규칙.md`의 ⑨와 「범위 밖」 항목이 이제 같은 경계(Vercel 도메인 추가 · Cloudflare DNS 준비는 허용, 후이즈 네임서버 전환은 교회 관리자)인지, `HANDOFF.md` 21 · 30행 기록과 어긋나는 곳이 남았는지.
- 결과는 같은 파일 `docs/reviews/2026-12-07-review-fix-codex.md` 맨 위에 「## 3차」 절로 덧붙인다(앞 내용은 그대로). 첫 줄 판정 「통과」 또는 「고칠 것 있음」. 짧게.
