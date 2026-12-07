# 인계 기록 — HANDOFF.md 「지금 상태」에서 옮긴 지난 항목

최신 상태는 `HANDOFF.md` 「지금 상태」. 이 파일은 지난 경과를 원문 그대로 보관한다.

## 2026-12-05 「지금 상태」에서 옮김 (12/5 저녁 마무리 때 · 12/5 앞선 경과 · 12/4 결정 · 11/28 끝난 것 · 그때의 다음 할 일 · 막힌 것)

**12/5 화면 모양 처음대로 → 운영** — 사용자가 운영 캡처로 「이런거 이상하니까 수정해」(슬라이더 조작부 남색 상자 · 담임목사 이름 배지가 사진을 덮음) → Codex 이전 · 운영 · 수정안 세 버전 비교 그림(`~/Downloads/Codex-수정-비교표.png`) → 「처음이 좋아 처음대로 해」 · 「박스는 없게」 · 「승인」. Codex 지적으로 바뀐 화면 모양만 Codex 이전으로 되돌림(슬라이더 조작부 짧은 막대만 · 주 메뉴/홈 링크 마우스 올림 하늘색 · 바닥글 `TEL :`/`FAX :`/`E-mail :` · `step1`), 담임목사 이름은 상자 없이 사진 아래 글자로. 동작 수정(메뉴 · 책갈피 · 키보드 · 사진 검사)은 유지. CLAUDE.md · 검토규칙에 「메뉴 · 링크 마우스 올림 하늘색은 사용자 결정으로 허용」 예외를 적음(다음 검토에서 같은 지적 방지). **PR #7 병합(사용자 직접 `--admin`) `e47af9b` → 운영 배포 `dpl_2BiXWXkh6u6MU24aRBTy5LGeNRxB`**(6곳 200 · 운영 HTML에서 TEL/E-mail · step1 · 사진 아래 이름 확인). 교훈: 검토 지적을 고칠 때 숫자(대비)만 맞추지 말고 화면 전체 모양을 찍어 본다 — 모양이 바뀌는 수정은 사용자에게 먼저 보여 준다. **`scope` 안 뜨던 원인 = GitHub가 2026-12-02부터 공개 저장소의 `pull_request_target`을 기본 차단**(정책이 없으면 시작 실패 · 작업 0개 — 12/4 PR #3부터 #7까지 5번). 사용자 「1번으로 해」 → 저장소 Actions 정책 id 23753 추가(`scope.yml`에만 `pull_request_target` 허용 · active · 설정 화면 `settings/actions/rules/23753`) → 시험 PR #8(콘텐츠만)에서 `scope` 통과 확인 후 닫음. 코드 섞인 PR이 실패하는지는 다음 코드 PR에서 볼 것. 검사 파일 이름을 바꾸면 정책의 경로도 같이 바꿔야 한다.

**12/5 Codex 독립 검토 반영 → 운영** — 사용자 「코덱스 통해 독립검토」 · 「바로 고쳐」 · 「병렬로 한번에 빠르게」 · 「끝나면 바로 고치고 반영해」. 지적 13건 + 재판정(순차 3 · 영역별 병렬 최종 1 · 재판정 3) 지적을 브랜치 `fix/codex-review-design`에서 모두 고침, 마지막 판정 메뉴 · 홈 · 문서 모두 「통과」. **PR #6 병합(사용자 직접 `--admin`) `2b68464` → 운영 배포 `dpl_4quZa2Kt7qnRAx2Px3EEAYsjPnM5`**(13곳 200 · `/news?category=새가족` 308 · 운영에서 책갈피 겹침 · 하단 「방문 예약」 위치 표시 확인 · 페이지 오류 0). 내용: 메뉴 `NavLink`(같은 페이지 · 첫 진입 책갈피 경로는 기본 링크 — Next 책갈피 겹침 회피), 상세 글 소속 목록(금요예배 · 새가족), 머리 사진 `site.yaml subTopPhotos` + 파일 존재 검사(커밋 전 검사는 `public/images/` 변경에도), 슬라이더 조작부 대비 · 사진 없는 장 자리표시, 옛 홈 부품 삭제, CLAUDE.md 색 · 글꼴 · 사이트맵 현행화(위 ③ 닫힘). PR #6에는 `check`만 돌고 `scope`는 목록에 안 나옴 — 작업자 첫 PR 전에 원인 확인(아래 ①과 같은 일). 가4(청소년부 사진) 비공개면 원본 파일까지 지울 것(보완 목록에 적음).

**12/4 사용자 결정 (아래 「막힌 것」의 ①②를 닫음)**
- 새 DNS = **교회 Cloudflare**. 네임서버는 **디자인을 정한 뒤** 바꾼다(만료 2027-01-16 전 후이즈 연장은 별개로 교회가 함)
- 시안: 공유 링크를 교회에 보냈더니 「옛 사이트와 너무 똑같다」 → **옛 사이트 시안(`design/legacy-look`)을 바탕으로 벧엘을 약간 섞는다**. 무엇을 섞을지 고르라고 벧엘 후보 6개(1 넓은 사진 슬라이더 · 2 이번 주 설교 크게 · 3 처음 오셨나요? 단계 · 4 바로가기 타일 4개 · 5 하위 페이지 머리 · 6 어두운 바닥글 + 지도) 캡처 PDF를 사용자에게 보냄 — 사용자가 번호를 고르기를 기다림. PDF는 다른 교회 화면이라 저장소에 넣지 않음(만드는 스크립트는 세션 임시 폴더에만 있었다 — 다시 만들 때는 `www.bethelchurch.or.kr/main/main.html`을 스크롤해 가며 찍는다. 첫 주소는 iframe 껍데기)
- **교회 선택(12/4 · 김유창 「1, 3, 4, 6은 벧엘스타일로」) → 구현 끝**: 시안 사본 `../welcome_home-design`의 새 브랜치 **`design/legacy-bethel`**(`6ac2c20`, `design/legacy-look`에서 갈라짐 · push 안 함 · 배포 안 함). 1 넓은 사진 슬라이더 · 3 처음 오셨나요? 5단계(아이콘) · 4 바로가기 칸 4개 · 6 어두운 바닥글 + 구글 지도. 2 · 5는 옛 사이트 모양 그대로. 설명 = 그 브랜치 `docs/design-legacy-look.md` 「벧엘 섞기」 절. 점검(tsc · lint · build) 통과 · 데스크톱/휴대폰 캡처 확인. 교회에 보낼 PDF = `~/Downloads/시안-벧엘섞기-홈.pdf`(저장소 밖). **미리보기 새로 만듦(12/4 · 사용자 「그렇게 해」)**: 배포 `dpl_9L9xFxTiKwUJZRjGcomXNGgvKA7p`, 교회용 공유 링크 `https://welcomehome-in3bgch2g-onaponds-projects.vercel.app?_vercel_share=z3gCXazhurVTIhuULWC39X3a3LnBwcI9`(로그인 없이 열림 확인). 12/1 공유 링크(`lerzzgj84`)는 끊김. 그 뒤 사용자 「위 아래가 안 어우러진다」 → 아래 구역 색을 위에 맞춤(`0ae6ac3` · 제목 남색 · 회색 하나 · 바닥글 남색, 비교 `~/Downloads/시안-위아래-맞춤-비교.png`) → 미리보기 다시 올림(사용자 「미리보기로 올려」 · 배포 `dpl_9gnHDyRq6sK8B18jaue39VZywi4T`). **지금 교회용 공유 링크** `https://welcomehome-okixow6i0-onaponds-projects.vercel.app?_vercel_share=mrKnA2AbG0ktopgDTIwz2k6ususWfqYP`(로그인 없이 열림 확인 · 위의 `in3bgch2g` 링크는 끊김). 그 뒤 사용자 「이런식으로 해. 하부 페이지들도 검토」 → 하위 페이지 18곳 캡처 검토 후 같은 방식으로 맞춤(시안 브랜치 커밋 · 설명 문서 「벧엘 섞기」 절, 비교 `~/Downloads/시안-하위페이지-맞춤-비교.jpg`) → 미리보기 올림(사용자 「이렇게 수정해서 발행해」 · 배포 `dpl_EeQKqQ8J7gu9ZifADB15fZdzi5oL`). **지금 교회용 공유 링크** `https://welcomehome-d23jna8kj-onaponds-projects.vercel.app?_vercel_share=8q9fClsAlRtuwqPnZuSF26EONdFeAjVi`(로그인 없이 열림 확인 · 앞의 `okixow6i0` 링크는 끊김). 운영 배포는 안 함. 그 뒤 사용자 「휴대폰 화면도 하위 페이지 다 검토」 → 19곳 검토 · 고침(시안 브랜치 커밋 · 바닥글 아래 흰 띠 · 목록 링크 누르는 높이 · 「앨범 목록」) — **이 수정은 아직 미리보기에 안 올림**(올리면 공유 링크가 또 바뀜). → **12/4 사용자 「정식 사이트에 반영해」 → 브랜치 `release/design-legacy-bethel`로 main에 PR · 운영 배포→ PR #3 병합(사용자가 `gh pr merge 3 --admin` 직접 실행 · 자동 모드가 Claude의 관리자 병합을 막음) `74fd30b` → **운영 배포 `dpl_F7Nu78f5SCxf75DuWVBbUUdmJh43`**(https://welcomehome-seven.vercel.app · 14개 페이지 200 · 깨진 그림 0 확인)**. 남은 것: ① `scope` 검사가 PR #3에서 startup_failure(파일은 11/28과 같음 · 재실행 불가) → 작업자 첫 콘텐츠 PR에서 통과하는지 꼭 볼 것 ② 표어 배너 그림 AI 생성 여부 교회 확인 ③ CLAUDE.md 「디자인 시스템」 색값(#2B3A8C)이 지금 사이트(#283891)와 다름 — 갱신 필요 ④ 시안 사본 `../welcome_home-design`과 브랜치 정리. **그 뒤 12/4** 사용자 「기존 사이트 형태도 조금은 바뀌어야」 → 고른 두 곳(머리글 한 줄 · 하위 페이지 머리 교회 사진 띠, 정도 「조금」)을 시안 사본 새 브랜치 `design/refresh`(`ddb007b`, main `74fd30b` 바탕)에 만듦 · 점검 통과 · 비교 `~/Downloads/시안-머리글-사진띠-비교.jpg`. → 사용자 「반영해」 → **PR #4 병합(사용자 직접 `--admin`) `7c1c256` → 운영 배포 `dpl_DM8vqYTDVdsv9EUGNgFNcMdDteKf`**(정식 주소 8곳 200 · 데스크톱 드롭다운 · 휴대폰 사진 띠 캡처 확인). `scope`는 PR #4에서도 startup_failure(작업 0개 · 로그 없음) — 두 번 연속, 작업자 첫 PR 전에 원인 확인 필요. 그 뒤 사용자 「사람 얼굴이 잘려서 이상해」(예배/찬양 띠) → 얼굴 큰 사진을 빼고 건물 벽 · 하늘 · 단체 사진으로, 띠 높이 `clamp(120px,15vw,240px)`(`SubFrame.tsx` 주석에 사진 고르는 기준) → **PR #5 병합 `b358187` → 운영 배포 `dpl_9tZT7RtsxxN6zWNNhdt1VK8mAp6j`**(6곳 200 · 폭 390/1199/1920 캡처 확인). 교회 앞 단체 사진을 교회앨범 · 새가족에 같이 씀 — 넓게 찍은 사진을 더 받으면 바꿀 것. 이전 **다음**: 사용자가 링크를 교회에 전달 → 의견 반영 → 확정되면 시안 브랜치를 PR로 main에 넣고 운영 배포. 대립 검토 · Codex 검토는 아직
- ③ 구글 지도 · ④ 네이버 지도는 **나중으로 미룸**(우선순위 아님)
- 협업자: `fluent44` 수락 확인(12/4), `chungpa21c`는 아직

**오늘(11/28) 끝난 것** — 하루 경과 원문은 `HANDOFF-기록.md` 「2026-11-28」
- 옛 사이트 이전 완료: 1차 m1~m6 + R2 사진 8,390개 · 361MB(1차 8,282 + 2차 새가족 사진 108 · 12/1 버킷 조회, 무료 한도 10GB의 3.6%) + 2차 이전(개인정보 · 새가족/중보기도 · 비메오→유튜브 · 설교만 자른 영상 · 고정 페이지 · 교역자 시무/파송/은퇴 · 공동체 CU 구성). `docs/migration-plan.md`
- 문의 메일(Resend) 동작 — `chungpa21c@gmail.com`으로 수신 확인. Vercel 변수는 `FORM_NOTIFY_TO` · `RESEND_API_KEY` · `NEXT_PUBLIC_MEDIA_BASE_URL` 셋만
- 저장소 공개 · 이력 작성자 전부 onapond로 다시 씀(백업 `../welcome_home-이력백업-2026-11-28.bundle`). main 규칙 id 28280771 = PR 필수 + 필수 검사 `scope`(콘텐츠만이면 바로 병합, 코드가 섞이면 onapond 검토 · 시험 PR #1/#2로 확인). 협업자 `fluent44` · `chungpa21c` 초대(수락 대기)
- 작업자 환경: 스킬 `.claude/skills/content-update` + 사람용 인계 문서 `docs/worker-setup.md`(1부 설치 · 2부 작업 규칙 · 3부 인계 사항 — 사용자가 이 주소를 작업자에게 공유). 규칙을 바꾸면 두 곳을 같이 고친다
- 보완 목록 `content/CHECKLIST.md`(가 18 = 작업자 · 나 3 = 교회 결정 → 개발자). 각 파일의 `TODO(교회 확인)` 주석은 남겨 두고 항목을 끝낼 때 지운다
- 제목 글꼴: 메뉴를 옮길 때 대체 글꼴로 보였다가 크기가 바뀌던 것 → 명조만 `font-display:block`. 공동체 `logo` 칸 신설(CU 로고 파일이 오면 작업자가 넣음)
- 마지막 배포 `dpl_HigzQ8GdkzVWYeC7D1pKU2BVZu4E`(`f8492e4`). 그 뒤 커밋은 문서뿐(배포 불필요)

**다음 할 일**
1. 도메인 인계(보완 목록 나1) — **12/1 웹처치 답 받음**(전문 · 순서는 `docs/worker-setup.md` 「도메인 인계」): 이전 가능 · 수수료 없음 · 후이즈 안 이전이면 교회 후이즈 아이디만 전달 · DNS는 A 두 개(`116.125.124.67`)뿐 · 호스팅 월납(월말 중지) · 중지 뒤 옛 사이트 못 봄 · 게시물 백업 99,000원(선택). **두 번째 답(12/1)**: 만료일은 2027-01-16이 맞음(11.27은 웹처치 착오) → **12/16쯤까지 이전을 마쳐야** 연장 없이 넘어옴 · 등록인 명의는 이미 「청파중앙교회」(관리 정보만 웹처치, 이전 뒤 교회가 변경) · 교회가 승인할 절차 없음 · **우리 회신에 후이즈 아이디가 빠져 웹처치가 기다리는 중**. 교회 후이즈 계정 만듦(12/1 · 관리자, 아이디는 교회 보관) → **세 번째 답(12/1): 도메인이 교회 후이즈 계정으로 넘어옴**(네임서버는 그대로 웹처치 · 중지 날짜는 반드시 알려 달라고 함). 다음 = 교회가 후이즈에서 도메인 확인 · 관리 정보 수정 · **만료일 2027-01-16 전 연장(이제 교회 몫)** → 새 DNS 위치 정하기(사용자 결정 · 교회 Cloudflare 권함) → 넘어오면 네임서버 변경(Vercel · R2 · Resend 기록 먼저 준비) → 옛 사이트 새 글 마지막 확인 → 그 뒤 월말로 웹처치 중지. **게시물 백업은 사지 않음(12/1 사용자 결정)** — 중지 전 새 글 확인이 마지막 기회
2. 작업자 초대 수락 확인 → 첫 작업 PR이 `scope` 통과 · 자동 병합되는지 보고 배포
3. 교회 계정 이전(P5): GitHub 조직 · Vercel 교회 계정 + Git 연동 배포(도메인과 함께 권함)
4. 선택: 이번 세션 코드 변경(글꼴 · `logo` 칸 · `scope` 워크플로)은 대립 검토 · Codex를 돌리지 않았다
6. 지도 등록(12/1 · 사용자 「1번 해줘」 — 검색 유입 방향: 지도 · 지역 검색 먼저, 말씀 · 음악이 강점): 교회 관리자가 따라 하는 순서 · 넣을 정보 · 조회 기록 = `docs/map-listings.md`(사용자가 관리자에게 전달), 보완 목록 나4. **구글 지도의 웹사이트가 교회 것이 아닌 `phcoder.rf.gd` 페이지(PayPal 후원 단추 있음)** — 교회 확인 대기. 카카오는 주인 없음 · 운영 시간이 화 · 목만 나옴. 네이버는 도구가 막혀 확인 못 함. 관리 권한 신청은 교회가 직접(고유번호증)
5. 디자인 시안(12/1 · 사용자 「그냥 원래 사이트랑 똑같이 만들어줘」 · 「결국 사이트 통일감」): 옛 사이트 모양 + 남색 네모 드롭다운 · 옆 메뉴. **main이 아니라 사본**에 있다 — 폴더 `../welcome_home-design`, 브랜치 `design/legacy-look`(`4fa6b77`, push 안 함 · 운영 배포 안 함). 드롭다운은 12/1 사용자 뜻대로 「전부 열되 마우스가 올라간 메뉴의 목록만 남색 상자」. Vercel 미리보기 `https://welcomehome-lerzzgj84-onaponds-projects.vercel.app`(로그인 보호가 걸려 있음, 미리보기에서는 폼 메일이 나가지 않음). **교회 분께는 공유 링크**를 보낸다(12/1 · 사용자 「공유 링크」 선택 · 배포 화면 Share → 「Anyone with the link」): `https://welcomehome-lerzzgj84-onaponds-projects.vercel.app?_vercel_share=KnD9JYOrAPwpkC6g7HCzRBhcYnvrGhP8` — 로그인 없이 다른 페이지까지 열리는 것 확인. Hobby는 공유 링크가 한 번에 하나뿐이라 다른 배포에 새로 만들면 이 링크는 끊긴다. 같은 창에 chungpa21c 계정의 접근 요청이 와 있음(승인 안 함 · 공유 링크로 충분). 설명 · 보는 법 · 되돌리는 법은 그 브랜치의 `docs/design-legacy-look.md`. 사용자 · 교회가 보고 반영 여부를 정한다. 벧엘 식 전면 개편 시안(도중에 멈춤)은 브랜치 `design/bethel-reference`(`4a10b46`)

**막힌 것 · 담당자 답 대기**
- 사용자: ~~웹처치에 도메인 인계 문의~~(12/1 넘어옴) · 지도 화면 여부(나2) · 계정 이전 시점(나3)
- 사용자(12/1 끝 기준): ① 새 DNS를 교회 Cloudflare로 할지 · 네임서버를 언제 바꿀지(디자인을 정한 뒤인지) ② 시안 드롭다운 모양이 괜찮은지 → 괜찮으면 교회 분께 보낼 공유 링크 만들기(Vercel 배포 화면 · 사용자가 맡기면 Claude가 Chrome으로) → 시안을 main에 반영할지 ③ 구글 지도의 `phcoder.rf.gd` 페이지가 교회 것인지 ④ 네이버 지도 상태(사람이 캡처)
- 12/1 끝 상태: main은 origin보다 로컬 커밋이 앞서 있다(문서뿐 · push 안 함 — main은 PR 규칙). 시안 사본 브랜치도 push 안 함. 시안 개발 서버(3100)는 껐고 사진 서버(4100)는 켜 둔 채다. 시안 사본의 개발 서버는 CSS를 고쳐도 옛 것을 내보낼 때가 있다 — `.next/dev`를 지우고 다시 켠다
- 교회: CU 로고 파일 · 홈 첫 화면 큰 원본(지금 1000px) · 큰 담임목사 사진 · 보완 목록 「가」 답 · 청소년부 사진(미성년자) 공개 여부

## 2026-11-28 「지금 상태」 원문 (11/28 저녁 마무리 때 옮김)


**R2 연결 끝 (11/28 · 이전 m4)** — 교회 Cloudflare 계정(`chungpa21c@gmail.com`, 계정 ID `20c857021f064823e1d0369000396b98`)에 버킷 `chungpa-media`(아시아 태평양 · Standard). 사진 8,282개 · 357MB 업로드, r2.dev `https://pub-81316758abd24473bf4c850d33e94ed5.r2.dev`. Vercel Production `NEXT_PUBLIC_MEDIA_BASE_URL` 넣고 재배포(`dpl_5EBDoarUo3fR7zH5PyRvPCdKSMuX`) → 운영 갤러리 R2 사진 237개 주소 · 표본 12장 200 · 화면에서 깨진 사진 0. 자세한 것 `docs/migration-plan.md` m4
- 요금: R2에는 결제 상한이 없다 → 예산 알림 「R2 요금 발생 알림」 $1 → `chungpa21c@gmail.com`. 무료 한도(10GB · 쓰기 100만 · 읽기 1,000만/월) 안
- 업로드 키: R2 계정 토큰 `chungpa-media-upload`(이 버킷만 객체 읽기 · 쓰기, 기한 없음) → 이 맥 `aws` 프로필 `chungpa-r2`에만 있음(저장소에 없음)

**다음 할 일 — 2차 이전 (11/28 사용자 「원사이트에서 살아있던건 다 옮겨 · 비메오 살리고 · 개인정보 다 넣어」)** — 계획 · 결정은 `docs/migration-plan.md` 「2차 이전」 절
- 저장소 비공개로 바꿈(11/28). m2 개인정보 그대로 · m4 새가족 38 · 중보기도 108(소식 분류, 사진 R2) · m3 비메오 → 유튜브 267건 연결 · 영상 없는 글 179건 삭제 · m3-2 설교 글 105건을 예배 실황 → 설교만 자른 영상으로(설교 영상이 없는 옛 글 주일 67 · 금요 71은 실황 그대로 — 사용자 「옛날 자료는 그냥 둬」) · m5 옛 고정 페이지(예배 시간 · 장소를 옛 사이트대로 고침, 소개 비전 옛 글, 문의 쪽 온라인 헌금 계좌) 끝. m6 확인 끝(고칠 것 없음). m7 Codex 1차 「고칠 것 있음」 → 중간 2 · 낮음 #3 #4 #9 #10 고침(나머지 낮음 기록만, migration-plan). Codex 재판정은 41분 멈춰 끊음(사용자 「너무 오래 걸리면 끊고 진행해」 — 원인: `codex exec`가 표준 입력을 기다림, 다음부터 `< /dev/null`) → 재판정 없이 배포 · push. 그사이 린트 오류(소식 `?category=` effect) 발견해 고침
- **m8 교역자 · CU (11/28 사용자)**: 교역자 소개를 시무 · 파송 · 은퇴로 나누고 사진을 카드 폭 세로 사진으로(`staff.yaml` `status`, 변환기 `staff_status`). 공동체를 교육위원회 관리 앱(church 프로젝트, Supabase `church_cont_project` — 브라우저 대시보드로 SELECT만) 부서 구성대로: CU(연합) · 청소년부 · 1청년 · 2청년 · CU 워십팀. 사진 = 관리 앱 부서 사진 3장(청소년부 · 1청년 · 2청년, GPS 지운 webp) + 옛 앨범 2장. 청소년부 사진은 미성년자 얼굴 — 공개 여부 운영진 확인 필요
- **배포 (11/28 오후)**: `dpl_BAhBwaZv6dYxs6gG4ndG2ucGoN6N` → 운영 확인(공동체 · 교역자 · 소식 분류 200). 저장소를 비공개로 바꾼 뒤 Vercel 무료판이 「커밋 메일이 GitHub 계정과 안 맞음」으로 막음 → 이 맥 전체 git 이름 · 메일을 `onapond` · onapond GitHub noreply 메일로 바꿈(`~/.gitconfig`, 사용자 「달밤 계정 쓰지 마」). 예전 커밋에는 옛 이름이 남아 있음(이력 재작성 안 함). `vercel` · `codex`는 `< /dev/null`로 돌린다(입력 대기로 멈춤)
- **11/28 오후 2**: 청소년부 사진 → 2026 CU 수련회 단체 사진(미성년자 얼굴이 크게 나오는 사진 안 씀). 글씨 대비 검수(19종 페이지 × 휴대폰 · PC 폭, 배경색 대비 계산) → 공동체 「참여하기」(남색 위 남색 · 검정 글씨)와 소개 번호 01~06 고침(`SectionHeader onDark`). 배포 확인. 지도: 사이트에 지도 화면이 없고 카카오 · 네이버 링크 버튼만 있음(앱 키 없음) — 지도 넣는 방법은 사용자 결정 대기
- Vercel은 개인 계정(`onaponds-projects`) 유지 — 교회 Vercel 계정은 가입만 됨, P5에서 GitHub 조직과 함께 옮긴다(사용자 동의 11/28). 비공개 조직 저장소는 Vercel 무료판 Git 연동이 안 되므로 그때 다시 정함
- **11/28 사용자 결정: 소유권 · 배포 = 교회 계정, 개발 = 개인 계정(onapond)**. 저장소 협업자로 `zenapple96@gmail.com`(GitHub `fluent44`, 파일 업로드 · 수정 담당) 초대 — 수락 대기. 지금은 push ≠ 배포라 그분 수정은 onapond가 배포해야 반영. 주의: Vercel 무료판 + 비공개 저장소는 소유자 아닌 사람의 커밋 배포를 막음(11/28 막힘과 같은 이유) → 교회 계정 이전(P5) 때 저장소 공개 여부 · 배포 방식을 함께 정한다
- **11/28 사용자 결정: 교회 계정 · fluent44 수정은 반드시 검토 거쳐 main 병합** → GitHub 브랜치 보호는 비공개면 유료 → **저장소 공개**로 결정. 공개 전 검사: 이력 전체(파일 4,139개)에 키 · 토큰 · 주민번호 · 카드번호 없음. 커밋 작성자 개인 메일(달밤 129 · Shin Yohan 12) → 사용자 승인으로 **이력 165개 작성자를 onapond로 다시 씀**(내용 트리 동일, 문서 속 옛 커밋 번호 118곳을 새 번호로). 옛 이력 백업 = `../welcome_home-이력백업-2026-11-28.bundle`. 강제 push(사용자) → **공개 전환 · main 규칙(id 28280771: PR + 승인 1 · 마지막 push 뒤 승인 · 강제 push · 삭제 금지, 관리자 onapond만 우회) 끝**. GitHub 이력 작성자 전부 onapond 확인. 교회 계정 = GitHub `chungpa21c`(`chungpa21c@gmail.com`) 협업자 초대 — 수락 대기(fluent44와 같이 쓰기 권한, main은 PR + 승인)
- **작업자 Claude 환경 (11/28 사용자 「교회 작업자가 직접 클로드로」 · 「pdf 업로드 등도」 · 「한번에 업로드」 · 「거기도 클로드를 쓰니까」)**: 전용 변환 도구는 만들지 않고 규칙 스킬 하나 — `.claude/skills/content-update/SKILL.md`(범위 · 브랜치 → `check:content` → PR · 종류별 파일 위치 · 사진 webp 1600/2400px · PDF). 작업자 사진은 R2 키가 없으니 저장소 `public/images/...`에 둔다. 다음: 작업자 초대 수락 → 실제 한 번 해 보기(홈 첫 화면 원본 사진). 작업자 컴퓨터 설치 안내 = `docs/worker-setup.md`(작업자의 Claude Code가 읽고 실행: git · Node 24 · gh 설치 → 작업자가 gh 로그인 → 초대 수락(API) → 저장소 받기 → 저장소 전용 noreply 커밋 이름 → `npm ci` · 검사). README 「콘텐츠 고치기」에 한 줄
- **main 규칙 바꿈 (11/28 사용자 「일반적인 업로드는 다 할 수 있게하고 코드단 수정만 바로 병합 못하게」)**: GitHub 경로별 push 막기는 조직 · 비공개 저장소 전용이라 못 씀(422) → PR 필수(승인 0) + 필수 검사 `scope`(`.github/workflows/scope.yml`, `pull_request_target`이라 PR이 검사 파일을 고쳐 통과시킬 수 없음). 자동 병합 · 병합 뒤 브랜치 삭제 켬. 규칙 id 28280771 갱신 끝(「main 보호 — 콘텐츠는 바로, 코드는 검토」: 삭제 · 강제 push 금지 · PR 필수 승인 0 · 필수 검사 scope). 시험 PR #1(콘텐츠만) 통과 · 병합 가능 / #2(src 1줄) 실패 · 병합 막힘 확인 후 둘 다 닫음
- **제목 크기 · CU 로고 (11/28 사용자 「메뉴에서 넘어갈 때마다 폰트 크기가 달라」 · 「cu는 cu 로고 사용해」)**: 제목 크기는 코드상 전부 같음(휴대폰 30px · PC 36px). 원인 = 명조 글꼴을 쪽마다 필요한 글자 조각만 받는데 `font-display:swap`이라 새 쪽 제목이 대체 글꼴(맥 AppleMyungjo · 아이폰 고딕)로 먼저 보였다가 바뀜 → 명조만 `block`(생성 스크립트 `FONT_DISPLAY` + CSS 124개). 배포 `dpl_3gjV8ccx79adaKiFUmM3FZo4iKU8` 확인. **CU 로고 파일 없음**(저장소 · 옛 사이트 자료 · 관리 앱 · 다운로드 폴더) → 사용자에게 파일 받기 대기. 받으면 공동체 CU 카드 · 홈 공동체 카드에 넣는다
- **보완 목록 · 도메인 (11/28 사용자 「보완 결정해야 할 것도 정리해서 교회 작업자가 할 수 있게」 · 「버셀 앱 도메인을 기존 사이트 도메인으로 연결 · 도메인만 인계받아 우리가 관리」)**: 흩어진 `TODO(교회 확인)` 18곳을 `content/CHECKLIST.md` 하나로(가 = 작업자 18개 · 나 = 교회 결정 → 개발자 3개). 작업자 스킬에 「보완 목록」 절, 설치 문서에 예시 한 줄. CU 로고는 `community.yaml` `logo` 칸(새 형식, 부서 이름 옆 · 홈 카드 사진 위) — 작업자가 파일만 넣으면 됨. 도메인 조회: 등록 기관 후이즈(Whois Corp.), DNS 웹처치(`dns.webchurch.co.kr`), 등록인 가려짐, **만료 2027-01-16**, 도메인 메일(MX) 없음 → 웹처치에 명의 · 관리 권한 인계 문의(사용자가 함). 인계받으면 Vercel 도메인 추가 · DNS · R2 커스텀 도메인 · Resend 도메인(P6)
- **작업자 인계 문서 하나로 (11/28 사용자 「아까 공유한 md 파일에 다 넣어. 파일 규칙 등, 인계사항 등등」)**: `docs/worker-setup.md`(공유한 주소 그대로) = 1부 설치 · 2부 작업 규칙(스킬 내용을 사람용으로 옮김 — 바꾸면 두 곳 같이) · 3부 인계 사항(현황 · 계정 · 보완 목록 표 · 도메인 현황과 웹처치 문의 7가지 · 앞으로 할 일). 진행 표시는 계속 `content/CHECKLIST.md`(작업자가 고칠 수 있는 범위)

**막힌 것 · 담당자 답 대기**
- ~~Resend 키~~ 11/28 끝: Resend 계정 = 교회 메일(`chungpa21c@gmail.com`), Vercel `RESEND_API_KEY` 넣음 · `FORM_NOTIFY_TO` = 교회 메일(도메인 등록 전에는 Resend가 가입 메일로만 보냄). 운영 문의 폼 테스트 1건 `ok:true`. 다른 주소로도 받으려면 Resend에 도메인 등록(P6). Sanity 환경 변수 3개 삭제(11/28 사용자 승인) — Vercel 변수는 `FORM_NOTIFY_TO` · `RESEND_API_KEY` · `NEXT_PUBLIC_MEDIA_BASE_URL` 셋만
- 교회 확인 사실: (예배 시간 · 장소 · 헌금 계좌는 11/28 옛 사이트 그림대로 넣음) 주차 · 점심 · FAQ · 목사 소개 · 신앙고백 · 우편번호 · 좌표 · 큰 담임목사 사진(교회 메일은 `chungpa21c@gmail.com`으로 바꿈, 사용자 11/27)

**옛 사이트 이전 (`docs/migration-plan.md`)**: m1 스키마 · m2 변환기 · m3 사진 · m5 옛 주소 · **m6 확인 · m4 R2 업로드(11/28) 끝** — 이전 완료.
- 이전 준비 Codex 판정 9번째 통과(`docs/reviews/2026-11-27-migration-prep-codex-9.md`). 검토 종료 기준 = `docs/검토규칙.md` ㉑(변환기 지적 중 git으로 되돌릴 수 있는 것은 「낮음」 기록만)
- m6(11/27 저녁): 브라우저 표본 21쪽 이상 없음, 옛 글 1,357건 · 사진 키 7,961개 전부 있음. Codex 1차 「고칠 것 있음」(설교 제목이 본문 「▶ 설교제목」으로 바뀜 · 다른 설교일이 지워짐) → 변환기 고쳐 다시 변환(`27ab74c` · `fca9693`), **2차 판정 통과**(`docs/reviews/2026-11-27-m6-codex-2.md`). 낮음 3건 기록만(m6 절)
- 변환기를 다시 돌린 뒤에는 `git status -- content public/bulletins`로 바뀐 것만 확인하고 커밋(`scripts/migrate/README.md`)


## 2026-11-27 「지금 상태」 원문 (11/27 저녁 마무리 때 옮김)

**다음 할 일 (11/28)** — 사용자 「내가 직접해야할 건, 내일 할거니까」
1. 사용자: Cloudflare R2 켜기(카드) → 버킷 `chungpa-media` → r2.dev 공개 주소 허용 → 버킷 한정 「객체 읽기 및 쓰기」 API 토큰 → `! aws configure --profile chungpa-r2`(region `auto`, 키는 Claude에게 안 보임) → r2.dev 주소 · 계정 ID 전달
2. Claude: `aws s3 sync ../chungpa21-crawl/media/out s3://chungpa-media --endpoint-url https://<계정ID>.r2.cloudflarestorage.com --profile chungpa-r2`(8,282개 · 357MB) → Vercel Production `NEXT_PUBLIC_MEDIA_BASE_URL` = r2.dev 주소
3. Claude: **14:30 이후** `vercel --prod --yes --archive=tgz --scope onaponds-projects`(11/27 Hobby 하루 업로드 5,000개 한도에 걸림)
4. ~~이전 준비 Codex 판정~~ — **아홉 번째에서 통과**(11/27 저녁, `docs/reviews/2026-11-27-migration-prep-codex-9.md`). 3~8번째 「고칠 것 있음」은 모두 고침
4-1. **m6 확인 끝**(11/27 저녁) — 브라우저 표본 21쪽 이상 없음, 옛 글 1,357건 전부 옮겨짐, 사진 키 전부 있음. 유튜브 비공개 · 삭제 영상 21건은 옛 사이트와 같아 그대로(목록은 `docs/migration-plan.md` m6). Codex 1차 「고칠 것 있음」(설교 제목 · 설교일) → 변환기 고쳐 다시 변환, **2차 판정 통과**(`docs/reviews/2026-11-27-m6-codex-2.md`) · 그 낮음 1건도 고침. 이전 m1~m6 중 남은 것은 m4 R2 업로드(내일)뿐
5. 교회 확인 사실 모으기(예배 시간 · 주차 · 점심 · 헌금 계좌 · 우편번호 · 좌표 · 큰 목사 사진). 교회 메일은 `chungpa21c@gmail.com`으로 바꿈(사용자 11/27)
6. Vercel에 `RESEND_API_KEY` 없음 → 폼 메일이 안 감. 사용자가 Resend 키를 넣어야 함

**끝난 것 (11/27 오후)**: 머리글 설명 대비 · 모바일 방문 단계 세로선(`8444e7a`), **m5 옛 주소 연결**(`67e0645` — `/modu/*` 라우트 핸들러, 게시물 1,498건 308, 검사 `node scripts/check-legacy-redirects.mjs`). 「3년의 발걸음」 섹션 흐림은 전체 캡처 착시(실제 정상).

**목표 (사용자 11/27)**: 리팩토링해 실제로 쓸 수 있는 수준으로 만든 뒤, **교회 관리자가 Claude Code로 내용을 고치게** 한다. 관리자는 GitHub 팀으로 초대하고, Supabase · Vercel 등은 결국 교회 계정에서 관리한다.
- 계정: 지금은 사용자 개인 계정 여러 곳에 섞여 있음(`onapond` 아래 `church` 청년부 교적 · `onfamily` 전교인 출석 등). **우선 사용자 계정으로 작업**하고, 정리 · 이전은 나중에 한 곳으로 몰아서 한다. 함께 작업할 사람 = 교회 직원 계정 1 + 교회 직원 개인 계정 1.
- **배포 단계에 비용이 생기면 안 된다**(사용자 11/27).

**사용자 결정 (11/27)**
- Sanity CMS는 걷어낸다. Vercel + Supabase 안에서만 운영한다.
- **콘텐츠(설교 · 공지 · 일정 · 주보)는 저장소 파일(`content/`)** 로 둔다 — Claude Code가 직접 고치고 git이 이력 · 되돌리기를 맡는다.

- **저장소 공개 OK · 홈페이지는 Supabase 안 씀**(폼 = Resend 메일). 소유권은 교회(교회 계정이 GitHub 조직 · Vercel · Supabase 생성), 개발 주도권은 개발자, 직원 1명은 콘텐츠 업데이트 자동화만. Vercel Pro는 필요하면 올리는 선택지(사용자 11/27) — CLAUDE.md 「운영 모델」 절

- **옛 사이트(`www.chungpa21.org`, 11/27 다시 응답 200)를 전부 옮긴다. 옛날 사진도 볼 수 있어야 한다.**
- **사진 = Cloudflare R2**(10GB 무료 · 전송료 0 · 카드 등록 필요). 정식 공개 주소는 R2 커스텀 도메인이라 `chungpa21.org` DNS를 Cloudflare로 옮겨야 함(`r2.dev`는 속도 제한 · 운영 금지) → P6 도메인 전환 때 함께. 사진은 올릴 때 줄여서(썸네일 + 1600px webp) Vercel 이미지 최적화 사용량을 쓰지 않는다.
- **주보 PDF = 저장소 + 올릴 때 압축.**

**비용 제약 조사 (11/27 웹 확인)**
- Vercel Hobby: **비공개 저장소**는 커밋 작성자가 Hobby 팀 주인일 때만 배포된다. 조직 소유 비공개 저장소는 Hobby에서 배포 불가. 공개 저장소이거나 Pro($)여야 함 → 직원 2명이 커밋하려면 **저장소 공개**가 무료 조건.
- Supabase Free: 활성 프로젝트 **2개 한도**(주인 · 관리자인 조직 전체 합산), 1주 활동 없으면 일시정지. `church` · `onfamily`가 이미 있으면 홈페이지용 새 프로젝트 자리가 없을 수 있다.
- → 채택: 홈페이지는 Supabase 없이 — 콘텐츠 · 사진은 저장소, 폼은 기존 Resend 메일(S3 코드 있음). 교적 · 출석 DB와 공개 홈페이지를 한 프로젝트에 섞지 않는다.

**이 폴더 상태**
- git: origin `onapond/welcome_home`, main 추적 · push 완료(`3f17c06`까지). 배포는 여전히 CLI뿐(Git 연동 없음).
- `node_modules` 설치됨. `.env.local` 없음.
- 이 문서가 가리키는 `CONTENT_IMPORT.md` · `scripts/import/` · `../chungpa21-crawl/`(구 사이트 자산 1.14GB)은 **이 컴퓨터에도 원격에도 없다** — 8/21 작업한 다른 컴퓨터에만 있을 수 있음. 다시 만들기 전에 그쪽부터 찾을 것.

**끝난 것: 하네스 셋업 (11/27)**
- `.claude/harness.conf` — 인계 = 이 절(`HANDOFF_SECTION=지금 상태`), CHECK = `npx tsc --noEmit && npm run lint && npm run build`
- `docs/검토규칙.md` — 21개 규칙(㉑ 검토 종료 기준 11/27 추가)(디자인 시스템 · 도메인/URL · S7 렌더링 · 운영), 전부 출처 표기. Sanity 의존 추가 금지 포함
- CHECK 첫 실행: tsc 0 · lint 0 · build 성공(15페이지)
- 마지막 대립 검토 = 없음

**끝난 것: P0 정리 (11/27)**
- 옛 에이전트 문서(`architect` · `cms` · `frontend` · `qa` · `PROMPTS` · `QA_REPORT`)를 `docs/archive/`로. 루트 중복 로고(`청파로고.png` = `public/images/logo.png` 동일 해시) 삭제
- CLAUDE.md: 기술 스택 콘텐츠 줄 · 「에이전트 지시사항」→「운영 모델」

**로드맵**: P0 정리 → P1 콘텐츠를 `content/` 파일로 + Sanity 제거 → P2 폼 저장 → P3 실제 콘텐츠 · 빠진 페이지 → P4 관리자 작업 환경(안내 문서 · 명령 · 범위 제한 · 자동 점검 · Git 연동 배포) → P5 계정 이전 · 직원 초대 → P6 QA · `chungpa21.org` 전환

**사용자 지시 (11/27)**: 「지금 구조 그대로 가지 않는다. 변경할 것을 먼저 바꾸고 마이그레이션한다. 리팩토링은 검수한다. 병렬로 가능한 것은 바로 진행.」

**리팩토링 R** — 이전보다 먼저
- R0 ✅ `642efec` 콘텐츠 계층 `src/lib/content/` · `src/lib/media.ts` · `content/site.yaml` (+ `5cfa116` 하위 라우트와 겹치는 id 거부)
- R1 ✅ `e5ba9f7` 설교 · 찬양 · 소식 · 주보 · 갤러리 라우트 content 기반 정적 생성, `src/lib/sanity` 삭제. 샘플 파일은 이전 때 지울 것(`content/*/` 중 `_template.md` 외 전부 샘플)
- R2 ✅ W2 합침: 교회 정보 → `site.yaml`, 페이지 문구 → `content/pages/*.yaml`(home · location · about · community · visit · service-times · contact), `history.yaml` · `staff.yaml`, `src/lib/{pages는 content/pages.ts, icons, nav, site-summary}.ts`, `SiteProvider`. 연혁은 /about 안 10년 단위 접이식. `TODO(이전)` 표시 = 옛 사이트 확인 전 문구
- R3 ✅ Sanity 패키지 5개 · `sanity/` · `/studio` · 시딩 스크립트 · `ClientLayout` 삭제, env 예시에 `NEXT_PUBLIC_MEDIA_BASE_URL`. `6f11f51` GitHub Actions 점검
- R4 검수 진행: Codex · 대립 검토 둘 다 「고칠 것 있음」(`docs/reviews/2026-11-27-refactor-{codex,reviewer}.md`) → A(콘텐츠 검증 · 이미지 · 폼 · `content/README.md`) · B(헤더 · 메타데이터 · 목록 문구 `content/pages/lists.yaml` · 접근성) 병렬 수정 후 합침. 문서 `82fc43b`
  - 주요 변경: gray-matter 제거(자체 머리말 분리), YAML `CORE_SCHEMA`(날짜 문자열 유지 · 달력 검사 · KST), strict 스키마 + 한국어 오류, 빌드 때 `validateAllContent()`(sitemap.ts에서) 전부 검사, `images.unoptimized: true`, 직원 연락처는 `publishContact: true` 없으면 오류
  - 점검: tsc 0 · lint 0 · build 35페이지 · 17경로 200/404 · 폼 API null 본문 400
  - **브라우저 확인(11/27)**: 상세 페이지 흰 헤더 · 갤러리 확대 보기(화살표 · Esc · 포커스 복귀) · 900px 모바일 메뉴(포커스 이동 · Esc · 스크롤 잠금) · 390px 14페이지 가로 넘침 없음 · 콘솔 오류 없음 · 소식 사진(머리말 + 본문) 표시 · 푸터 공동체 링크
  - 재판정 2차(`-codex-2.md`) · 3차(`-codex-3.md`) 지적 수정 합침(`3cf428a` · `ab27cb3`): 커밋 전 콘텐츠 검사(`.githooks/pre-commit` · `npm run check:content` · `scripts/setup-hooks.mjs`는 hooksPath가 비었을 때만 설정), 경로에 공백 · 제어문자 · `?#%` 거부(하이픈 사용), 주보 iframe은 보관소 키 · `/`경로 PDF만(https PDF는 링크), `{{ }}` 여분 괄호 오류, 폴더 자리 파일은 한국어 오류
  - 4차(`-codex-4.md`, 중간 2 · 낮음 4) 수정 합침: 기존 `.git/hooks` 훅이 있으면 hooksPath를 바꾸지 않음, 미디어 경로에 `{ }` · 앞뒤 공백 · 유니코드 제어 · 공백 문자 금지(오류에 U+XXXX), 폴더 안 읽기 오류를 파일별로 수집. 알려진 한계: 사진 설명에 굵게 · 기울임을 쓰면 잘못된 경로를 놓침(직원 안내서에 금지로 적음)
  - 5~7차(`-codex-5.md` ~ `-codex-7.md`): 훅 설치를 「깨끗한 환경에서만 `.githooks` 켜기, 그 밖에는 바꾸지 않고 켜는 명령만 알림」으로 단순화, 콘텐츠 파일의 U+0000 거부(줄 번호 CR · CRLF 기준). 7차에서 지난 18건 모두 고쳐짐, 남은 2건(작업 트리별 · 중복 hooksPath)은 README에 확인 명령을 적어 마감
  - **R4 검수 마감(11/27)**. 알려진 한계: 사진 설명 안 굵게 · 기울임(안내서에 금지로 적음)
  - 빌드가 Google Fonts 내려받기 실패로 가끔 깨짐(11/27 약 6회 중 2회, 재시도하면 통과) → `next/font/local`로 글꼴을 저장소에 두는 것을 제안함(사용자 결정 전)
  - **옛 사이트 목록 수집 끝(11/27)**: 수집기 `scripts/migrate/crawl.py`(이어 받기 · 캐시, 사진은 HEAD로 크기만), 자료는 저장소 밖 `../chungpa21-crawl/`(`inventory.md` · `notes.md` · `boards/*.json` · `binaries.json`, 51MB — 개인정보가 있어 저장소에 넣지 않음)
    - 게시판 12개: 주일예배 415 · 금요예배 72 · 찬양 94 · 앨범 238(사진 3,764) · 새가족소개 38 · 특별영상 210 · 중보기도 108 · 일정 58 · 소식 270 · 주보 141(PDF 36.7MB) · 연혁 202 · 섬기는 분 12
    - 영상 YouTube 365 · Vimeo 433. 파일 4,350개 약 1.03GB(사진 중앙값 166KB, 긴 변 중앙값 1000px)
    - 개인정보: 섬기는 분 전화 · 메일(4명), 작성자 IP(922건), 새가족 사진 · 이름, 중보기도 내용, 소식 12건에 전화번호 형태, 연혁 · 소식의 세례 · 등록 명단
    - 8/21 수치와 어긋나는 것(앨범 글 수 · 영상 · 파일 수)은 `notes.md`에 미확인으로 적힘
  - **사용자 결정(11/27)**: 중보기도 · 새가족소개는 옮기지 않음(원본은 저장소 밖 보관만, 작성자 IP는 버림, 섬기는 분 연락처는 비공개 기본값 유지) · Vimeo 재생 지원 추가 · 글꼴을 저장소에 넣음(`next/font/local`) · push 완료
  - 글꼴 저장소화 합침: `public/fonts/noto-serif-kr/`(범위별 woff2 124개 · OFL, 약 6.6MB) + `src/app/fonts/noto-serif-kr.css`, 다시 받기 `scripts/fonts/fetch-noto-serif-kr.mjs`, `/fonts/*` 30일 캐시(`next.config.ts`). 빌드가 구글 글꼴에 의존하지 않음. Pretendard는 실행 때 jsDelivr에서 받음(빌드 무관)
  - Vimeo 지원 합침: 설교 · 찬양에 `video:`(유튜브 · 비메오 주소), 선택 `thumbnail:`(없으면 남색 기본 표지 + Play), 예전 `youtube:`도 유지
  - m1(영상 묶음 `/news/videos` · `thumb:` 필드) · m3(사진 4,141장 → 1600px + 480px, EXIF · GPS 제거, 저장소 밖 `../chungpa21-crawl/media/`) 끝
  - **Vimeo 재결정(11/27)**: 표본 20건 지금도 전부 403 → 사용자 「글만 옮기고 코드는 둠」. 검토규칙 ⑱ 갱신
  - **m2 끝(11/27)**: `scripts/migrate/convert.py`로 옛 게시판 → `content/` 이전 커밋. 설교 487(주일 415 · 금요 72) · 찬양 94 · 영상 210 · 앨범 238 · 일정 58 · 소식 270 · 주보 141(PDF 141건 `public/bulletins/`) · 연혁 202 · 섬기는 분 12. 샘플 파일은 지움. 보고서는 저장소 밖 `../chungpa21-crawl/convert-report.md`
    - **사용자 결정(11/27)**: 개인 이름(교인 동정 · 세례자 명단 · 특송자)은 그대로 옮김. 집 주소만 `(주소 생략)`으로 뺌 — 13건(소식 9개 글, 판단 불확실 1건 포함), 행사 장소 주소 15건은 둠. 전화 가림 · IP · 작성자 아이디 버림 · 직원 연락처 생략은 그대로. 그 밖의 개인정보 검토는 새 사이트에서 나중에(계좌 모양 14 · 차량번호 모양 3은 세기만 함)
    - **주보 PDF 23건**: OCR로 개인 휴대전화(22) · 집 주소(1)가 보였지만 사용자 결정(11/27) 「그대로 넣음 · 개인정보는 새 사이트에서 다시 검토」 → 141건 전부 커밋. `convert.py` `PDF_HOLD`는 빈 목록(필요하면 id를 넣어 뺌)
  - **두 번째 판정 지적 수정 합침(11/27, `9bbcce1` · `0f1f82d`)**: 방문일 서버 검증(KST) · 동의 문구 · 대비 · llms.txt · 시각 갱신 · sitemap lastmod · favicon · IP 삭제 / 변환기 PDF 캐시(오프라인 재실행에도 PDF 유지) · 태그 깊이 · 소식 대표 사진 · 임시 파일 · sameFileAs · 상대 링크. 세 번째 판정 아직
  - **랜딩 실제 사진(11/27)**: 옛 사이트 앨범에서 골라 `public/images/site/`(저장소, 8장 · 약 0.6MB)에 둠 — 히어로 3(몽골 비전트립 · 전교인수련회 · 부활절 칸타타) · 새가족 · 공동체 3 · 담임목사(185×219 작음, 큰 사진 받으면 교체). 앨범 · 소식 · 섬기는 분 사진(보관소 키)은 R2 연결 전까지 깨져 보임
  - **배포 막힘(11/27 14:20)**: Vercel Hobby CLI 하루 업로드 파일 5,000개 한도 초과(첫 시도에 `.vercelignore` 없이 올림) → 24시간 뒤 `vercel --prod --yes --archive=tgz --scope onaponds-projects`. `.vercelignore` = 허용 목록(빌드에 필요한 것만)
  - **개선 점검 · 적용(11/27)**: `docs/improvement-audit-2026-11-27.md`. SEO(OG 이미지 · JSON-LD · RSS · llms.txt · 아이콘 · 글꼴 자체 제공 · 영상 facade) · 디자인(keep-all · 대비 · 바로가기 · 하단 고정 버튼 · 길찾기 · 공유 · /visit 단계 · 방문 희망일 · `/privacy`) 합침. 교회 확인 TODO: 예배 · 주차 · 점심 · FAQ 문구, geo · 우편번호, 처리방침 보유기간 · 책임자 · 시행일, 헌금 계좌, 카카오톡 채널
  - 다음: m4 R2 업로드(사용자 Cloudflare 계정 필요) · m5 옛 주소 연결(legacy → 새 주소) · m6 브라우저 확인
- 라우트는 전부 정적(`dynamicParams=false`). 사진은 next/image 최적화 안 씀. 「다가오는 일정」은 클라이언트에서 거를 것

