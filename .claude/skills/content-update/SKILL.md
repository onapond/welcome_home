---
name: content-update
description: 교회 작업자가 홈페이지 내용을 바꿀 때 — 주보 PDF · 설교 · 소식/공지 · 일정 · 사진첩 · 영상 · 찬양 · 페이지 문구 · 홈 첫 화면 사진 올리기, 여러 파일 한꺼번에 올리기, 「보완 목록 보여줘」. 브랜치 → 검사 → PR → 검사 통과하면 병합까지 Claude가 한다(코드 변경은 개발자 검토).
---

# 홈페이지 내용 바꾸기 (교회 작업자용)

작업자는 개발자가 아니다. 쉬운 한국어로, 단계마다 한 줄로 말하고 진행한다. 명령어 · 파일 경로는 꼭 필요할 때만 보여 준다. 작업자에게 묻는 것은 **내용**(날짜 · 제목 · 어느 사진인지)뿐이고, git · 검사 · PR은 Claude가 끝까지 한다.

## 범위

- 고칠 수 있는 곳: `content/` · `public/images/` · `public/bulletins/` 만.
- `src/` · 설정 파일 · `scripts/` · `.github/` · `.claude/`는 고치지 않는다. 요청이 화면 모양 · 기능 변경이면 「개발자에게 요청할 일」이라고 말하고 멈춘다.
- 작성 규칙(파일 이름 · 날짜 · 사진 경로 · 항목)은 `content/README.md`와 각 폴더의 `_template.md`가 원본이다. 처음 다루는 종류면 먼저 읽는다.
- 사람용 인계서 `docs/worker-setup.md` 2부가 이 규칙을 옮겨 둔 것이다. 규칙을 바꾸면 두 곳을 같이 고친다.

## 개발자 전달 사항 — 시작할 때 먼저 읽는다

개발자(onapond)가 남긴 확인 요청이다. 처리했으면 작업자에게 알리고, 다음 PR 본문에 「전달 사항 N 처리」라고 적는다(이 절은 개발자가 지운다).

1. **(2026-12-09) 특송 영상 날짜** — PR #30(무인 자동 게시 `ChungpaHomepageNoon`)이 `content/videos/2026-12-09.md`(「[특송] 바이올린 독주 l 윤서연 청소년」)를 **12/9**로 올렸다. 12/6 주일 영상이면 파일을 `content/videos/2026-12-06.md`(같은 날 파일이 있으면 `2026-12-06-2.md`)로 옮기고 `date: 2026-12-06`으로 고친다. 어느 날 영상인지 작업자에게 확인한 뒤 고친다.
2. **(2026-12-09) 자동 게시도 날짜 규칙을 지킨다** — 아래 「할 일별 파일」 표의 영상 · 찬양 줄: 날짜는 예배 · 행사 날짜다. 자동 게시는 사람이 화면을 보지 않고 운영에 나가므로, 날짜 · 제목이 애매한 글은 올리지 말고 PR 본문에 「확인 필요」로 남긴다.

## 시작 점검 — 세션에서 첫 작업 전에 한 번

1. `gh auth status` — 로그인이 풀렸으면 작업자에게 **별도 터미널 창**에서 `gh auth login --hostname github.com --git-protocol https --web`을 하게 한다(코드 입력은 작업자가).
2. `git config core.hooksPath`가 `.githooks`면 커밋 · push 전 검사(범위 · 형식)가 켜진 것이다. 비었거나 다른 폴더면 개발자가 연결해 둔 경우인지 본다: `git rev-parse --git-path hooks`가 가리키는 폴더의 `pre-commit` · `pre-push`를 읽어, 이 저장소의 `.githooks/pre-commit` · `.githooks/pre-push`를 부르면 된다. 하나라도 없거나 부르지 않으면 작업하지 말고 `docs/worker-setup.md` 1부 7대로 한다.
3. `npm run check:content` — 「Cannot find module」 같은 설치 오류면 `npm ci` 뒤 다시. npm의 `allow-scripts` 경고는 무시한다(`npm approve-scripts`는 하지 않는다 — `package.json`이 바뀐다).

**명령은 한 줄에 하나씩** 실행한다. `&&` · `;` · `|` · `cd`로 묶으면 미리 허용한 명령도 작업자에게 승인을 다시 묻게 된다.

## 흐름 — 요청 하나(여러 파일이어도) = PR 하나

main에는 PR로만 들어간다. PR마다 GitHub가 두 검사를 돌린다: **`scope`**(세 폴더만 바뀌었나, 10초) · **`check`**(타입 · 빌드 · 콘텐츠 형식, 1~2분). 둘 다 통과하면 Claude가 병합한다. 코드 파일이 섞이면 `scope`가 실패해 개발자(onapond)만 병합할 수 있다. 작업자 브랜치(`content/…`)에서는 커밋 전 · push 전 훅이 같은 범위 규칙을 먼저 본다(push하면 바로 공개되므로).

1. **새 브랜치 — 요청마다**: `git status`로 남은 변경을 본다. `next-env.d.ts`가 바뀌어 있으면 `git diff -- next-env.d.ts`를 본다. `./.next/types/routes.d.ts` ↔ `./.next/dev/types/routes.d.ts` 한 줄만 바뀌었으면 미리보기가 저절로 바꾼 것이라 `git restore -- next-env.d.ts`로 되돌린다. 그 밖의 변경이 있으면 무엇인지 보여 주고 작업자에게 먼저 묻는다(지우지 않는다). 깨끗하면 `git fetch origin` → `git switch --no-track -c content/날짜-짧은-영문-설명 origin/main` (예: `content/2026-12-14-bulletin`). 지난 PR이 개발자 검토를 기다리는 중이어도 늘 최신 `origin/main`에서 새로 갈라진다. main에서 바로 고치지 않는다.
2. **파일 받기**: 작업자가 여러 파일(PDF · 사진 · 글)을 한꺼번에 주면 종류별로 나눠 아래 표대로 한 번에 처리한다. 애매한 것(어느 소식 사진인지, 날짜, 제목)은 **한 번에 모아서** 묻는다. 답을 짐작해 채우지 않는다.
3. **고치기**: 아래 「종류별」 · 「사진」.
4. **검사**: `npm run check:content` → 「콘텐츠 검사 통과」. 틀리면 한국어 오류가 가리키는 파일 · 항목을 고쳐 다시.
5. **커밋(아직 올리지 않음)**: `git add <바꾼 경로>` (세 폴더 안만) → 커밋. 커밋한 그대로를 보여 주고 그 커밋만 올려야 확인한 것과 올리는 것이 같다. **올리지 않은 이 작업의 커밋은 늘 하나로 둔다** — 쌓아 두면 앞 버전(예: 빼기로 한 사진)도 같이 올라가 공개 저장소 기록에 남는다.
   - 먼저 올리지 않은 커밋을 센다. 이 브랜치를 올린 적이 있으면(`git log -1 --format=%H origin/<브랜치>`가 SHA를 냄) `git log --oneline --first-parent origin/<브랜치>..HEAD`, 올린 적이 없으면(같은 명령이 「unknown revision」 오류) `git log --oneline --first-parent origin/main..HEAD`. 나온 줄 수가 올리지 않은 커밋 수다(`--first-parent` — 충돌을 풀어 만든 합치기 커밋은 한 줄이고, 그 합치기로 main에서 들어온 커밋은 세지 않는다).
   - **0줄** → 새 커밋: `git commit -m "[content] 무엇을 바꿈"`.
   - **1줄** → 그 커밋에 합친다: `git commit --amend --no-edit`(설명이 달라졌으면 `git commit --amend -m "[content] …"`). 그 한 줄이 합치기 커밋이어도 같다(합치기는 그대로 남고 고친 것만 더해진다).
   - **2줄 이상** → 한 커밋으로 모은다: 올린 적이 있으면 `git reset --soft origin/<브랜치>`, 없으면 `git reset --soft HEAD~<줄 수>` → `git commit -m "[content] …"`(파일 내용은 그대로, 커밋만 하나로). 그 줄 중에 합치기 커밋(`Merge …`)이 있으면 모으지 말고 멈추고 개발자에게 브랜치 이름과 함께 알린다.
6. **화면 확인** — 6에 들어올 때마다(처음 · 고친 뒤 · 충돌 푼 뒤 · 이어서 하기) 먼저 `git status`가 깨끗한지 본다. 커밋 안 한 변경이 있으면 1처럼 확인하고 4 → 5부터. 깨끗하면 `git log -1 --format=%H`의 **전체 SHA를 보여 줄 버전으로 적는다**(이전에 적은 값은 버린다).
   - `npm run dev`를 백그라운드로 띄운다. 지난 대화에서 띄운 미리보기가 남아 있으면 새것이 바로 멈춘다(같은 폴더에는 하나만 뜬다). 그러면 오류에 나온 PID가 이 폴더의 미리보기인지 보여 주고, 작업자의 「이번만 허용」으로 끈 뒤 다시 띄운다 — Mac은 `kill <PID>`, Windows는 PowerShell에서 `taskkill /PID <PID> /F`. 출력의 주소(보통 `http://localhost:3000`)가 나오면 `npm run preview:check -- <바뀐 경로들>`로 200이 나오는지 먼저 본다. 넣는 것은 파일 경로가 아니라 아래의 **페이지 주소 경로**다(예: `npm run preview:check -- /news/bulletin /news/bulletin/2026-12-06 /bulletins/2026-12-06.pdf`, 주소가 3000이 아니면 `--base http://localhost:<번호>`). 그다음 작업자에게 주소를 주며 「브라우저로 열어 확인해 주세요」라고 한다.
   - 주보: `/news/bulletin`에서 새 주보가 맨 위에 있는지 + 상세 `/news/bulletin/<날짜>`에서 PDF(`/bulletins/<날짜>.pdf`)가 맞는 파일로 열리는지.
   - 사진첩 `/news/gallery/<파일 이름>` · 사진첩 목록 `/news/gallery`(표지) · 소식 `/news/<파일 이름>` · 설교 `/sermons/<파일 이름>` · 홈 `/` · 바꾼 페이지.
   - 사진은 방향 · 잘림 · 어느 사진인지, 글은 오타 · 줄바꿈을 본다. 고칠 것이 있으면 미리보기를 멈추고 고친 뒤 4 → 5(올리지 않은 커밋이 있으면 거기에 합침) → 6(커밋이 바뀌었으니 새 버전).
   - 끝나면 띄운 백그라운드 작업을 멈추고, `next-env.d.ts`가 바뀌었으면 1과 같이 확인해 되돌린다. 그다음 `git status`가 깨끗하고 `git log -1 --format=%H`가 적어 둔 보여 줄 버전과 같은지 본다. 다르면 6부터 다시.
   - 작업자가 「이상 없음」이라고 답하면 적어 둔 SHA가 **확인한 버전**이다. **확인한 버전만 올리고 병합한다.**
   - 볼 수 없거나 답이 없으면 7에서 보여 줄 버전을 올리고 「화면 확인 못 함 · 올린 버전 SHA 앞 7자리」를 남긴 뒤(새 PR이면 본문, 이미 PR이 있으면 `gh pr comment`) **거기서 끝낸다** — 8 · 9로 가지 않는다. 작업자에게 「확인하실 때 이 PR을 말해 주세요」라고 한다(아래 「이어서 하기」).
7. **올리기 — 적어 둔 버전 그대로**: `git push origin <전체 SHA>:refs/heads/<브랜치>` (그 버전까지만 올라간다 — 그사이 생긴 커밋은 올라가지 않는다. 지금 브랜치에 있는 버전만 받도록 push 전 훅이 본다). 새 PR이면 `gh pr create --base main --head <브랜치> --title "[content] …" --body "<바뀐 것 목록 · 화면 확인 결과(누가 · 어느 페이지 · 확인한 버전 SHA 앞 7자리) 또는 「화면 확인 못 함」, 한국어>"`. 이미 PR이 있으면(이어서 하기) push(올릴 것이 있을 때) 뒤 `gh pr comment <번호> --body "<화면 확인 결과 · 확인한 버전>"`.
8. **검사 기다리기**: `npm run pr:wait -- <PR 번호>` (시간 제한 11분으로). `scope` · `check` 두 검사가 모두 나와 끝날 때까지 10초마다 보고, 최대 10분 기다린다.
   - 「두 검사 모두 통과 (SHA …)」가 나오고 **그 SHA가 확인한 버전과 같으면** 9로. 다르면 병합하지 않는다 — 「이어서 하기」로 PR의 지금 버전을 받아 6부터.
   - 「검사 실패」면 아래 「막힐 때」. 「10분 안에 … 끝나지 않았습니다」면 병합하지 않고 개발자에게 PR 주소와 함께 알린다.
9. **병합**: 8이 출력한 명령 그대로 — `gh pr merge <번호> --squash --delete-branch --match-head-commit <SHA>` (검사하고 확인한 그 버전만 병합된다) → `git switch main` → `git pull --ff-only`. SHA가 안 맞는다고 나오면(그사이 새 커밋) 병합하지 않고 「이어서 하기」.
10. **알리기**: 「올렸습니다(PR 주소).」 + 아래 「반영」 줄.

확인한 뒤에 무엇이든 다시 고쳤으면(`check` 실패 고치기 · 충돌 풀기 · 작업자 추가 요청) 커밋이 바뀐 것(새 커밋이든 합친 커밋이든) = 확인받지 않은 버전이다. 늘 6(화면 확인)부터 다시 한다.

**이어서 하기 — 이미 PR이 있는 작업**(화면 확인 못 함 · 검사 실패 · 충돌 · 추가 요청 · SHA 다름):

1. **맞는 PR인지 먼저**: 번호를 모르면 `gh pr list --state open`에서 `content/…` 것을 보여 주고 고르게 한다. `gh pr view <번호> --json state,baseRefName,headRefName,headRefOid,isCrossRepository,title,url`로 `OPEN` · 기준 `main` · 브랜치 `content/…` · 같은 저장소(`isCrossRepository` = false)인지 본다. 하나라도 아니면 멈춘다. 맞으면 제목 · 주소를 작업자에게 보여 주고 「이 작업이 맞나요?」라고 확인받는다.
2. **PR의 지금 버전으로**: 1(새 브랜치)처럼 남은 변경을 확인 → `git fetch origin` → `git log -1 --format=%H origin/<headRefName>`이 `headRefOid`와 같은지 본다(다르면 그사이 PR이 바뀐 것 — 1부터 다시) → `git switch <headRefName>` → `git merge --ff-only origin/<headRefName>`. 이 합치기가 실패하면 이 컴퓨터와 PR이 갈라진 것이다 — 멈추고 개발자에게 PR 주소와 함께 알린다.
   - `git log -1 --format=%H`(이 컴퓨터의 지금 버전)도 `headRefOid`와 같으면 3으로.
   - 다르면 지난번에 커밋하고 올리기 전에 끊긴 것이다: `git log --oneline --first-parent origin/<headRefName>..HEAD`(올리지 않은 커밋) · `git diff --stat origin/<headRefName> HEAD`(바뀐 파일)를 보여 주고 「지난번에 고치던 것이 맞나요?」라고 묻는다. 아니면 멈추고 개발자에게 PR 주소와 함께 알린다. 맞으면 올리지 않은 커밋이 하나(충돌을 푼 합치기 커밋 하나여도)면 6부터, 둘 이상이면 5의 「2줄 이상」대로 하나로 모은 뒤 6부터(그중 합치기 커밋이 있으면 모으지 말고 개발자에게). 그 뒤 다시 고치면 5대로.
3. 그다음:
   - 확인만 남았으면: 새 커밋 없이 6 → 7(push할 것 없음 · `gh pr comment`) → 8 → 9 → 10.
   - 고칠 것이 있으면(`check` 실패 · 추가 요청): 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10.
   - 충돌이면: `git merge origin/main` → 내용 파일의 충돌을 풀고 `npm run check:content` → `git add <푼 파일>` → `git commit --no-edit`(합치기 커밋 = 새 버전) → 6 → 7 → 8 → 9 → 10. 코드 파일이 충돌하면 풀지 말고 `git merge --abort` 뒤 개발자에게.

**반영(배포)**: Vercel이 GitHub에 연결되어 있다(2026-12-08). 병합 뒤 몇 분 안에 https://www.chungpa21.org 에 나타난다 — 해당 페이지를 열어 확인하고 작업자에게 주소를 알린다. 10분이 지나도 안 나오면 개발자에게 PR 주소를 보낸다.

## 막힐 때

| 증상 | 할 일 |
|---|---|
| `check:content` 실패 | 오류 문구의 파일 · 항목을 고치고 다시. 커밋 전 훅도 같은 검사라 통과 전에는 커밋이 안 된다 |
| 커밋이 「범위 밖 변경」으로 멈춤 | 목록의 파일을 스테이징에서 뺀다: `git restore --staged -- <경로>`(파일 내용은 그대로). 그 파일을 이번 작업에서 실수로 바꿨으면 작업자에게 보여 주고 되돌릴지 묻는다. 코드가 바뀌어야 하는 일이면 「개발자에게 요청할 일」 |
| `scope` 실패 | 커밋 전 훅이 같은 것을 막으므로 보통 생기지 않는다. 생기면 `gh pr view <번호> --json files`로 파일을 보여 주고, 병합하지 말고 작업자에게 「개발자 검토가 필요합니다」 + PR 주소 |
| `check` 실패 | `gh run view <실행 번호> --log-failed`의 마지막 줄들을 읽고 콘텐츠 문제면 「이어서 하기」의 「고칠 것이 있으면」. 콘텐츠와 무관하면(코드 · GitHub 장애) 병합하지 말고 개발자에게 PR 주소와 함께 알린다 |
| push가 거부됨 · 권한 없음 | `gh auth status` 확인 → 로그인 다시(위 시작 점검 1). 그래도 안 되면 초대 수락 여부(`gh api repos/onapond/welcome_home --jq .permissions.push`) — `false`면 개발자에게 초대 요청 |
| push가 「범위 밖 변경」으로 멈춤 | 이 브랜치의 커밋에 범위 밖 파일이 들어간 것이다. 먼저 `git fetch origin` 뒤 한 번 더 push해 본다(main이 바뀐 경우). 그래도 멈추면 올리지 말고 작업자에게 「개발자에게 연락해 주세요」 + 브랜치 이름 |
| push가 「지금 브랜치만」 · 「강제 push」로 멈춤 | 다른 브랜치나 지금 브랜치에 없는 버전을 올리려 했거나 원격 커밋을 덮어쓰려 한 것이다. 7의 명령(`git push origin <적어 둔 전체 SHA>:refs/heads/<지금 브랜치>`)만 쓴다. 원격이 앞서 있으면(다른 곳에서 올림) 작업자에게 묻고 개발자에게 알린다 |
| PR이 충돌(conflict) | 「이어서 하기」의 「충돌이면」 |
| 이미 올린 버전에 공개하면 안 될 사진 · 글이 있었음 | 새 커밋으로 빼도 공개 저장소의 PR 기록에 남는다. 병합하지 말고 작업자에게 알린 뒤 개발자에게 PR 주소와 함께 「기록에서 지워야 합니다」라고 요청한다 |
| 미리보기에 옛 사진이 안 나옴 | `.env.local`에 `NEXT_PUBLIC_MEDIA_BASE_URL=https://media.chungpa21.org`가 있는지 본다(없으면 인계서 1부 7). 미리보기를 다시 띄운다 |
| HEIC 사진(Windows) | 휴대폰에서 JPG로 보내 달라고 한다(Mac은 `npm run photos`가 바꿔 줌). 도구는 아무것도 만들지 않고 멈추니, JPG를 받아 같은 명령을 다시 |
| `npm run photos` 실패 | 「저장한 파일은 없습니다」면 오류에 적힌 사진을 빼거나 다시 받아 같은 명령을 다시. 「지우지 못한 파일」 목록이 나오면 그 파일들만 지운 뒤(작업자에게 목록을 보여 주고 승인을 받아) 다시 |

## 종류별

| 할 일 | 파일 | 사진 · PDF 놓는 곳 |
|---|---|---|
| 주보 | `content/bulletins/YYYY-MM-DD.md` (주일 날짜 — 받은 날짜가 일요일이 아니면 어느 주일 주보인지 먼저 묻는다), `pdf: /bulletins/YYYY-MM-DD.pdf`. 제목은 기존 주보와 같은 모양(최근 파일을 보고 맞춤) | `public/bulletins/YYYY-MM-DD.pdf` |
| 설교 | `content/sermons/YYYY-MM-DD.md` — 유튜브 주소 · 본문 · 설교자 | 보통 없음(유튜브 표지가 나옴). 표지 사진을 따로 주면 `public/images/sermons/YYYY-MM-DD/` + `thumbnail: { src: …, thumb: … }` |
| 소식 · 공지 | `content/news/영문-이름.md` | `public/images/news/폴더이름/` |
| 사진첩 | `content/albums/YYYY-MM-DD-영문-이름.md` — 분류 `category`(예배 · 행사 · 수련회 · 선교 · 교육 · 기타)를 작업자가 말하지 않았으면 2에서 함께 묻는다(「행사로 할까요?」처럼 제안해도 된다) | `public/images/albums/폴더이름/` |
| 일정 | `content/events/` | `public/images/events/폴더이름/` |
| 영상 · 찬양 | `content/videos/` · `content/praise/` — **날짜는 그 영상의 예배 · 행사 날짜**(주일 영상이면 그 주일). 유튜브 올린 날 · 작업한 날이 아니다. 어느 날 영상인지 모르면 묻는다(무인 실행이면 그 글은 빼고 PR 본문에 적는다) | `public/images/videos/폴더이름/` |
| 페이지 문구 · 예배 시간 · 연락처 | `content/pages/*.yaml` · `content/site.yaml` | — |
| 교역자 | `content/staff.yaml` | `public/images/staff/` |
| 홈 첫 화면 슬라이더 | 첫 장 표어 그림 = `content/pages/home.yaml`의 `banner.image` · `banner.alt`, 뒤쪽 사진 = `hero.slides` | `public/images/site/` |
| 하위 페이지 머리 사진 띠 | `content/site.yaml`의 `subTopPhotos` — 주 메뉴별(about · worship · album · news · visit) `image`, 세로 위치 `y`(0 = 사진 위 끝 ~ 100 = 아래 끝). 줄을 지우면 기본 사진 | `public/images/site/` |
| 공동체 사진 · 로고 | `content/pages/community.yaml`의 `image` · `logo` | `public/images/site/` |

## 사진 · PDF

- **사진은 늘 이 명령으로**: `npm run photos -- public/images/<종류>/<폴더이름> <사진 파일이나 폴더...>`
  - 사진마다 `NNN.webp`(긴 변 2400px) · `NNN-480.webp`(목록용 800px)를 만들고, 위치(GPS) 등 사진 정보를 지우고, 세로 사진 방향을 바로잡는다. 폴더에 이미 있는 번호 다음부터 붙인다. Mac은 아이폰 HEIC도 바꾼다.
  - 끝에 출력되는 「붙여 넣을 줄」(src · thumb · width · height)을 사진첩 `photos:` 아래에 그대로 쓴다. 소식 · 영상 `images`는 `- { src: …, thumb: …, alt: 사진 설명 }` 한 줄 모양으로 옮긴다(`content/README.md`).
  - 「원본 긴 변이 2400px보다 작은 사진」 안내가 나오면, 홈 첫 화면에 쓸 사진일 때만 작업자에게 더 큰 원본을 받는다. 사진을 AI로 키우거나 만들지 않는다.
- 사진 경로는 `/images/...`(앞에 `/`)로 적는다. `/` 없는 경로(`albums/...`)는 옛 사진 보관소(R2) 주소라 작업자 컴퓨터에서는 새로 쓰지 않는다.
- **사진 · 파일 빼기**: 먼저 그 화면의 글 파일에서 줄을 지운다. 앨범이면 같은 글의 `cover`도 본다 — 뺀 사진이 표지면 `cover` 줄을 지우거나(첫 사진이 표지가 됨) 남은 사진으로 바꾸고, 화면 확인 때 사진첩 목록 `/news/gallery`도 함께 본다. 그다음 원본 · 축소본 각각의 **전체 경로**(예: `/images/albums/2026-12-07-x/002.webp` · `…/002-480.webp`, 앞 `/` 없이도)를 고정 문자열로 `content/`와 `src/` 전체에서 찾는다(Grep — `002.webp`처럼 이름만 찾으면 다른 앨범까지 걸린다). `content/`의 다른 곳이 아직 쓰면 파일은 지우지 않는다(예: 홈 슬라이드 사진을 머리 사진 띠도 씀). `src/`(코드)가 쓰면 지우지 말고 개발자에게 그 사진 교체를 요청한다. 아무도 안 쓸 때만 `git rm <경로들>` — 세 폴더 안 경로만, 옵션 없이, 지우기 전에 경로를 하나씩 확인한다. 실수로 다른 파일을 지웠으면 `git restore --staged -- <경로>` → `git restore -- <경로>`(승인 필요)로 되살린다. 사진 번호는 다시 매기지 않는다(빈 번호는 괜찮다).
- 파일 · 폴더 이름: 영문 소문자 · 숫자 · 하이픈. 공백 · 한글 금지. 날짜는 `YYYY-MM-DD`.
- **로고**: 받은 파일 그대로(투명 배경 PNG · SVG). 새로 그리거나 고쳐 그리지 않는다.
- **PDF**: 그대로 넣되 10MB가 넘으면 작업자에게 알리고 줄인 판을 받는다.

## 보완 목록 — 「보완 목록 보여줘」 · 「남은 거 뭐야」

교회가 확인 · 결정해야 할 것은 `content/CHECKLIST.md`에 모여 있다.

- 남은 항목(`[ ]`)을 「가」(작업자가 할 일) · 「나」(교회가 정하고 개발자가 할 일)로 나눠 짧게 보여 준다.
- 「가」 항목은 작업자에게 답이나 파일을 받아 적힌 「고칠 곳」을 고친다. 답을 짐작해 채우지 않는다(좌표 · 번호 · 이름 등). 해당 파일의 `TODO` 주석 중 끝난 것은 지운다. 목록 항목을 `[x]`로 바꾸고 날짜 · 확인한 분을 적는다. 여러 항목을 한 PR로 묶어도 된다.
- 가4에서 청소년부 사진을 비공개로 정하면 공동체 청소년부 사진(`content/pages/community.yaml` image)을 바꾼다(메뉴 머리 띠는 12/8부터 이 사진을 쓰지 않는다). 사용처가 모두 바뀐 뒤 원본 `public/images/site/community-students.webp`를 지운다(남아 있으면 주소로 직접 열린다). 반영 뒤 메뉴 밖 `/privacy`와 옛 사진 주소까지 확인하고 가4를 완료로 표시한다.
- 「나」 항목은 고치지 않는다. 교회가 정한 내용을 「정한 것」 줄에만 적어 PR로 올리고 「개발자에게 알려 주세요」라고 말한다.
- 계정 비밀번호 · 인증 정보는 목록에도 어디에도 적지 않는다.

## 하지 않는 것

- main에 바로 push · 강제 push · `--no-verify`. 범위 검사를 피하려고 파일을 옮기거나 `.github/`를 고치지 않는다.
- 검사가 끝나기 전 · 실패한 채로 · 작업자 화면 확인 없이 병합하기.
- 배포(`vercel`) — 개발자가 한다.
- 교인 개인 연락처 · 주소를 본인 동의 없이 넣기. 미성년자 얼굴이 크게 나오는 사진은 작업자에게 한 번 확인한다.
- 범위 밖 파일 지우기 · 옮기기. 작업자의 다른 폴더 · 파일 건드리기(받은 사진 원본은 그대로 둔다).
- 비밀번호 · 인증 코드 · 키를 파일 · 커밋 · PR에 적기.
