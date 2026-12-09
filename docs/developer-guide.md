# 협업 개발 안내 — 화면 · 기능을 직접 고칠 때 (2026-12-09)

글 · 사진 올리기를 넘어 **화면 · 메뉴 · 기능(코드)** 을 직접 고치려는 협업자(저장소 쓰기 권한 계정, 지금은 `fluent44`)를 위한 안내다. Claude Code가 이 문서를 읽고 그대로 따른다.

- 글 · 사진 · 주보만 올릴 때는 이 문서가 아니라 관리 화면(https://www.chungpa21.org/admin) 또는 `docs/worker-setup.md`를 쓴다.
- 코드는 **PR로 올리면 매일 오전 9시에 자동 검토**를 받는다. 모든 조건을 통과하면 그때 병합되어 홈페이지에 반영되고, 아니면 PR에 이유가 달린다. 그날 바로 반영해야 하면 개발자(onapond)에게 말한다.

## 한눈에 — 할 수 있는 것과 막혀 있는 것

| 하는 일 | 가능? | 이유 |
|---|---|---|
| 브랜치를 만들어 코드 고치기 · push | 된다 | 운영 사이트와 무관하다. push하면 Vercel 미리보기 주소가 생긴다 |
| PR 올리기 | 된다 | 검사 `check`(타입 · 린트 · 빌드)가 자동으로 돈다 |
| 코드 PR 병합 | 직접은 안 된다 | 범위 검사 `scope`가 실패해 개발자 권한으로만 병합된다(일부러 막은 것). 매일 오전 9시 자동 검토가 통과한 PR을 병합한다 |
| 글 · 사진만 바꾼 PR 병합 | 된다 | `content/` · `public/images/` · `public/bulletins/`만 바뀌면 `scope`가 통과한다 |
| main에 바로 push · 강제 push · 브랜치 지우기 | 안 된다 | main 보호 규칙 |
| 운영 비밀값(메일 키 · 로그인 키) 보기 | 안 된다 | 운영 환경에만 있고 미리보기 · GitHub Actions에는 없다 |

## 처음 한 번 — 설치

`docs/worker-setup.md`의 **1부 설치**를 그대로 한다(git · Node.js 24 · GitHub CLI · 로그인 · 저장소 받기 · `npm ci`). 이미 했으면 건너뛴다.

## 매번 — 작업 순서 (Claude Code가 한다)

협업자는 원하는 것을 말로 시킨다. 예: 「주 메뉴 펼침에서 커서 올라간 줄만 파랗게 해줘」.

1. **새 브랜치 — 요청마다**: `git status`가 깨끗한지 본다(남은 변경이 있으면 무엇인지 보여 주고 묻는다). `git fetch origin` → `git switch --no-track -c dev/날짜-짧은-영문-설명 origin/main` (예: `dev/2026-12-10-menu-hover`). 접두어는 반드시 `dev/`다 — `content/`는 글 전용이라 코드 커밋이 막힌다.
2. **고치기**: 프로젝트 `CLAUDE.md`의 디자인 규칙(색 · 글꼴 · 이모지 금지 · Lucide 아이콘만)을 따른다. 화면 문구는 `content/pages/`에 있으면 거기서 고친다.
3. **화면 확인**: `npm run dev` → http://localhost:3000 에서 데스크톱 · 휴대폰 폭(390px)을 본다.
4. **점검**: `npx tsc --noEmit && npm run lint && npm run build` — 실패하면 고친 뒤 다시.
5. **커밋**: 메시지는 `[역할] 작업 내용` (예: `[frontend] 메가메뉴 마우스 올린 줄만 하늘색`). 한 PR에는 한 가지 일만.
6. **올리기**: `git push -u origin dev/…` → `gh pr create --base main` (본문에 무엇을 · 왜 · 어떻게 확인했는지).
7. **미리보기 · 자동 검토**: PR을 올리면 나머지는 자동이다 — Vercel 봇이 미리보기 주소를 달고, Codex(`chatgpt-codex-connector`)가 검토 의견을 달고(기준은 `AGENTS.md`), 개발자(onapond)에게 검토 요청이 간다(`.github/CODEOWNERS`). **개발자에게 따로 알리지 않는다.** 미리보기에서 바뀐 화면을 확인하고, Codex 지적은 8번처럼 고친다. 병합되거나 의견이 달리면 GitHub가 PR 올린 사람에게 알린다.
8. **검토 반영**: 오전 검토가 「보류」 댓글을 달면 그 이유를, 개발자 · Codex 의견이 있으면 그것을 같은 브랜치에 커밋을 더해 고친다(강제 push 하지 않는다). 다음 날 오전 9시에 다시 검토된다.

## 하지 않는 것 (바꾸려면 개발자와 먼저 상의)

- 새 패키지 설치(`npm install 이름`) — 의존을 늘리지 않는 것이 이 프로젝트 원칙이다
- `.github/` · `.githooks/` · `.claude/` · `scripts/` · `next.config.ts` · `src/app/api/` · `public/admin/` — 검사 · 배포 · 로그인 장치다
- `AGENTS.md` — Codex 자동 검토의 기준이라 관리자만 고친다
- `.env` 파일 · 비밀값 커밋, Vercel 명령(`vercel …`)으로 배포
- 글 · 사진 변경과 코드 변경을 한 PR에 섞기 — 글은 관리 화면이나 `content/` 브랜치로 따로 올린다

## 오전 9시 자동 검토 — 병합 조건 (모두 만족해야 병합)

개발자 컴퓨터의 예약 작업(`~/Developer/welcome_home-ops/morning-review.sh`, launchd `com.shin.chungpa-morning-review`)이 매일 오전 9시에 열린 코드 PR(onapond가 올린 것 · draft 제외)을 본다.

1. 점검(`check`) · Vercel 미리보기 성공
2. Codex 자동 검토가 **최신 커밋**에서 끝났고 지적 0건
3. 검사 · 배포 · 로그인 장치(`AGENTS.md`의 P0 목록 — `.github/` · `scripts/` · `src/app/api/` · `package.json` 등)를 건드리지 않음
4. 글 · 사진과 코드가 한 PR에 섞이지 않음 · main과 충돌 없음 · 바뀐 줄 1,500줄 이하
5. Claude(Sonnet)가 `AGENTS.md` · `docs/검토규칙.md` 기준으로 diff를 보고 「병합」 판정

통과하면 그 커밋으로 고정해 병합하고 PR에 「오전 검토 — 병합」을 단다. 하나라도 아니면 「오전 검토 — 보류」와 이유를 단다(같은 이유는 한 번만). 개발자 컴퓨터가 꺼져 있으면 켜질 때 돈다. 화면을 눈으로 보는 확인은 하지 않으니, 협업자가 미리보기에서 직접 확인하고 PR 본문에 적는다.

## 개발자(onapond)가 하는 일 — 검토와 병합

0. 코드 PR이 열리면 GitHub가 검토 요청 알림을 보낸다(메일 · GitHub 앱). Claude Code에 「열린 PR 검토해」라고 하면 된다.
1. PR의 바뀐 파일을 읽는다 — 위 「하지 않는 것」을 건드렸는지, 비밀값 · 외부 주소로 보내는 코드가 없는지.
2. `check` 통과 · Codex 자동 검토 의견 · 미리보기 화면을 확인한다. Codex 의견은 참고일 뿐 병합 조건이 아니다 — 병합은 개발자만 정한다.
3. 괜찮으면 `gh pr merge <번호> --merge --admin` — `scope` 실패는 코드 PR이라 당연하다. 병합하면 Vercel이 운영에 자동 배포한다.
4. 비밀값은 계속 **Production에만** 둔다. Preview 환경에 넣으면 협업자 브랜치 코드가 읽을 수 있다. 비밀이 아닌 공개 값은 Preview에도 둔다 — 지금은 `NEXT_PUBLIC_MEDIA_BASE_URL=https://media.chungpa21.org`(없으면 미리보기의 옛 사진이 모두 깨진다, 12/9).
