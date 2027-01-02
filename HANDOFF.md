# 청파중앙교회 홈페이지 — 핸드오프 문서

> 마지막 갱신: 2026-08-21 | 다음 작업자: Claude Code
>
> **여기부터 읽으세요** — 이번 세션(2026-08-21)에 구 사이트 자산 4,559건을 수집하고
> 임포트 준비를 끝냈습니다. 작업 내역은 아래 [S5-a](#s5-a--구-사이트-자산-수집--임포트-준비-완료),
> 다음에 할 일은 [CONTENT_IMPORT.md](./CONTENT_IMPORT.md)에 있습니다.
> 남은 선행 조건은 **쓰기 인증 하나**(`npx sanity login`)입니다.
>
> ⚠️ 2026-11-27: 위 안내는 낡았다. 바로 아래 「지금 상태」가 최신이다.

---

## 지금 상태 — 2026-12-09 (관리 화면 운영 · 자동 배포 · 협업 개발 안내)

**12/8~12/9 (끝)** — 사용자 「관리서비스 붙여」 · 「1번 했어. 2번 직접해」 · 「안내문서 만들어」.
- 관리 화면 https://www.chungpa21.org/admin (Sveltia CMS 5.0.6) — PR #25 병합 `ef0c8d1`. Codex 1~6차(6차 통과, `docs/reviews/2026-12-08-cms-admin-codex-*.md`). 사용자(onapond) 운영 로그인 됨.
- GitHub App `chungpa21-admin`(App ID 6125119 · Client ID `Iv23liXVeRGKZOi6YFr0` · 설치 190661738, welcome_home만 · Contents/PR 쓰기 · 웹훅 끔 · **12/9 공개로 바꿈** — 비공개면 만든 계정 말고는 로그인 단계에서 GitHub 404). Vercel Production `CMS_GITHUB_CLIENT_ID` · `CMS_GITHUB_CLIENT_SECRET`(사용자가 대시보드로 넣음 · 끝 `…133f81f9`, 안 쓴 2개 삭제). 비밀값은 Preview에 없음.
- **Vercel Git 연동 켬** — main 병합 = 운영 자동 배포. 비밀값만 바꿨을 때는 `vercel redeploy <최근 운영 배포 주소> --target production`.
- PR #22 교회소식 → 주보 먼저 · PR #23 · #24 작업자 콘텐츠(12/6 설교 · 주보).
- 협업 개발: `fluent44`(= 김유창 님, 사용자 확인 12/9)가 코드도 고칠 수 있게 `docs/developer-guide.md`(`dev/…` 브랜치 → PR → 개발자 `--admin` 병합). 보호 확인: 규칙 28280771(PR 필수 · scope 필수 · 강제 push/삭제 금지 · 관리자만 우회) · Actions 비밀 0 · 기본 토큰 읽기.
- **Codex 자동 PR 검토**(사용자 12/9 「2번으로 하되, 위험 요소를 제거해」): `chatgpt-codex-connector` 앱을 onapond의 welcome_home **하나에만** 설치. ChatGPT에 연결된 GitHub 계정 `tlsdygks1992-dotcom`(사용자 본인)을 협업자로 초대 → 수락함. 검토 기준 = 루트 `AGENTS.md`(관리자만 고침 · 바뀌면 P0). Codex는 의견만 — 병합 조건 아님. 저장소 설정(chatgpt.com/settings/code-review): 자동 리뷰 켬 · 리뷰 = 모든 PR · 트리거 = PR 열릴 때 · 철저한 검토 끔 · 크레딧 사용 끔. 실제 첫 자동 검토는 김유창 님 첫 PR에서 확인.
- `chungpa21c`(교회 계정) 초대 수락 12/9 → 쓰기 권한. 유창 님이 관리 화면에 이 계정으로 로그인함(수락 전엔 「쓰기 권한이 없습니다」).
- **코드 PR 흐름 자동화**(사용자 12/9 「자동으로 해야지」 · 「오전 9시에 pr 체크하는 형태로 해」): `.github/CODEOWNERS`(코드 PR → onapond 검토 요청 자동) · 매일 08:00(2027-01-02 사용자 「8시로 바꿔줘」 · 처음엔 09:00) launchd `com.shin.chungpa-morning-review` → `~/Developer/welcome_home-ops/morning-review.sh`(저장소 밖 · 로그 `logs/날짜.log`). 조건 통과 PR만 병합, 아니면 「보류」 댓글. 조건은 `docs/developer-guide.md`. 12/9 시험 실행 정상(대상 0건) · Claude 판정 형식은 PR #32로 시험. **launchd 안에서 claude 판정이 실제로 도는 것은 첫 대상 PR 때 확인**. PR #32 · #33(유창 님 메뉴 · 주보 · 연혁) 12/9 병합.
- **미리보기 사진 깨짐**(사용자 12/9 「교회 앨범 왜 액박이야?」 · 「원인 찾아」): 원인 = Vercel `NEXT_PUBLIC_MEDIA_BASE_URL`이 Production에만 있어 미리보기는 사진을 `/media/…`(없는 경로)에서 찾음 — PR #33 미리보기 앨범 18장 깨짐 재현. Preview에도 같은 값을 넣고 다시 배포 → 깨짐 0. 운영은 처음부터 정상, 사진 서버 캐시도 원래 HIT(앞서 「캐시 안 됨」이라 한 것은 HEAD 요청을 잘못 본 것 — 정정).
- **다음 할 일**: 작업자 계정으로 /admin 첫 저장 → scope 통과 → 게시 → 자동 배포 확인(새 scope는 이 PR부터 적용) · 메가메뉴 「커서 올라간 줄만 파랗게」 = **김유창 님이 직접 PR**(사용자 12/9 「메가메뉴는 김유창한테 맡길게」 — 우리는 PR 검토만) · 홈 슬라이드 「청년 몽골 비전트립」 교체 여부 · 휴대폰 주보 PDF(pdf.js는 새 의존이라 승인 필요).

## 이전 상태 — 2026-12-07 (밤 · m1~m7 · 도메인 전환 끝 · 작업자 자동화)

**운영 = https://www.chungpa21.org** (main `a1b4422` · 배포 `dpl_98zKVdt3WdNtY2FJbsK1ZMWsKXBx` · 사진 = https://media.chungpa21.org · 문의 메일 보내는 주소 `noreply@chungpa21.org` · 예전 주소 welcomehome-seven.vercel.app도 그대로 열림). 이 브랜치 `docs/worker-handoff-1207`은 작업자 인계서 · 스킬 · 훅 · 작업자용 명령(`scripts/photos` · `pr-wait` · `preview-check`)뿐 — 운영 화면 영향 없음(배포 불필요). 12/5 앞선 경과(Codex 검토 반영 PR #6 · 화면 처음대로 PR #7 · scope 검사 원인 = GitHub가 공개 저장소 `pull_request_target`을 막음 → 정책 id 23753) · 12/4 결정 · 11/28 끝난 것은 `HANDOFF-기록.md` 「2026-12-05」로 옮김.

**12/7 작업 기록(끝)** — 사용자 원문 「오늘 전부할거야.」(시작 점검의 m1~m5 제안에 대한 답 · 도메인 연결 진행도 포함). 완료 조건과 결과:
- m1 인계 정리 PR → **끝**: PR #11 병합 `90d8d7d`
- m2 옛 사이트 새 글 → **옮길 것 없음**: 순서 ①(목록 다시 받음, 백업 `../chungpa21-crawl/boards-backup-2026-12-07`) → 게시판 12개 글 수 · 최근 날짜 12/5와 같음(주일예배 최근 11/29 · 주보 142). ③ 유튜브 새 영상 1(`1_Gh5ZycGws` 12/6 주일예배 실황, 설교만 자른 영상은 아직 없음) → 목록 파일 갱신(백업 `*.bak-1207`), `youtube_match.py` 결과 그대로. ⑥ `convert.py` → `content/` 변경 0. 교회가 12/6 글을 올리면 같은 순서로 다시
- m3 도메인 → **Vercel 끝**: 프로젝트에 `www.chungpa21.org`(주 주소) · `chungpa21.org`(→ www 308) 추가. 넣을 DNS = 루트 `A 216.198.79.1`(2순위 `76.76.21.21`) · `www CNAME 8c39c21ea8e9dfff.vercel-dns-016.com`(Cloudflare는 프록시 끔 = DNS만). 웹처치 DNS에는 MX · TXT 없음(루트 · www A `116.125.124.67`뿐) → 네임서버를 옮겨도 메일 끊길 것 없음. 전환 뒤 Vercel 환경 변수 `NEXT_PUBLIC_SITE_URL=https://www.chungpa21.org` 넣고 다시 배포(`src/lib/site.ts`). **① Cloudflare 끝**(교회 계정 `chungpa21c@gmail.com` · R2와 같은 계정, Free 요금제): 자동으로 읽어 온 웹처치 A 2개를 고쳐 루트 `A 216.198.79.1` · `www CNAME 8c39c21ea8e9dfff.vercel-dns-016.com`, 둘 다 DNS only(프록시 권유 창은 「나중에」 — Vercel 앞에는 켜지 않음). `dig @annalise.ns.cloudflare.com`으로 두 값 확인, DNSSEC = unsigned(끌 것 없음). **④ 네임서버 전환 끝** — 사용자 「네임서버 변경해」(사용자가 교회 후이즈에 로그인한 뒤) → Claude가 후이즈 「네임서버 변경」에서 `dns.webchurch.co.kr` · `dns2.webchurch.co.kr` → `annalise.ns.cloudflare.com` · `jim.ns.cloudflare.com` 신청(16:01, .org Whois 즉시 반영 · `.org` 상위 서버 위임 16:10). 직전 새 글 확인은 같은 날 15:35 m2 재수집(새 글 0)으로 갈음. Cloudflare 「Check nameservers now」 누름(활성 메일은 나중에 옴 — 대기 중에도 Cloudflare가 응답함). Vercel 두 도메인 파란 체크 · 인증서 Let's Encrypt(`www` · 2027-03-07까지, 자동 갱신). `NEXT_PUBLIC_SITE_URL=https://www.chungpa21.org`(Production) 등록 → **운영 배포 `dpl_4DV938g7dxobfBTwmsBFEFY4oXFe`**(main `1927b1f`, 코드 변경 없음). 확인: `www` 200 · 루트 → `www` 308 · http → https 308 · canonical · OG · sitemap · robots · JSON-LD 모두 `https://www.chungpa21.org` · 옛 주소 표본 4(주보 · 주일예배 · 찬양 · 소식) 308로 새 페이지. 16:18 기준 1.1.1.1 · 8.8.8.8 · LG(164.124.101.2)는 Vercel, KT(168.126.63.1)만 옛 값 → 16:28 KT 보조(168.126.63.2)까지 모두 Vercel. **웹처치는 옛 사이트를 이미 닫음**(16:26 확인 — 옛 서버 `116.125.124.67`이 모든 주소를 `/modu/uinc/abortedchurch/index_stop.asp` 「홈페이지 종료」로 302, HTTPS는 다른 교회 인증서라 경고) → IP 직접 접속으로 옛 글을 받는 길도 끝. 기기 DNS 캐시가 남은 사람은 잠깐 「홈페이지 종료」나 Chrome 「개인 정보 보호 오류」를 봄(Chrome `chrome://net-internals/#dns` 「Clear host cache」로 바로 풀림). 새 사이트는 그 종료 주소를 홈으로 302(`src/app/modu` 처리). **⑥ 사진 도메인 끝** — 사용자 「media.chungpa21.org 연결해」 → Cloudflare R2 `chungpa-media` 설정 「Custom Domains」에 `media.chungpa21.org` 연결(CNAME 자동 · 최소 TLS 기본 1.0, 16:24 200) → Vercel Production `NEXT_PUBLIC_MEDIA_BASE_URL` r2.dev → `https://media.chungpa21.org` → **운영 배포 `dpl_GYaQoi4ropqszR8sD1vLGJxLb7RK`**(main `3365047`, 코드 변경 없음 — `images.unoptimized`라 허용 호스트 설정 없음 · CSP 없음). 확인: 홈 · 앨범 · 소개에 r2.dev 0, 앨범 238개 중 표본 12장 200, r2.dev와 파일 크기 같음, 브라우저 앨범 24장 깨짐 0. r2.dev 공개 주소는 아직 켜 둠(옛 HTML · 공유 미리보기 대비 — 끌지는 나중에 결정). ~~Cloudflare 응답 `cf-cache-status: DYNAMIC`(가장자리 캐시 안 됨)~~ → 정정(m6): `curl -I`(HEAD)라서 DYNAMIC이었고 실제 GET은 처음부터 `HIT`(.webp는 Cloudflare 기본 캐시 확장자). 도메인 연장은 사용자 「내가 안할거야. 담당자한테 하라고 했어」 — Claude는 결제 전 화면에서 멈춤(주의: 후이즈 연장 화면 기본값이 「도메인 + 메일 함께」 3년 954,000원 + 부가세라 「도메인만 연장하기」를 눌러야 함 · .org는 블라인드 서비스 안 됨 · 1년 28,600원 / 5년 122,000원)
- m4 대립 검토 → 결과 `docs/reviews/2026-12-07-reviewer.md`(기준 축 위반 5 · 냄새 6 / 설계서 축 10). 사용자 「화면 그대로 · 정리만」 → 브랜치 `fix/review-1207`: 색 토큰(`--color-line-strong` 추가 · 유튜브 마우스 올림 빨강 → 하늘색 · `text-black/60` → `text-dark-soft` · 그림자 `color-mix`) · 공통 모양을 `@layer components`로(「더 보기」 `px-10` 살아남, 메뉴 이름 하늘색 유지는 `group-hover`로) · 상세 페이지 목록 이름을 `navLocate`로(주일예배 · 금요예배 · 새가족소개 · 소식) · 슬라이더 화면낭독기 「넘김 사진」 · 새가족 넘김 308 → 307, 클라이언트 중복 넘김 삭제 · 공유 그림 · 앱 · 메일 색 새 남색 · 굵은 글꼴만 `font-display:block` · 안 쓰는 명조 웹글꼴(6.2MB) · `onDark` 삭제 · 검토규칙 ⑥ 예외(TEL/FAX/E-mail/Copyright/step) · ⑫ 문구. 점검 통과, 로컬 3010에서 운영과 계산값 비교(옆 메뉴 · 주 메뉴 · 하위 메뉴 같음). **Codex 재판정 3차 통과**(`docs/reviews/2026-12-07-review-fix-codex.md`): 1차 3건 — 넓은 터치 화면에서 주 메뉴 이름 남색(`group-hover`는 `@media (hover:hover)` 안 → `[li:hover>&]` 임의 변형으로) · README 명조 안내 · 검토규칙 ⑨ — 2차 1건(「범위 밖」 DNS 문구) 반영. **PR #12 병합 `69e69b5` → 운영 배포 `dpl_4ppo8m9Yw5EWA7W7DL8B86pq7tvK`**: 운영에서 새가족 넘김 307 · 상세 목록 이름 4종 · 공유 그림 200 · 앱 색 `#283891` · 「더 보기」 40px · 운영 CSS의 `li:hover>` 규칙이 미디어 조건 밖인 것 확인(운영 화면의 마우스 올림은 Chrome 창이 960px로 고정돼 못 봄 — 로컬 같은 빌드에서 확인). 남긴 것(화면이 바뀌거나 큰 정리): 지도 두 번 · 홈 슬라이더 768~1440px 잘림 · 다음 예배 · 실시간 예배 표시 · 목록 소속 판정 다섯 곳 · 옛 남색 rgba 45곳 · 테스트 도구 · 스키마 안 쓰는 칸 · 공유 그림 글꼴(명조)
- m5 작업자 → `chungpa21c` 11/28 초대가 수락 없이 만료 → 사용자 「다시 보내기」로 12/7 재초대(12/14까지 수락). `fluent44`는 수락(12/4), 둘 다 PR은 아직 없음
- m6 도메인 뒤 할 일 → 사용자 「지금 할 수 있는 일은?」 → Claude 제안 4개 → 「추천대로」(검색 등록 계정은 「개인 계정, 교회는 나중에」):
  - **구글 서치 콘솔 끝** — 사용자 개인 Google 계정에 도메인 속성 `chungpa21.org`(www · http 모두 포함). 소유 확인 = Cloudflare 루트 TXT `google-site-verification=zgvw…`(**지우면 확인이 풀림**) → 16:3x 「소유권이 확인됨」 → 사이트맵 `https://www.chungpa21.org/sitemap.xml` 제출. 교회 계정은 나중에 서치 콘솔 「설정 → 사용자 및 권한」에서 소유자로 추가
  - **네이버 서치어드바이저 못 함** — Claude 브라우저 도구가 `searchadvisor.naver.com`을 막음(「not allowed due to safety restrictions」). 사용자가 직접: 사이트 등록 `https://www.chungpa21.org` → 「HTML 태그」 방식의 `content="…"` 값 → `content/site.yaml` `verification.naver`(주석 풀기 · 콘텐츠 PR이라 scope 통과) → 배포 → 「소유 확인」 → 사이트맵 제출
  - **Resend 교회 도메인 끝** — 교회 Resend 계정(`chungpa21c`)에 `chungpa21.org` 추가(지역 도쿄 · 클릭/열람 추적 끔 · 받기는 안 켬 · Cloudflare 「Auto configure」 대신 손으로). Cloudflare에 넣은 것: TXT `resend._domainkey`(DKIM) · CNAME `rsend` → `rsend-apne1.forge.rmta.net` · CNAME `send` → `send.forge.rmta.net`(둘 다 DNS only) · TXT `_dmarc` `v=DMARC1; p=none;` → 16:44 Verified. Vercel Production `FORM_NOTIFY_FROM=noreply@chungpa21.org`(`src/lib/mail.ts`, 회신은 작성자 주소 `reply_to`) → **운영 배포 `dpl_98zKVdt3WdNtY2FJbsK1ZMWsKXBx`**(코드 변경 없음 · 홈 · 문의 · 새가족 · 앨범 200). Vercel 키가 이 계정 키인지는 Resend 기록으로 판단(키 「chungpa-site」 마지막 사용 9일 전 = 11/28 시험 메일과 같은 날, Vercel 값은 민감 값이라 직접 대조 못 함). 시험 발송은 아래 m7에서 끝
  - **사진 캐시** — 위 정정대로 원래 캐시됨. 캐시 규칙 「media images cache」(호스트 `media.chungpa21.org` → 캐시 대상)를 만들었으나 없어도 같음(해 없어 둠)
  - **Lighthouse · 카카오 미리보기 못 함** — PageSpeed API 오늘 무료 한도 초과, `lighthouse` 미설치(설치는 승인 필요)
  - **DNS 남은 캐시** — 16:47 KT(168.126.63.1 · .2) 일부 서버가 `www`를 옛 IP `116.125.124.67`로 줌(남은 TTL 약 880초), 사용자 Chrome도 `chungpa21.org` → 웹처치 「홈페이지 휴식중」 · 제 탭은 「개인 정보 보호 오류」. **웹처치가 막은 것 아님** — 웹처치 DNS 서버가 옛 영역(A `116.125.124.67` · NS 웹처치, TTL 3600)을 아직 답해서, 전환 직전에 그 답을 기억한 캐시가 TTL 동안 옛 서버로 보냄. 이 Mac(공유기) · 1.1.1.1 · 8.8.8.8 · LG는 새 주소. **17:04 KT 32회 조회 모두 새 주소**, 같은 Chrome에서 `https://www.chungpa21.org` 열림 · 옛 종료 주소 → 새 홈 넘김 확인. 남은 기기에서 또 보이면 Chrome은 `chrome://net-internals/#dns` 「Clear host cache」 + `#sockets` 「Flush socket pools」
- m7 작업자 자동화 → 사용자 「테스트 해보고, 교회 담당자가 클로드로 돌릴 때, 자동화 할 수 있도록 잘 인계서 작성해. 최신버전으로 …/docs/worker-setup.md」. 브랜치 `docs/worker-handoff-1207`:
  - **문의 폼 시험 발송 끝** — 17:10 운영 문의 폼 → 보낸 주소 `noreply@chungpa21.org` → 17:11 교회 메일함 배달(Resend 기록 `01a24f8e…`)
  - **인계서 `docs/worker-setup.md` 다시 씀** — 맨 위 「작업자가 할 일 두 가지」(설치 문장 붙여 넣기 · 매번 폴더 열고 말로 시키기) · 1부 설치(작업자 Claude가 운영체제 · 셸 확인 → git · Node 24 · gh → gh 로그인 · 초대 수락 → clone → noreply 커밋 이름 → `npm ci` · 훅 확인 · `.env.local` 사진 주소 → 마무리 안내) · 2부 작업(스킬 `.claude/skills/content-update/SKILL.md`와 같은 규칙) · 3부 12/7 현황(콘텐츠 개수 · DNS 기록 8개 · 계정 · 교회가 할 일 · 보완 목록)
  - **작업자 흐름(스킬)** — 요청마다 최신 `origin/main`에서 `content/…` 브랜치 → 고치기 → `check:content` → 로컬 커밋 → 그 커밋을 미리보기(`npm run dev` + `npm run preview:check`) → 작업자 「이상 없음」 = 확인한 버전(SHA) → 그 SHA만 push(`git push origin <SHA>:refs/heads/<브랜치>`) · PR → `npm run pr:wait`(scope · check 둘 다, 이름 · 워크플로 · 이벤트로 맞춤, 최대 10분) → SHA가 확인한 버전과 같을 때만 `gh pr merge --squash --match-head-commit`. 확인 못 하면 PR에서 끝 → 나중에 「이어서 하기」(PR의 지금 버전을 받아 화면 확인부터), 확인 뒤 다시 고치면 새 버전이라 화면 확인부터 다시. 올리지 않은 커밋은 늘 하나(0개 → 새 커밋 · 1개 → `--amend` · 2개 이상 → `reset --soft` 뒤 한 커밋, `--first-parent`로 세서 충돌 푼 합치기 커밋도 1개 — 빼기로 한 사진이 공개 저장소 기록에 남지 않게), 이어서 할 때 올리지 않은 커밋이 있으면 보여 주고 확인받음
  - **새 명령** — `npm run photos`(사진 → 2400px `NNN.webp` + 800px `NNN-480.webp` · 품질 85 · 사진 정보 지움 · 방향 바로잡음 · Mac HEIC · 전부 되거나 하나도 안 남김 · 링크 폴더 거부) · `npm run pr:wait` · `npm run preview:check`(localhost만)
  - **훅** — pre-commit: `content/…` 브랜치에서 세 폴더 밖 변경 막음(main 합치는 중이면 합친 기준). pre-push(새로): 작업자 브랜치에서는 지금 브랜치 하나만 · 같은 이름 · 강제 push 금지 · PR 전체 차이(main과 갈라진 곳부터) + main에 없는 커밋을 하나씩 범위 검사(넣었다 지운 코드, 다른 개발 브랜치를 합친 것, main을 합치며 옛 코드를 남긴 것도 막음). `.gitattributes`로 훅 줄 끝 LF(Windows)
  - **권한** — `.claude/settings.json` 허용 목록(작업 명령 · `Edit(content/**)` 등) · deny(`--no-verify` · `-n`). `.claude/settings.local.json`은 추적 해제(.gitignore)
  - **알아낸 것(실측)** — 신뢰(Trust)하지 않은 폴더에서는 프로젝트 허용 목록 전체를 무시(「Ignoring 29 permissions.allow entries … not been trusted」) → 작업자가 처음 열 때 「예」 필수. 규칙의 `:*`는 단어 경계라 `content/:*`는 `content/x`와 안 맞음(`content/*`로). `Edit(...)` 허용은 Bash `cp`에 안 먹음 → 받은 파일 복사는 매번 「이번만 허용」(`cp` 허용은 `src/`로 새는 것을 확인해 넣지 않음). 명령을 `&&` · `;`로 묶으면 허용 명령도 다시 물음 → 스킬에 「한 줄에 하나」
  - **검증** — 훅 시험 19개(로컬 가짜 원격) · `pr:wait`(PR #8 통과 · #17 실패) · `preview:check` · 작업자 리허설(`claude -p --model sonnet --setting-sources project`, 「12월 7일 주보 + 성탄 준비 사진 3장(HEIC 포함)」 → 스킬대로 push까지 32턴 · 51초 / 2차 `0121376` 기준: 월요일 날짜라 「어느 주일 주보인가요?」를 먼저 물음 → 12/6 답 → 커밋 → 미리보기 200 확인 → 그 SHA push까지 38턴 · 97초, 승인 요청은 `date` 하나 / 3차 `c5c2ebf` 기준: 첫 미리보기에서 「두 번째 사진 빼 주세요」 → `git rm` → 같은 커밋에 `--amend` → 다시 미리보기 → push, 원격에 앞 버전 커밋 없음 · 작업 커밋 1개 — `git rm`이 허용 목록에 없어 멈춘 것을 고침(세 폴더 · 옵션 없이)). Codex 독립 검토 1~12차(12차 통과) `docs/reviews/2026-12-07-worker-handoff-codex*.md`
  - **남은 것** — Vercel Git 연동이 없어 작업자가 병합해도 개발자 배포 전까지 화면에 안 나옴(나3 때 연동 또는 지금 연동 — 사용자 결정)

다음 할 일: ① 교회 담당자가 후이즈에서 도메인 연장(만료 2027-01-16 · 「도메인만 연장하기」 — 웹처치 청구서는 내지 않음) ② ~~문의 폼 시험 발송~~ 끝(m7) ③ 네이버 서치어드바이저(사용자 · 위 m6 순서) ④ 서치 콘솔에 교회 계정 소유자 추가(나중) ⑤ 웹처치 — 12/7 이미 옛 사이트 닫음, 남은 것은 웹처치 계약 정리뿐(교회 몫 · 계약 정리 때 웹처치 DNS의 `chungpa21.org` 영역 삭제도 요청) ⑥ `chungpa21c`가 12/14까지 초대 수락 → 작업자 Claude에 인계서 1부(설치) → 첫 PR `scope` · 병합 확인.

**12/5 옛 사이트 새 글 · 사진 화질 → 운영** — 사용자 「지난 주에 교회 업데이트 된게 있어」 · 「새 글 다 옮겨서 반영해」 · 「이미지들이 왜 다 저화질이야」 → 「해」. 새 글 다시 가져오는 순서(다음에도 이대로): ① `crawl.py crawl --refresh-lists` → 백업 `boards-backup-*`과 비교 ② `crawl.py binaries` ③ 유튜브 목록 새로 받기(`channel-durations.tsv` 덮어쓰기 · 새 id만 `channel-dates.tsv`에 덧붙임 — yt-dlp가 가끔 빈 줄을 내니 다시 시도) → `youtube_match.py`(설교만 자른 영상 연결) ④ `photos.py plan download resize manifest verify` ⑤ `aws s3 sync … media/out`(명령은 `docs/migration-plan.md` m4) ⑥ `convert.py --out content`(`--replace` 없이) → `git diff`로 기존 파일 변화 확인. 이번 새 글 7: 주일예배 11/29(설교 클립 `V79ZfAAN3C0`) · 찬양 3 · 앨범 「2026 김장」(13장) · 특별영상 추모 영상 · 주보 11월 5주. 화질: 작은 사진 480→800px · 큰 사진 1600→2400px · q80→85(원본에서 다시 만듦, 키 이름 그대로 `-480` 유지) → R2 8,416개 621MB, `mediaUrl`에 `?v=2`(사진을 같은 키로 다시 만들면 `MEDIA_VERSION`을 올릴 것). 원본 가운데 값이 1000px이라 그 이상은 못 높임. 홈 슬라이더 · 공동체(1000px) · 담임목사(185px)는 교회 원본 필요. 백업: `../chungpa21-crawl/media/out-backup-2026-12-05-1600` · `manifest-backup-*` · `state-backup-*`. **PR #10 병합 `e2d7e43` → 운영 배포 `dpl_82x4L3dot46dtKk1YiNhDZ4hswHn`**(새 글 페이지 · 주보 PDF 200, 운영 사진 주소 `?v=2`).

**다음 할 일**
1. **도메인 연결(보완 목록 나1)** — 도메인은 12/1 교회 후이즈 계정으로 넘어왔고 디자인도 정해졌다(12/4 결정 「네임서버는 디자인을 정한 뒤」 충족). 12/7 ①~⑤ 끝(위 m3): ① 교회 Cloudflare에 `chungpa21.org` 추가 ② Cloudflare DNS → Vercel ③ Vercel 프로젝트에 `chungpa21.org` · `www` 추가 ④ 후이즈 네임서버 → Cloudflare(사용자 「네임서버 변경해」) ⑤ 전파 · 인증서 · `NEXT_PUBLIC_SITE_URL` · 다시 배포. ⑥ 사진 R2 → `media.chungpa21.org`(12/7) ⑦ Resend 교회 도메인 · 구글 서치 콘솔(12/7 · 위 m6). **남은 것** 네이버 서치어드바이저 · 웹처치 계약 정리(옛 사이트는 12/7 웹처치가 닫음). 후이즈 연장(만료 2027-01-16)은 교회 담당자(위 「다음 할 일」 ①)
2. 교회 계정 이전(나3): GitHub 조직 · Vercel 교회 계정 + Git 연동 배포 — 도메인과 함께 권함
3. 작업자(`chungpa21c`) 초대 수락 확인 → 작업자가 Claude Code에 `docs/worker-setup.md` 맨 위 설치 문장을 붙여 넣음(처음 폴더를 열 때 Trust 「예」) → 첫 작업 PR이 `scope` · `check` 통과 · Claude가 병합하는지 확인 → 병합 뒤 개발자 배포(Git 연동 전까지)
3-1. 작업자 사진이 저장소(`public/images/`)에 쌓인다(사진첩 1개 수 MB). 커지면 R2로 올리는 흐름 검토(나중)
4. 지도 등록(나4 · `docs/map-listings.md`) — 구글 지도 웹사이트가 `phcoder.rf.gd`(PayPal 후원 단추) → 교회 확인 대기
5. 대립 검토 12/7 했음(`docs/reviews/2026-12-07-reviewer.md`) — 남긴 지적은 위 m4

**막힌 것 · 담당자 답 대기**
- 사용자: 지도 화면 유지 여부(나2) · 계정 이전 시점(나3)
- 교회: 홈 슬라이더 · 공동체 사진 큰 원본(지금 1000px) · 담임목사 큰 사진(185px) · CU 로고 · 표어 배너 원본 여부 · 청소년부 사진(미성년자) 공개 여부 · 보완 목록 「가」 답 · 구글 지도 `phcoder.rf.gd` 페이지
- 로컬: 사진 서버(4100)는 켜 둔 채. 시안 사본 `../welcome_home-design`은 반영 끝나 더 쓰지 않음

**목표 (사용자 11/27)**: 리팩토링해 실제로 쓸 수 있는 수준으로 만든 뒤, **교회 관리자가 Claude Code로 내용을 고치게** 한다. 관리자는 GitHub 팀으로 초대하고, Supabase · Vercel 등은 결국 교회 계정에서 관리한다. **배포 단계에 비용이 생기면 안 된다**. 운영 모델은 CLAUDE.md 「운영 모델」 절.

**사용자 결정 (11/27)** — 자세한 근거는 `HANDOFF-기록.md`
- Sanity 걷어냄. 콘텐츠(설교 · 공지 · 일정 · 주보)는 저장소 파일 `content/`. 홈페이지는 Supabase 안 씀(폼 = Resend 메일). 저장소 공개 OK
- 옛 사이트(`www.chungpa21.org`)를 그대로 전부 옮긴다(사진 포함). 개인정보 검토는 새 사이트에서 나중에. ~~중보기도 · 새가족소개는 옮기지 않음 · Vimeo는 글만~~ → 11/28 둘 다 옮김(소식 분류) · Vimeo는 유튜브로 연결
- 사진 = Cloudflare R2(지금은 r2.dev 임시 주소, P6 도메인 전환 때 커스텀 도메인). 주보 PDF = 저장소
- ~~`chungpa21.org`는 S5 완료 전까지 연동하지 않는다~~ → 11/28 사용자: 도메인만 웹처치에서 넘겨받아 직접 관리하고 Vercel에 연결한다(진행 중)

**이 폴더 상태**
- git: origin `onapond/welcome_home`(공개) main, push 완료. 배포는 CLI뿐 `vercel --prod --yes --archive=tgz --scope onaponds-projects < /dev/null`(Git 연동 없음, push ≠ 배포, `< /dev/null` 없으면 입력 대기로 멈춤)
- 옛 사이트 자료: 저장소 밖 `../chungpa21-crawl/`(게시판 JSON · 사진 `media/out` · `manifest.json` · 변환 보고서) — 원본은 고치지 않는다
- `.env.local` 없음. 로컬 확인 = 사진 서버 `python3 -m http.server 4100 --directory ../chungpa21-crawl/media/out` + `NEXT_PUBLIC_MEDIA_BASE_URL=http://127.0.0.1:4100 npm run build` + `npx next start -p 3000`
- 하네스: CHECK = `npx tsc --noEmit && npm run lint && npm run build`(12/7 통과), 검토 규칙 21개. **마지막 대립 검토 = 2026-12-07**(`docs/reviews/2026-12-07-reviewer.md`)

**로드맵**: P0 정리 ✅ → P1 콘텐츠 `content/` + Sanity 제거 ✅ → P2 폼 저장 → P3 실제 콘텐츠 · 빠진 페이지 → P4 관리자 작업 환경(안내 문서 · 명령 · 범위 제한 · 자동 점검 · Git 연동 배포) → P5 계정 이전 · 직원 초대 → P6 QA · `chungpa21.org` 전환

**지난 경과**(리팩토링 R0~R4 · 옛 사이트 수집 · 하네스 셋업 · P0 정리 · 비용 조사): `HANDOFF-기록.md`
- 라우트는 전부 정적(`dynamicParams=false`). 사진은 next/image 최적화 안 씀. 「다가오는 일정」은 클라이언트에서 거를 것

---

## 2026-08-21 세션 기록

### 검증으로 정정된 사실 (이전 메모의 추정 교체)

| 이전 메모 주장 | 실제 확인 결과 |
|---|---|
| "배포 복구 필요" | **배포는 정상**. `welcomehome-seven.vercel.app` → HTTP 200. 최신 Production 배포 128일 전 Ready |
| "chungpa21.org 502 — Vercel 확인 필요" | **Vercel과 무관**. DNS가 기존 WebChurch 서버 `116.125.124.67`을 가리키며 그 서버가 죽어 있음. 도메인은 아직 Vercel로 이전되지 않았다 |
| "npm ci 미완료로 검증 불가" | Node v24.18.0에서 `npm ci` 정상 완료 (exit 0) |
| `limit - 1` 버그 의심 | **버그 확정**. GROQ `[0...$limit]`는 exclusive end라 5 요청 시 4개 반환 |

추가로 확인된 사항:
- `.vercel` 링크가 없어 배포 불가 상태였음 → 재링크 완료
- Production 환경변수에 Sanity 3종은 있으나 `NEXT_PUBLIC_SITE_URL`과 카카오맵 키는 **없음**
- `src/app/api` 디렉토리 자체가 없음 — 폼 2개 모두 백엔드 전무
- `public/images`에는 `logo.png` 하나뿐. 6개 파일이 `ImagePlaceholder` 사용 중
- `sitemap.ts`가 **존재하지 않는 `/connect`를 등재**하고 실재하는 `/visit/service-times`는 누락

### 확정된 방침 (사용자 결정)

- **도메인**: 실제 콘텐츠(사진·설교)를 채운 뒤 `chungpa21.org`를 이전한다. 그때까지 기존 도메인은 죽은 상태로 둔다.
- **폼 백엔드**: Resend 이메일 알림 방식으로 구현한다.

### 세션 분할 계획

| 세션 | 범위 | 완료 조건 | 상태 |
|---|---|---|---|
| S0 | 의존성 설치, lint/tsc/build 검증, Vercel 재링크 | 3개 명령 통과 기록 | ✅ 완료 |
| S1 | 코드 버그 수정 (limit, SITE_URL 일원화, sitemap 경로, env명, contact metadata) | 검증 통과 + 배포 | ✅ 완료 (미배포) |
| S3 | Resend 기반 폼 백엔드 (방문신청·문의) | 실제 제출 → 담당자 수신 확인 | 🟡 코드 완료 / 키 대기 |
| S4 | Sanity Studio 운영 방식 확정 (`sanity deploy`) | 관리자 URL + 사용 절차 문서화 | ⬜ |
| S5 | 실제 콘텐츠 반영 (사진·설교 링크·주보) | ImagePlaceholder 0개 | 🟡 자산 수집 완료 / 임포트 대기 → **[CONTENT_IMPORT.md](./CONTENT_IMPORT.md)** |
| S2 | chungpa21.org 도메인 이전 | 도메인 HTTP 200 | ⬜ S5 이후 |
| S6 | 최종 운영 QA | QA 리포트 갱신 | ⬜ |

> **2026-08-21 갱신 — S5 선행 작업 완료.** 구 사이트에서 자산을 직접 수집했으므로 "교회 자료 수령"은 더 이상 병목이 아니다.
> 사진 3,731장 · 설교 565건 · 주보 112개 · 영상 링크 707건 · 연혁 202건 · 교역자 12명을 `../chungpa21-crawl/`에 확보했다.
> 임포트 계획·필드 매핑·미결정 사항은 **[CONTENT_IMPORT.md](./CONTENT_IMPORT.md)** 에 정리되어 있다. 다음 세션은 그 문서에서 시작할 것.
>
> 새로 드러난 두 가지:
> - **구 사이트는 죽지 않았다.** `chungpa21.org` HTTP 200. 아래 "DNS가 죽은 서버를 가리킨다"는 기록은 2026-08-21 기준으로는 사실이 아니다. 다만 언제 다시 죽을지 모르므로 `chungpa21-crawl/`이 마지막 스냅샷일 수 있다.
> - **2016~2023년 설교 영상 331건은 Vimeo에 있고 현재 재생되지 않는다** (표본 30건 전수 403).
>
> **Vimeo 관련 결정 (2026-08-21, 사용자):** Vimeo는 **사용하지 않는다.** `vimeoId` 필드를 추가하지 않고 계정 복구도 기다리지 않는다.
> 해당 설교는 **메타데이터만 아카이브로 유지**한다(제목·날짜·설교자·성경본문·본문글을 넣고 영상은 비움).
> 찬양 88건은 **별도 `praise` 타입으로 분리**한다. 따라서 S5는 Vimeo 답을 기다리지 않고 바로 착수 가능하며,
> 남은 선행 조건은 **`SANITY_API_WRITE_TOKEN` 발급** 하나뿐이다.

### S0 — 기반 복구 (완료)

```
npm ci            → exit 0
npx tsc --noEmit  → 통과 (에러 0)
npm run lint      → 통과 (에러 0)
npm run build     → 성공, 13개 페이지 생성
vercel link       → onaponds-projects/welcome_home 연결
vercel env pull   → .env.local 생성 (Sanity 3종 확인)
```

### S1 — 코드 버그 수정 (완료, 아직 미배포)

| 수정 | 파일 | 내용 |
|---|---|---|
| GROQ slice 버그 | `src/lib/sanity/queries.ts` | `{ limit: limit - 1 }` → `{ limit }` (2곳). 요청 개수대로 반환되도록 수정 |
| 사이트 URL 일원화 | `src/lib/site.ts` (신규) | `SITE_URL` 단일 소스 신설. `NEXT_PUBLIC_SITE_URL` 미설정 시 vercel.app 폴백 |
| 하드코딩 제거 | `layout.tsx`, `robots.ts`, `sitemap.ts` | 죽은 `chungpa21.org`를 canonical/OG/sitemap에 박아두던 것을 `SITE_URL`로 교체 |
| sitemap 경로 오류 | `src/app/sitemap.ts` | 미존재 `/connect` 제거, 누락된 `/visit/service-times` 추가 |
| env 변수명 통일 | `.env.example`, `.env.local.example` | `NEXT_PUBLIC_KAKAO_MAP_API_KEY`로 통일. 카카오 키가 **코드에서 미사용**임을 명시 |
| metadata 분리 | `src/app/contact/page.tsx` → `src/components/features/ContactClient.tsx` | 서버 페이지 + 클라이언트 폼으로 분리해 `/contact` 페이지 metadata 확보 |

### S1-b — 페이지별 canonical 분리 (완료)

첫 배포 후 라이브 검증 중 발견한 별도 버그다.

`layout.tsx`의 `alternates: { canonical: "/" }`가 모든 하위 페이지에 상속되어
**8개 페이지 전부가 홈페이지를 정규 URL로 선언**하고 있었다. 검색엔진에
하위 페이지를 홈의 중복으로 알리는 상태라, CLAUDE.md가 핵심 페이지로 지정한
`/visit`을 포함해 주요 페이지가 색인되지 않을 수 있었다.

- `layout.tsx`: 루트 canonical 제거 (재발 방지용 주석 기재)
- 7개 페이지 metadata에 각자 경로의 canonical 추가
- 홈(`src/app/page.tsx`)은 metadata export가 없어 신설

### S5-a — 구 사이트 자산 수집 + 임포트 준비 (완료)

이번 세션의 본 작업. **Sanity에는 아무것도 쓰지 않았다.** 쓰기 인증 없이 가능한 데까지 진행한 상태다.

#### 1) 구 사이트 전수 크롤링 → `../chungpa21-crawl/`

`chungpa21.org`는 웹처치(ASP.NET) CMS다. `link_manager.js`의 `goTo()` 디스패처를 읽어
게시판 URL 규칙을 역산한 뒤 전 게시판을 페이지네이션까지 훑었다.

| 수집물 | 수량 | 기간 |
|---|---:|---|
| 설교·찬양 게시물 | 565 | 2016-01-03 ~ 2026-08-16 |
| 앨범 게시물 / 사진 | 463 / 3,731 | 2018-06-06 ~ 2026-08-05 |
| 주보 PDF | 112 | 2024-02 ~ 2026-08 |
| 영상 링크 | 707 | YouTube 330 · Vimeo 377 |
| 교회 연혁 | 202 | 1962.08.08 ~ 2025.12.25 |
| 섬기는 분들 | 12 | — |
| **다운로드 파일** | **4,559** | **1.14 GB** |

무결성: 0바이트·손상 파일 0건, PDF 112개 전부 정상(각 2쪽).
실패 4건은 구 사이트에 애초에 없던 UI 아이콘(`/img/icon_phone.png` 등).

막혔던 지점 하나 — 주보는 `ajax_weekly_V2_cate.asp`가 웹처치의 `com` 쿠키를 요구하는데,
그 값에 `&`와 `=`가 들어 있어 파이썬 `http.cookiejar`가 조용히 버린다.
`lib_fetch.py`에서 Set-Cookie를 직접 파싱해 헤더로 되돌려 실어 보내 해결했다.

#### 2) Sanity 스키마 4종 신설

| 파일 | 용도 | 이유 |
|---|---|---|
| `sanity/schemas/praise.ts` | 찬양 88건 | `sermon`은 설교자·성경본문이 required인데 찬양엔 본래 없는 값 |
| `sanity/schemas/churchHistory.ts` | 연혁 202건 | 담을 타입이 아예 없었음 |
| `sanity/schemas/staff.ts` | 섬기는 분들 12명 | 담을 타입이 아예 없었음 |
| `sanity/schemas/churchInfo.ts` | 교회 기본 정보 | dataset에는 있는데 스키마 파일이 없어 Studio에서 편집 불가였음 |

`index.ts`에 전부 등록. `sermon`은 **손대지 않았다** — Vimeo를 안 쓰기로 해서 `vimeoId`가 불필요하고,
required도 아래 3)의 복구로 전부 채워지므로 완화할 이유가 없다.

`staff.ts`에는 `publishContact` 불리언을 두고 이메일·전화를 그 뒤에 숨겼다.
구 사이트가 교역자 4명의 개인 휴대폰·이메일을 그대로 노출하고 있었기 때문에 기본값은 비공개다.

#### 3) 변환 파이프라인 → `scripts/import/transform.mjs`

네트워크를 쓰지 않고 Sanity에 쓰지도 않는다. 크롤 데이터를 읽어 NDJSON과 검수용 CSV만 만든다.

```
sermon        467건    churchHistory 202건
praise         34건    staff          12건    bulletin 112건
                                              ─────────────
                                              827건 + 에셋참조 348건
```

정제 내용:
- 제목 앞 날짜 프리픽스 **275건** 제거 — `231217 - …`(주일예배)와 `2023-04-21 …`(금요예배) 두 형식
- 설교자·성경본문 **277건** 복구 — 목록에는 없고 상세 본문에 `▶ 설교자 : …` 로만 남아 있던 값
- `summary`에서 `▶ 설교일/설교자/제목/본문` 메타 줄 제거
- 앨범 카테고리 자동 분류 초안

검증 결과: 필수필드 누락 0 · `_id` 중복 0 · 날짜형식 오류 0 ·
**에셋 참조 348건 전건 실제 파일 존재 확인**.
`_id`를 소스 seq로 고정(`sermon-571`, `history-000`, `bulletin-2024-02-11`)해 재실행이 안전하다.

#### 4) 작업 중 스스로 잡은 오류

기록해 둔다. 같은 함정을 다시 밟지 않기 위해서다.

| 증상 | 원인 | 조치 |
|---|---|---|
| 앨범 분류기가 463건 중 **230건을 `etc`로** 떨굼 | 특별영상 보드(gallery 대상 아님)까지 억지로 분류 + `척사대회`·`임직식`·`김장`·`노회` 등 실제 행사어 누락 | 보드별로 분리하고 규칙 보강 → `etc` 62건(23%)으로 감소, 사진 0장 위반 0건 |
| 연혁 202건 중 **3건 누락** | `2012.07.` 처럼 일자 없이 마침표로 끝나는 형식을 정규식이 못 받음 | 3형식 모두 수용 → 202/202 |
| 제목 정제가 89건에 그침 | 금요예배는 `2023-04-21 ` 형식을 쓰는데 주일예배 형식만 처리 | 두 형식 모두 처리 → 275건 |
| 보고서에 적은 보드별 영상 보유 건수가 틀림 | 세어 보지 않고 추정해서 씀 | 실측 후 정정 (아래 표) |

실측값:

| 게시판 | 총 | YouTube | 영상 없음 |
|---|---:|---:|---:|
| 주일예배 | 405 | 128 | 277 |
| 금요예배 | 72 | 71 | 1 |
| 찬양 | 88 | 34 | 54 |

#### 5) 검증

```
npx tsc --noEmit   → exit 0
npm run lint       → 에러 0, 경고 0
```

새 스키마는 루트 `tsconfig.json`의 `exclude`에 `sanity`가 있어 프로젝트 tsc 범위 밖이다.
별도 tsconfig로 `sanity/schemas/**/*.ts`만 따로 타입체크해 통과를 확인했다.

#### 6) 남긴 문서

- `CONTENT_IMPORT.md` (신규) — 임포트 계획 전체. 필드 매핑·스키마 갭·미결정 사항·실행 명령
- `../chungpa21-crawl/README.md` — 크롤 데이터 설명과 재실행 방법

---

### S7 — 렌더링 결함 수정 (완료·배포)

브라우저로 직접 사이트를 열어보고 발견한 결함들이다. 코드·SSR 검증만으로는
드러나지 않았다.

#### 1. 어두운 배경의 흰 제목이 전부 안 보였다 — 사이트 전역

`globals.css`의 베이스 타이포그래피가 **캐스케이드 레이어 밖**에 있어
`h1,h2,h3 { color: var(--color-dark) }`가 Tailwind의 `text-white`를 눌렀다.
CSS 규칙상 **레이어 밖 스타일은 `@layer utilities` 안의 스타일을 특정도와
무관하게 이긴다.**

영향 범위 10곳: 홈 히어로, `/about`·`/community`·`/news`·`/visit`·`/contact`·
`/visit/service-times` 각 히어로, `LocationSection`, `LatestSermonSection`.
모두 어두운 배경 위에 어두운 글씨로 렌더링되어 사실상 보이지 않았다.

→ 베이스 스타일을 `@layer base`로 감쌌다. 재발 방지 주석을 남겼다.

> ⚠️ **앞으로 `globals.css`에 요소 선택자 규칙을 추가할 때는 반드시
> `@layer base` 안에 넣을 것.** 레이어 밖에 두면 Tailwind 유틸리티가 전부 무력화된다.

#### 2. framer-motion이 동작하지 않았다

`initial={{opacity:0}}` 상태로 멈춰 히어로의 표어·CTA가 계속 투명했고,
표어 타임라인은 2024 노드만 희미하게 보였다. `HeroSection` 서브트리는
**하이드레이션 자체가 되지 않았다**(슬라이더 버튼에 React 핸들러 미부착).
`/studio`가 겪는 Next.js 16 Turbopack 비호환과 같은 계열로 보인다.

→ framer-motion을 걷어내고 CSS 애니메이션으로 대체했다(사용처 3곳).
   의존성도 제거했다. `JourneyTimeline`은 서버 컴포넌트가 되었다.

> **원칙**: 화면 최상단 콘텐츠의 기본 상태를 '보임'으로 두고 등장 효과만 얹는다.
> JS가 실패해도 표어와 CTA는 항상 보여야 한다.

#### 3. 로고가 흰 사각형이었다

`public/images/logo.png`는 확장자와 달리 **1920x1080 JPEG이고 배경이 검정**이다.
알파가 없어 `brightness(0) invert(1)` 필터가 사각형 전체를 흰색으로 만들었다.

→ 검정 배경을 투명 처리하고 로고만 크롭한 `logo-mark.png`(1310x490)를 만들어
   연결했다. 원본은 보존한다.

> ⚠️ **임시 대응이다.** 교회에서 원본 벡터 또는 투명 배경 로고를 받는 것이 맞다.
> JPEG에서 복원한 것이라 경계에 압축 잡티가 남아 있을 수 있다.

#### 4. 그 외

- 죽은 푸터 앵커 2개 수정 (`/visit#location`, `/visit#service-times`)
- `error.tsx` / `loading.tsx` 신설 — 폴백 화면이 전무했다
- `main` 랜드마크 중복 제거 — 모든 문서에 `<main>`이 둘씩 있었다
- `ImagePlaceholder`에 `hideLabel` 추가

#### 도메인 상태 정정

앞선 기록의 "chungpa21.org가 죽었다"와 다른 세션의 "HTTP 200이다"는
**둘 다 절반만 맞다.**

```
http://chungpa21.org   → 200
https://chungpa21.org  → 연결 실패
```

**구 사이트는 HTTP로만 살아 있고 HTTPS가 없다.** 브라우저가 경고를 띄우는
상태이며, 도메인 이전 시 이 점도 함께 해소된다.

#### 배운 것

코드 리뷰와 SSR HTML 검증만으로는 **CSS 캐스케이드와 하이드레이션 문제를
잡을 수 없다.** 마크업에 텍스트가 있어도 화면에는 안 보일 수 있다.
다음 세션도 변경 후에는 실제 브라우저로 열어볼 것.

---

### S3 — 폼 백엔드 (코드 완료, 환경변수 대기)

두 폼이 더 이상 거짓으로 "접수되었습니다"를 표시하지 않는다.

**신규 파일**

| 파일 | 역할 |
|---|---|
| `src/lib/forms.ts` | 검증·정규화·HTML 이스케이프·허니팟 판정·한글 조사 처리 |
| `src/lib/rate-limit.ts` | IP 기반 인메모리 레이트리밋 |
| `src/lib/mail.ts` | Resend 발송 래퍼 (fetch 직접 호출, 의존성 추가 없음) |
| `src/app/api/visit/route.ts` | 방문 신청 접수 |
| `src/app/api/inquiry/route.ts` | 문의 접수 |

**동작 원칙**

- `RESEND_API_KEY` 또는 `FORM_NOTIFY_TO`가 없으면 **503 + 전화 안내**를 반환한다.
  성공을 반환하지 않는 것이 핵심이다 — 아무도 받지 못하는 접수를 접수됐다고
  알리면 신청자가 연락을 기다리다 놓친다.
- 발송이 실패해도 **502 + 전화 안내**. 어떤 경로로도 거짓 성공이 나오지 않는다.
- 실패 사유는 서버 로그에만 남기고 **개인정보는 기록하지 않는다.**

**스팸·오남용 방어**

- 허니팟(`website` 필드): 값이 차 있으면 봇으로 보고 조용히 200을 반환한다.
  탐지 사실을 알려주지 않는다.
- 레이트리밋 2단계 분리:
  - `FLOOD` 20회/10분 — 검증 실패 포함 모든 요청. 폭주만 막는다.
  - `SEND` 3회/10분 — 실제 발송만. 스팸 발송의 진짜 상한.
  - 분리하지 않으면 연락처를 두어 번 잘못 입력한 방문자가 차단된다.
- 서버측 길이 제한 및 선택지 화이트리스트 (클라이언트 제한은 우회 가능)
- 이메일 본문에 들어가는 모든 사용자 입력은 `escapeHtml`을 거친다.

**개인정보 (한국 개인정보보호법)**

이름·연락처를 수집하므로 두 폼 모두 **동의 체크박스를 필수**로 두었다.
미동의 시 접수하지 않는다.

**클라이언트**

- 실제 `fetch` 제출, 로딩 중 버튼 비활성화로 중복 제출 방지
- 서버 검증 오류는 해당 메시지를, 그 외에는 전화 안내를 표시
- 네트워크 오류 별도 처리

**로컬 검증 완료** (dev 서버, IP를 달리해 레이트리밋 간섭 제거)

| 케이스 | 결과 |
|---|---|
| 정상 입력, 키 미설정 | 503 + 전화 안내 |
| 키 설정 + 발송 실패 | 502 + 전화 안내 (거짓 성공 없음) |
| 이름 누락 / 전화 형식 오류 / 동의 미체크 | 400 + 필드별 메시지 |
| 허용 외 선택지 | 400 |
| 허니팟 채워짐 | 200 (조용히 폐기) |
| 잘못된 JSON | 400 |
| 이름 40자 초과 | 400 |
| `+82` 국가번호 | 정상 통과 |
| 검증 실패 5회 후 정상 제출 | 통과 (발송 상한 미소진) |

**확정된 수신 설정 (사용자 결정)**

- `FORM_NOTIFY_TO` = `chungpa21@gmail.com` → **Vercel Production에 등록 완료**
- 발신 도메인은 당분간 별도로 두지 않는다 (`chungpa21.org` 미사용 방침 유지)

**Vercel Marketplace 경로는 쓸 수 없다**

`vercel integration add resend/resend-email`은 메타데이터로 **소유한 도메인을
필수 요구**한다 ("you must own a domain to be able to send").
`welcomehome-seven.vercel.app`은 DNS 레코드를 추가할 수 없어 발신 도메인으로
인증할 수 없다. 또한 플랜 선택(free/pro $20/scale $90)이 따라오므로
임의 프로비저닝하지 않았다.

→ **Resend에 직접 가입하는 경로를 쓴다.** 도메인 없이 기본 발신자
`onboarding@resend.dev`로 발송하며, `FORM_NOTIFY_FROM`은 비워 둔다.

> ⚠️ `onboarding@resend.dev`는 도메인 미인증 상태의 기본 발신자로,
> **수신처가 Resend 계정 소유자 주소로 제한될 가능성이 크다.**
> 공식 문서에서 명시 확인은 못 했으므로 실제 발송으로 판정한다.
> 어느 쪽이든 안전하도록 **Resend 계정을 `chungpa21@gmail.com`으로 생성**할 것.
> 그러면 제한이 있든 없든 수신이 성립한다.

**남은 작업 — `RESEND_API_KEY` 하나만 넣으면 실동작**

1. `resend.com`에 **`chungpa21@gmail.com`으로** 가입
2. API Keys → 키 발급 (권한 `Sending access`면 충분)
3. 등록:

```bash
printf "발급받은_키" | vercel env add RESEND_API_KEY production --scope onaponds-projects
vercel --prod --yes --scope onaponds-projects   # 환경변수 반영에 재배포 필요
```

`FORM_NOTIFY_TO`는 등록 완료. `FORM_NOTIFY_FROM`은 비워 두면
`onboarding@resend.dev`가 쓰인다.

> 도메인 인증을 붙이면 발신자를 교회 주소로 바꿀 수 있다. S2에서 `chungpa21.org`를
> 이전할 때 함께 처리하는 것이 자연스럽다.

**프로덕션 배포 검증 완료** (2026-08-21)

| 확인 | 결과 |
|---|---|
| `/api/visit` 정상 입력 | 503 + 전화 안내 (키 미설정 상태의 올바른 동작) |
| `/api/inquiry` 전화 형식 오류 | 400 + 필드 메시지 |
| 허니팟 | 200 조용히 폐기 |
| `/visit`·`/contact` 동의 체크박스·허니팟 렌더링 | 정상 |
| `robots.txt`의 `/api/` 차단 | 정상 |

> 현재 방문자에게는 "온라인 접수 일시 중단, 02-714-0041로 전화" 안내가 나간다.
> 거짓 접수 안내보다 낫지만 **정상 상태는 아니다.** 환경변수 3개를 넣어야 끝난다.
> 등록 후 반드시 실제 제출 → 수신 확인까지 해야 S3 완료다.

### 검증 및 배포 결과

```
tsc --noEmit  → 통과
lint          → 통과
build         → 성공 (13페이지)
vercel --prod → READY
```

라이브 확인 완료 (2026-08-21):
- 주요 경로 8개 모두 HTTP 200
- `sitemap.xml`: `/connect` 제거·`/visit/service-times` 추가·URL 교정 반영
- `robots.txt`: Sitemap URL 교정 반영
- canonical 8개 경로 전부 자기 경로로 정상 출력
- `/contact` 페이지 title·og 태그 정상 생성

`NEXT_PUBLIC_SITE_URL`은 **등록하지 않았다**. 미설정 시 `src/lib/site.ts`의
폴백(vercel.app)이 쓰이며 현재 상태에 맞다. S2 도메인 이전 시 등록할 것.

GitHub push 완료 — 로컬·`origin/main`·프로덕션이 모두 동기화됨 (`1d9a85b`).

### ⚠️ 중요: 이 프로젝트는 GitHub 자동배포가 연결되어 있지 않다

`git push origin main` 후 90초간 관찰했으나 **새 배포가 생성되지 않았다.**
Vercel 프로젝트에 Git 연동이 없어 push는 배포를 트리거하지 않는다.

- 히스토리의 빈 커밋 `chore: Vercel 배포 재트리거` 2건(`b83f06d`, `c290676`)이
  연달아 있는 것은 git으로 배포를 트리거하려다 실패한 흔적으로 보인다.
- **배포는 반드시 아래 CLI 명령으로 해야 한다.** push만 하고 배포된 줄
  알면 프로덕션이 낡은 상태로 남는다.

```bash
vercel --prod --yes --scope onaponds-projects
```

> 향후 개선: Vercel 대시보드 → Settings → Git 에서 `onapond/welcome_home`을
> 연결하면 push 자동배포와 PR 프리뷰를 쓸 수 있다. 연결 여부는 별도 판단 사항.

---

## 현재 상태

**배포 URL**: https://welcomehome-seven.vercel.app  
**Vercel 프로젝트**: onaponds-projects/welcome_home  
**Sanity CMS**: 프로젝트 ID `re13zhns` (dataset: production)  
**GitHub**: github.com/onapond/welcome_home  

---

## 완료된 페이지 (7개)

| 페이지 | 경로 | 주요 기능 |
|--------|------|-----------|
| 홈 | `/` | 히어로 슬라이더, 예배시간 바, 표어 타임라인, 새가족 섹션, 최신 설교, 공동체, 오시는 길 |
| 교회소개 | `/about` | 비전/미션, 담임목사, 교회역사, 신앙고백, 교역자 소개 |
| 새가족 안내 | `/visit` | FAQ 아코디언, 예배 안내, 방문 예약 폼(#reservation), 지도 |
| 설교 | `/sermons` | Sanity 연동, 검색/필터/페이지네이션, YouTube 모달 |
| 소식 & 주보 | `/news` | Sanity 연동, 공지사항, 주요 소식, 주보 아카이브 |
| 공동체 | `/community` | 청년부 United, 청소년부, 선교, 소그룹/구역 |
| 문의 | `/contact` | 문의 폼(UI), 교회 연락처, 카카오맵 링크 |

---

## Sanity CMS 현황

프로젝트 `re13zhns` / 데이터셋 `production`

**스키마 (로컬 10종, 2026-08-21 기준 — 4종은 아직 미배포)**
```
sermon · sermonSeries · post · bulletin · gallery · event   ← 기존, 배포 완료
praise · churchHistory · staff · churchInfo                  ← 신설, 배포 필요
```

**데이터셋 내용: 문서 21건, 전부 시드 더미 (실제 콘텐츠 0건)**
```
sermon 11 · post 5 · bulletin 3 · sermonSeries 3 · churchInfo 1
```
더미인 근거 — 제목에 오타가 박혀 있고(`2026년 4웙4일 주보`, `형대 에배라 안내`),
설교 11건 모두 `youtubeId: null`이며 크롤링한 실제 설교 565건 중 같은 제목이 하나도 없다.
**임포트 전 전량 삭제 대상.** 만든 것은 `scripts/seed-sanity.ts`로 보인다.

`churchInfo`는 스키마 파일이 없어 Studio에서 편집 불가였고, 값에도 오류가 있다:
- `establishedYear: 1953` — 연혁 첫 항목·`about` 페이지·`CLAUDE.md` 셋 다 **1962**
- `youtubeUrl: youtube.com/@chungpa21` — **404**. 실제는 `channel/UC7Fk-mpsIQlgykLK4lW3t7g`

**쓰기 인증: 없음.** `.env.local`에 `SANITY_API_WRITE_TOKEN`도 `SANITY_API_READ_TOKEN`도 없다.
다만 `sanity` CLI가 `node_modules/.bin/`에 있고 `sanity dataset import`는 토큰이 아니라
CLI 로그인 세션을 쓴다 → `npx sanity login` 한 번이면 임포트 가능. 자세한 건 `CONTENT_IMPORT.md` G섹션.

**Sanity Studio 로컬 실행:**
```bash
cd sanity && npm install && npm run dev  # → http://localhost:3333
```
> `sanity/node_modules`가 없는 상태다. `npm install`을 먼저 해야 한다.

**스키마 수정 후 배포:**
```bash
cd sanity && ./node_modules/.bin/sanity schema deploy
```
> ⚠️ MCP `deploy_schema` 도구 사용 금지 — 로컬 파일과 desync됨

---

## 남은 작업 (세션별)

### S3 — 폼 백엔드 (Resend) ← 다음 세션
- [ ] `src/app/api/` 신설, 방문신청·문의 제출 엔드포인트 구현
- [ ] Resend API 키 발급 + 발신 도메인 인증 → Vercel 환경변수 등록
- [ ] 스팸 방지(허니팟/레이트리밋), 중복 제출 방지, 실패 시 사용자에게 실제 실패 표시
- [ ] 현재 두 폼은 `setSubmitted(true)`만 하고 "접수되었습니다"를 표시 — **연결 전까지 공개 도메인에 올리지 말 것**

### S4 — Sanity Studio 운영 확정
- [ ] `cd sanity && npx sanity deploy` 로 공식 호스팅 배포
- [ ] 내장 `/studio` 라우트 처리 결정 (제거 또는 리다이렉트)
- [ ] 관리자 URL·로그인 방법을 목사님/담당자용 절차로 문서화

### S5 — 실제 콘텐츠 → **자료 수령 불필요해짐. 계획서: [CONTENT_IMPORT.md](./CONTENT_IMPORT.md)**

구 사이트에서 직접 수집해 "교회 자료 수령"은 더 이상 병목이 아니다. S5-a(위 세션 기록)가 준비를 끝냈다.

**S5-b — 인증 후 실행**
- [ ] `npx sanity login` (또는 `SANITY_API_WRITE_TOKEN` 발급)
- [ ] 시드 문서 21건 백업 후 삭제
- [ ] 신설 스키마 4종 배포 → `cd sanity && npx sanity schema deploy`
- [ ] `sanity dataset import ... --replace` 로 827건 + 에셋 348건 투입
      (가장 작은 `staff.ndjson` 12건부터 넣고 Studio에서 확인할 것)
- [ ] `churchInfo` 값 교정 — 설립연도 1953→1962, youtubeUrl 채널ID 형식

**S5-c — 인증 없이도 가능한 화면 작업**
- [ ] `about/page.tsx` `HISTORY[]` 하드코딩 9개 → `churchHistory` 쿼리로 교체
      (현재 "1970s 성장과 부흥" 같은 **근거 없이 지어낸 내용**이 올라가 있다)
- [ ] `about/page.tsx` `STAFF[]` `{name:"교역자"}` 플레이스홀더 → `staff` 쿼리
- [ ] `ImagePlaceholder` 5개소 → 실제 사진
- [ ] `SermonsClient` 폴백 문구 교체 — 현재 "유튜브 영상 연동 예정…"이라는 개발용 문구가
      영상 없는 설교 **278건 전부**에 뜨게 된다. 그 설교들은 연동 예정이 아니라 영상이 없다
- [ ] 재생 가능/불가 목록에서 구분 (재생 버튼이 `youtubeId` 무관하게 항상 표시됨)
- [ ] `thumbnail` 렌더링 — 스키마·타입·GROQ에 다 있는데 **어느 컴포넌트도 쓰지 않는다**.
      썸네일 327장을 올려도 화면에 안 나온다
- [ ] `getAllGalleries`·`getUpcomingEvents`·`getPostBySlug` 등 **미사용 쿼리 6종** 배선

**S5-d — 결정 대기**
- [ ] 앨범 카테고리 `etc` 62건 수동 분류 (`scripts/import/out/review-album.csv`)
- [ ] 특별영상 193건을 어느 타입에 둘지 (gallery 부적합)
- [ ] 교역자 개인 연락처 공개 범위 — 당사자 동의 확인
- [ ] 예배시간·헌금계좌 문안 — 구 사이트가 이미지 1장이라 텍스트가 없다

### 🚫 도메인 연동 금지 (현재 방침)

**`chungpa21.org`는 S5 완료 전까지 연동하지 않는다.** 배포는 `welcomehome-seven.vercel.app` 에만 한다.

현재 안전 상태 (2026-08-21 확인):
- Vercel 계정 도메인 목록에 `chungpa21.org` 없음
- DNS는 여전히 기존 서버 `116.125.124.67` 지목
- `NEXT_PUBLIC_SITE_URL` 프로덕션 미등록 → 코드 폴백(vercel.app) 사용

> ⚠️ `src/lib/site.ts`는 `NEXT_PUBLIC_SITE_URL`이 등록되는 즉시 canonical·OG·sitemap을
> 그 값으로 바꾼다. **DNS 전환 전에 이 변수를 등록하면 사이트가 죽은 도메인을
> 정규 URL로 선언하게 된다.** S2에서 DNS 전환과 함께 등록할 것.

### S2 — 도메인 이전 (S5 완료 후, 현재 보류)
- [ ] Vercel → Settings → Domains → `chungpa21.org` 추가
- [ ] DNS를 기존 서버(`116.125.124.67`)에서 Vercel로 전환
- [ ] `NEXT_PUBLIC_SITE_URL=https://chungpa21.org` 등록 후 재배포
- [ ] 전환 후 sitemap/robots/OG의 URL이 새 도메인으로 바뀌는지 확인 (`src/lib/site.ts` 경유)

### S6 — 최종 QA
- [ ] 모바일 실기기, 폼 제출, 지도/전화 링크
- [ ] 배포 후 주요 경로 + `robots.txt`, `sitemap.xml`, 404
- [ ] Sanity 콘텐츠 미설정 시 폴백 동작

### 별도 판단 필요
- [ ] **카카오맵**: 현재 SDK 미연동(외부 링크 방식)이며 `NEXT_PUBLIC_KAKAO_MAP_API_KEY`를 읽는 코드가 없다. SDK를 붙일지 링크로 유지할지 결정
- [ ] **README 갱신**: `/community`, `/contact`, `/visit/service-times`, Studio 현황이 반영돼 있지 않음
- [x] **Footer 이메일**: `chungpa21c@gmail.com`으로 바꿈(사용자 11/27)

---

## 배포 방법

⚠️ **GitHub 자동배포가 연결되어 있지 않다. push만으로는 배포되지 않는다.**

```bash
# 변경사항 후 프로덕션 배포 (유일한 배포 경로)
vercel --prod --yes --scope onaponds-projects
```

git 자격증명은 `gh auth login` → `gh auth setup-git` 으로 설정한다.

---

## 주요 파일 위치

```
src/app/                    # 페이지 라우트
src/components/
  layout/                   # Header, Footer, MobileNav
  sections/                 # 홈페이지 섹션 컴포넌트 7개
  features/                 # SermonsClient.tsx, VisitClient.tsx
  ui/                       # Button, SectionHeader, ImagePlaceholder
src/lib/sanity/             # client.ts, queries.ts, types.ts
sanity/schemas/             # CMS 스키마 10종
public/images/              # logo.png (교체 예정 이미지들 여기에 추가)

CONTENT_IMPORT.md           # 콘텐츠 임포트 계획 (S5)
scripts/import/transform.mjs # 크롤 데이터 → NDJSON 변환 (읽기 전용)
scripts/import/out/          # 생성물 — .gitignore의 out/ 규칙에 걸려 커밋 안 됨
  *.ndjson                   #   임포트 페이로드 827건
  review-*.csv               #   검수용 표

../chungpa21-crawl/         # 구 사이트 자산 4,559건 / 1.14 GB (별도 디렉터리)
  README.md                  #   수집 내역과 보존 상태
  data/*.json                #   구조화 데이터
  assets/                    #   사진·주보PDF·썸네일 실물
```

---

## 알려진 이슈

| 이슈 | 상태 | 해결책 |
|------|------|--------|
| `@sanity/client@6` + `next-sanity@9` peer dep 경고 | 무시 가능 | `.npmrc` legacy-peer-deps=true 적용됨 |
| news 페이지 post.slug null 처리 | 수정됨 | `post.slug?.current ?? "#"` |
| GROQ slice가 1개 적게 반환 | **S1에서 수정** | `queries.ts` `{ limit: limit - 1 }` → `{ limit }` |
| canonical/OG/sitemap이 죽은 도메인 지목 | **S1에서 수정** | `src/lib/site.ts` `SITE_URL` 일원화 |
| sitemap에 미존재 `/connect` 등재 | **S1에서 수정** | 제거 + `/visit/service-times` 추가 |
| `/contact` 페이지 metadata 없음 | **S1에서 수정** | 서버 페이지 + `ContactClient` 분리 |
| 카카오 env 변수명 2종 불일치 | **S1에서 수정** | `NEXT_PUBLIC_KAKAO_MAP_API_KEY`로 통일 |
| 방문/문의 폼 실제 저장 안 됨 | 미해결 (S3) | Resend + API Route 연동 |
| 지도 SDK 미연동 (외부 링크) | 미해결 | 링크 유지 여부 결정 필요 |
| 교회 사진 없음 | 미해결 (S5) | 사진 제공받아 교체 |
| chungpa21.org 도메인 미이전 | 미해결 (S2) | S5 완료 후 DNS 전환 |
| **/studio 관리자 페이지 작동 안 함** | **미해결 (S4)** | 아래 상세 참고 |

---

## 🚨 미해결: /studio 관리자 페이지

### 증상
`welcomehome-seven.vercel.app/studio` 접속 시 Studio UI가 뜨지 않음.

### 근본 원인
**Next.js 16 + Turbopack + Sanity Studio v3 호환성 문제**
- Next.js 16은 Turbopack을 기본 번들러로 사용
- Sanity Studio를 SSR(서버사이드 렌더링)하면 `TypeError: createContext is not a function` 에러 발생
- `dynamic({ ssr: false })`로 우회하면 빌드는 통과하지만 Studio 내부 라우팅이 깨짐

### 시도한 방법 (모두 실패)

| 방법 | 결과 | 실패 이유 |
|------|------|-----------|
| `NextStudio` 직접 사용 | 빌드 실패 | Turbopack SSR에서 `createContext is not a function` |
| `dynamic({ ssr: false })` + `NextStudio` | 런타임 에러 | "Tool not found: studio" — Next.js 라우팅 통합 깨짐 |
| `dynamic({ ssr: false })` + 순수 `Studio` | 런타임 에러 | 동일 |
| `transpilePackages` 추가 | 빌드 실패 | 근본 해결 안 됨 |
| `serverExternalPackages` 추가 | 로컬 빌드 성공, Vercel 실패 | Vercel 런타임에서 패키지 미탑재 |
| `basePath: "/studio"` config 설정 | 효과 없음 | 라우팅 이슈 지속 |

### 현재 코드 상태
- `src/app/studio/[[...tool]]/page.tsx` — `dynamic({ ssr: false })`로 `sanity/Studio` 로드 시도
- `src/sanity.config.ts` — `basePath: "/studio"`, 스키마 정상 설정
- `src/components/layout/ClientLayout.tsx` — `/studio` 경로에서 Header/Footer 숨김

### 권장 해결책 (시도 안 해본 것)

#### 방법 A: Sanity 공식 호스팅으로 전환 (가장 간단, 즉시 가능) ⭐ 추천
```bash
cd sanity
npx sanity deploy
# → 무료, https://chungpa-central-church.sanity.studio 같은 URL 생성
```
- 코드 변경 없이 즉시 사용 가능
- 완전히 별도 URL이지만 무료이고 안정적
- 홈페이지 Footer에 관리자 링크 추가하면 됨

#### 방법 B: Next.js를 Webpack으로 빌드
Next.js 16은 Turbopack이 기본. Webpack으로 강제 전환하면 SSR 에러가 사라질 수 있음.
```ts
// next.config.ts 에 추가
experimental: {
  turbopack: false  // 유효 여부 확인 필요
}
```
또는 package.json:
```json
"build": "TURBOPACK=0 next build"
```

#### 방법 C: next-sanity 업그레이드 대기
next-sanity가 Next.js 16 Turbopack을 공식 지원하는 버전 출시 후 재시도

### 관련 파일
```
src/app/studio/[[...tool]]/page.tsx   ← Studio 라우트
src/sanity.config.ts                  ← Studio 설정 (basePath 포함)
src/components/layout/ClientLayout.tsx ← /studio 경로 헤더 제외
sanity/                               ← 독립 Sanity 프로젝트 (로컬 실행 가능)
```

### 로컬에서 Studio 사용하는 임시 방법
```bash
cd sanity && npm run dev  # → http://localhost:3333 에서 정상 작동
```

---

## 디자인 시스템 (변경 금지)

```css
--color-primary: #2B3A8C;     /* 남색 — 네비/CTA/강조 */
--color-secondary: #6EC6E6;   /* 하늘색 — 호버/배지 */
--color-accent: #D4A843;      /* 골드 — 표어 라벨만 */
```

- 아이콘: Lucide React 전용 (이모지 절대 금지)
- 폰트: Noto Serif KR (제목) + Pretendard (본문)
