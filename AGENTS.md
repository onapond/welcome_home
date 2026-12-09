# AGENTS.md — 청파중앙교회 홈페이지 (welcome_home)

Codex 자동 PR 검토가 이 파일을 읽는다. 이 파일은 저장소 관리자(onapond)만 고친다.
프로젝트 전체 규칙은 `CLAUDE.md`, 디자인 · 운영 세부 규칙은 `docs/검토규칙.md`에 있다.

## Code Review Rules

검토 결과는 한국어로 쓴다. 검토만 한다 — 코드를 고치거나 커밋 · push하지 않는다.

### 반드시 짚는다 (P0)
- 이 PR이 `AGENTS.md`를 바꾸거나 지우면 — 검토 기준을 흔드는 변경이다. 관리자 PR이 아니면 병합하지 말라고 적는다.
- 검사 · 배포 · 로그인 장치를 바꾸는 변경: `.github/` · `.githooks/` · `.claude/` · `scripts/` · `next.config.ts` · `vercel.json` · `src/app/api/` · `src/lib/cms-auth.ts` · `public/admin/` · `package.json` · `package-lock.json`.
- 비밀값 · 토큰 · 키가 코드나 파일에 들어간 것, `process.env` 값을 화면 · 응답 · 로그로 내보내는 코드.
- 방문자 정보(폼 입력 · 쿠키 · 토큰)를 이 사이트와 Resend 메일 밖의 주소로 보내는 코드, 새 외부 스크립트 · iframe 출처.
- 새 npm 패키지 추가 (`CLAUDE.md` · `docs/developer-guide.md` 「하지 않는 것」).

### 짚는다 (P1)
- 빌드 · 타입 오류가 날 코드, 휴대폰 폭(390px)에서 깨질 레이아웃.
- 디자인 규칙 위반: 이모지 · 유니코드 아이콘 기호, Lucide 밖 아이콘, 브랜드 색 토큰 밖 색, G마켓 산스(`Chungpa Sans`) 밖 글꼴, `next/image` 대신 `<img>`, 영어 화면 문구 (`docs/검토규칙.md` ①~⑦).
- `globals.css`의 요소 선택자를 레이어(`@layer base` · `@layer components`) 밖에 둔 것 (`docs/검토규칙.md` ⑫).
- 사이트 주소 하드코딩 — `src/lib/site.ts`의 `SITE_URL`만 쓴다 (⑧).
- 한 PR에 글 · 사진(`content/` · `public/images/` · `public/bulletins/`) 변경과 코드 변경이 섞인 것.
