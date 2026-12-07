# 교회 작업자 인계서 — 설치 · 작업 · 현황 (2026-12-07 기준)

청파중앙교회 홈페이지 **https://www.chungpa21.org** 를 교회 작업자가 Claude Code로 고치는 데 필요한 것을 이 문서 하나에 모았다.

- **1부 설치**: 작업자 컴퓨터의 Claude Code가 읽고 그대로 실행한다. 처음 한 번만 한다.
- **2부 작업**: 매번 작업하는 법이다. 무엇을 말하면 Claude가 어디까지 알아서 하는지, 그리고 파일 규칙을 적었다.
- **3부 현황**: 사이트 · 계정 · 도메인 상태와 교회가 해야 할 일(기한 있는 것 먼저)이다.

## 작업자가 할 일은 두 가지뿐

**처음 한 번** — Claude Code에 이렇게 말한다.

> https://github.com/onapond/welcome_home/blob/main/docs/worker-setup.md 읽고 이 컴퓨터에 설치해줘

**그 뒤 매번** — Claude Code를 `welcome_home` 폴더에서 열고, 파일을 넣으며 말로 시킨다. 폴더 여는 법은 1부 8에 있다.

> 이번 주 주보 올려줘 (PDF 첨부)
> 이 사진들로 성탄 행사 사진첩 만들어줘 (사진 여러 장)
> 설교 올려줘 — 유튜브 주소, 제목, 본문
> 보완 목록 보여줘

Claude가 나머지를 한다. 파일 정리, 사진 줄이기, 검사, GitHub에 올리기, 검사 통과 확인, 병합까지다. 작업자에게는 내용(날짜 · 제목 · 어느 사진인지)만 묻는다.

---

# 1부 설치

## Claude에게 — 진행 원칙

- 작업자는 개발자가 아니다. 쉬운 한국어로 말하고, 단계마다 무엇을 하는지 한 줄로 알리며 진행한다.
- **비밀번호 · 인증 코드는 직접 입력하지 않는다.** 컴퓨터 비밀번호(설치 권한)와 GitHub 로그인은 작업자가 한다. 필요한 순간에 무엇을 어디에 입력하는지 정확히 알려 준다.
- 이미 설치된 것은 건너뛴다(버전만 확인). 실패하면 오류 한 줄과 다음 할 일을 말한다.
- 이 문서 밖의 프로그램은 설치하지 않는다. 작업자의 다른 폴더 · 설정은 건드리지 않는다.
- 끝나면 8의 마무리 안내를 그대로 전한다.

## 1. 운영체제 · 셸 확인

`uname -s`로 확인한다.
- `Darwin` = Mac.
- `MINGW…` · `MSYS…` · `CYGWIN…` = Windows의 Git Bash(Windows Claude Code의 기본 셸). 명령은 bash 문법, 경로는 `~/Documents`.
- 명령이 없다고 나오면 = Windows PowerShell. 경로는 `$HOME\Documents`.

## 2. 프로그램 설치 — git · Node.js 24 · GitHub CLI(gh)

확인: `git --version` · `node -v`(v24 이상) · `gh --version`

**Mac**
- Homebrew가 없으면(`brew -v` 실패) 작업자에게 터미널을 열게 한다(응용 프로그램 → 유틸리티 → 터미널). 아래 한 줄을 붙여 넣고 컴퓨터 비밀번호를 입력하라고 안내한다. 비밀번호는 화면에 보이지 않는 게 정상이다.
  `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`
  끝나면 안내문 마지막의 `eval ...` 두 줄도 같은 창에서 실행하게 한다.
- `brew install git node@24 gh`를 실행한다. `node -v`가 24가 아니면 `brew link --overwrite --force node@24`.

**Windows**
- `winget install --id Git.Git -e` · `winget install --id OpenJS.NodeJS -e` · `winget install --id GitHub.cli -e`
- 설치 뒤 새 터미널에서 다시 확인한다(경로가 새로 잡혀야 한다).

## 3. GitHub 로그인 — 작업자가 한다

작업자의 GitHub 계정은 교회 계정 `chungpa21c` 또는 협업자 `fluent44`다. 다른 계정이면 개발자에게 먼저 초대를 받아야 한다.

- 확인: `gh auth status`가 그 계정으로 로그인돼 있으면 건너뛴다.
- 로그인은 입력을 주고받아야 한다. 작업자에게 **별도 터미널 창**에서 아래를 실행하게 한다.
  `gh auth login --hostname github.com --git-protocol https --web`
  → 화면의 8자리 코드 복사 → Enter → 열린 브라우저에서 해당 GitHub 계정으로 로그인 → 코드 붙여 넣기 → 승인.
- 끝나면 `gh auth status`로 확인하고 `gh auth setup-git`을 실행한다.

## 4. 저장소 초대 수락

- `gh api user/repository_invitations --jq '.[] | select(.repository.full_name=="onapond/welcome_home") | .id'`
- id가 나오면 `gh api -X PATCH user/repository_invitations/<id>`로 수락한다.
- 아무것도 안 나오면 이미 수락했거나 초대가 없는 것이다. `gh api repos/onapond/welcome_home --jq .permissions.push`가 `true`인지 확인한다. `false`면 「개발자에게 초대를 다시 요청」하라고 말하고 멈춘다. 초대는 7일 뒤 만료된다(`chungpa21c` 초대는 **2026-12-14까지**).

## 5. 저장소 받기

- 위치는 작업자 문서 폴더 아래 `welcome_home`이다(Mac · Git Bash `~/Documents/welcome_home`, PowerShell `$HOME\Documents\welcome_home`). 이미 있으면 그 폴더에서 `git pull`만 한다.
- `gh repo clone onapond/welcome_home <위치>`

## 6. 커밋 이름 — 개인 메일을 드러내지 않게

저장소가 공개라 커밋의 이름 · 메일이 누구에게나 보인다. 이 저장소에만(전역 아님) GitHub noreply 메일로 설정한다.

```
cd <위치>
git config user.name  "$(gh api user --jq .login)"
git config user.email "$(gh api user --jq '"\(.id)+\(.login)@users.noreply.github.com"')"
```

## 7. 준비 · 확인

- `npm ci` — 설치와 함께 커밋 전 · push 전 검사(범위 · 콘텐츠 형식)가 켜지고, 사진 변환 도구(sharp)도 깔린다. npm이 `allow-scripts` 경고를 내도 괜찮다(`npm approve-scripts`는 하지 않는다 — `package.json`이 바뀐다).
- `git config core.hooksPath` → `.githooks`면 검사가 켜진 것이다. 비어 있고 `npm ci`가 「검사가 꺼져 있습니다」라고 했으면, 이 컴퓨터에 원래 있던 훅을 끄지 않게 먼저 본다.
  - `git config --show-origin --get-all core.hooksPath`와 지금 훅 폴더(`git rev-parse --git-path hooks`)의 파일을 확인한다.
  - 설정이 없고 훅 폴더가 비었거나 `*.sample`뿐이면 `git config core.hooksPath .githooks`.
  - 다른 훅이 있으면 바꾸지 말고 멈춘다. 작업자에게 「개발자에게 연락해 주세요 — 이 컴퓨터에 다른 커밋 훅이 있습니다」라고 전한다. 개발자가 그 훅에서 이 저장소의 `.githooks/pre-commit` · `.githooks/pre-push`를 부르게 연결할 때까지 작업하지 않는다.
- 미리보기용 설정: `.env.local`이 없으면 아래 한 줄만 넣어 만든다. 미리보기에서 옛 사진(사진 보관소)이 보이게 하는 공개 주소다. 비밀 값이 아니다.
  `NEXT_PUBLIC_MEDIA_BASE_URL=https://media.chungpa21.org`
- `npm run check:content` → 「콘텐츠 검사 통과」
- `npm run photos` → 사용법 안내가 나오면 사진 도구 준비 끝(사진 없이 실행하면 안내만 나온다).

## 8. 작업자에게 마무리 안내

이렇게 알려 준다.

- **매번 Claude Code를 `welcome_home` 폴더에서 연다.**
  - 데스크톱 앱: 새 대화에서 폴더 선택 → 문서 → `welcome_home`.
  - 터미널(Mac · Windows Git Bash): `cd ~/Documents/welcome_home && claude`
  - 터미널(Windows PowerShell): `cd $HOME\Documents\welcome_home`를 먼저 실행하고, 오류가 없으면 `claude`.
- **처음 열 때 「이 폴더를 신뢰하시겠습니까(Trust)」가 나오면 「예」.** 신뢰하지 않으면 아래 미리 허용한 명령도 하나하나 다시 묻는다.
- 그다음 말로 시킨다(맨 위 예시). 여러 파일을 한꺼번에 줘도 된다.
- 허용 질문: 콘텐츠 작업에 쓰는 명령(검사 · 사진 변환 · 미리보기 · GitHub 올리기)은 미리 허용해 두었다(`.claude/settings.json`). 받은 파일(주보 PDF · 로고)을 홈페이지 폴더로 복사할 때는 매번 묻는다. 복사할 곳이 `public/bulletins/` 또는 `public/images/` 인지 보고 「이번만 허용」을 누른다. 「다시 묻지 않기」는 고르지 않는다(다른 폴더로 복사하는 것까지 허용된다).
- 올리기 전에 Claude가 `http://localhost:3000/...` 주소를 주며 확인을 부탁한다. 이 주소는 이 컴퓨터에서만 열리는 미리보기다. 브라우저로 열어 사진 · 글(주보는 PDF까지)이 맞는지 보고 「이상 없음」 또는 고칠 점을 말한다. 「이상 없음」이라고 해야 병합까지 간다.
- 화면 모양 · 기능을 바꾸는 일은 Claude가 「개발자에게 요청할 일」이라고 알려 준다.
- 홈페이지 화면에 나타나는 것(배포)은 지금은 개발자가 한다. 3부 「반영」 참고.

---

# 2부 작업

Claude Code는 같은 규칙을 저장소의 `.claude/skills/content-update/SKILL.md`에서 자동으로 읽어 따른다. 이 부분은 사람이 볼 수 있게 옮긴 것이다. 규칙을 바꿀 때는 두 곳을 같이 고친다.

## Claude가 알아서 하는 것 · 작업자에게 묻는 것

| Claude가 알아서 | 작업자에게 묻기 |
|---|---|
| 최신 내용 받기 · 작업 브랜치 만들기 | 날짜 · 제목 · 설교자 · 본문 · 사진첩 분류 등 파일에 없는 내용 |
| 파일 이름 짓기 · 제자리에 놓기 | 여러 사진 중 어느 것이 어느 글 것인지 |
| 사진 줄이기(webp) · 위치 정보 지우기 | 홈 첫 화면에 쓸 사진이 작을 때 더 큰 원본 |
| 검사 · 고치기 · GitHub에 올리기(PR) | 미성년자 얼굴이 크게 나온 사진을 올려도 되는지 |
| 미리보기 띄우기 | 미리보기 주소를 열어 사진 · 글이 맞는지 |
| 검사 통과 확인 뒤 병합 | 이미 고쳐 둔 다른 변경이 남아 있을 때 처리 |

## 올리는 순서 — 요청 하나 = PR 하나

1. **시작 점검**(세션 첫 작업 때): GitHub 로그인 · 커밋 전 검사가 켜졌는지(`core.hooksPath` = `.githooks`, 또는 개발자가 연결한 훅) · `npm run check:content`가 도는지(설치 오류면 `npm ci`).
2. **새 브랜치 — 요청마다**: 남은 변경이 있으면 작업자에게 먼저 묻는다(미리보기가 저절로 바꾸는 `next-env.d.ts`의 경로 한 줄은 내용을 확인하고 되돌린다). 깨끗하면 최신 `origin/main`에서 `content/날짜-짧은-영문-설명`(예: `content/2026-12-14-bulletin`)을 만든다. 지난 PR이 개발자 검토를 기다려도 새 요청은 따로 갈라진다. `main`에서 바로 고치지 않는다.
3. **고치기** — 여러 파일(PDF · 사진 · 글)을 한꺼번에 줘도 종류별로 나눠 한 번에 처리한다.
4. **검사** — `npm run check:content` 통과. 커밋할 때도 같은 검사가 자동으로 돈다. 작업자 브랜치에서는 세 폴더 밖 변경도 커밋 전 · push 전에 막는다(push하면 바로 공개되므로).
5. **커밋(아직 올리지 않음)** — `[content] 무엇을 바꿈`. 커밋한 그대로를 보여 줘야 확인한 것과 올리는 것이 같다. 올리기 전에 다시 고치면 커밋을 새로 쌓지 않고 같은 커밋에 합친다 — 빼기로 한 사진 같은 앞 버전이 공개 저장소에 올라가지 않게.
6. **화면 확인** — 들어올 때마다 커밋 안 한 변경이 없는지 보고, 지금 커밋(SHA)을 보여 줄 버전으로 새로 적는다. 미리보기(`npm run dev`)를 띄우고, Claude가 `npm run preview:check`로 바뀐 페이지가 열리는지 먼저 본 뒤 작업자가 브라우저로 본다(주보는 PDF까지). 고칠 점이 있으면 고쳐 검사 · 커밋(같은 커밋에 합침)부터 다시. 작업자가 「이상 없음」이라고 한 그 커밋이 **확인한 버전**이고, **확인한 버전만 올리고 병합한다.** 볼 수 없으면 올린 뒤 「화면 확인 못 함」을 남기고(새 PR이면 본문, 이미 PR이 있으면 댓글) 거기서 끝낸다.
7. **올리기** — 적어 둔 버전 그대로 push(`git push origin <SHA>:refs/heads/<브랜치>` — 그사이 생긴 커밋은 올라가지 않음) → PR(바뀐 것 · 화면 확인 결과 · 확인한 버전). 이미 PR이 있으면 push 뒤 PR에 확인 결과를 댓글로 남긴다.
8. **GitHub 검사 두 개**를 기다린다 — `npm run pr:wait -- <PR 번호>`가 두 검사가 모두 나와 끝날 때까지 10초마다 본다(최대 10분).
   - `scope`(10초): 세 폴더만 바뀌었는지 본다. 코드가 섞이면 실패하고, 개발자만 병합할 수 있다.
   - `check`(1~2분): 빌드 · 형식을 본다.
9. **병합** — 둘 다 통과하고, 검사한 버전이 확인한 버전과 같으면 Claude가 병합한다(`--squash`, 브랜치 자동 삭제, `--match-head-commit`으로 그 버전만). 확인 뒤에 다시 고쳤으면(검사 실패 고치기 · 충돌 풀기 · 추가 요청) 새 버전이라 화면 확인부터 다시 한다.
10. **반영** — 3부 「반영」.

**이어서 하기** — 「화면 확인 못 함」으로 남긴 PR, 검사 실패 · 충돌 난 PR은 작업자가 「○○ PR 이어서 해 줘」라고 하면 된다. Claude가 먼저 그 PR의 제목 · 주소를 보여 주며 맞는 작업인지 묻고(열린 `content/…` → `main` PR만), PR의 지금 버전을 받아 확인만 남았으면 화면 확인 → 검사 → 병합, 고칠 것이 있으면 고치기부터, 충돌이면 최신 main을 합쳐 글 파일 충돌을 푼 뒤 화면 확인부터 한다. 지난번에 커밋하고 올리기 전에 끊겼으면 그 변경을 보여 주며 맞는지 묻고, 맞으면 화면 확인부터 한다.

## 종류별 파일 위치

| 할 일 | 글 파일 | 사진 · PDF 놓는 곳 |
|---|---|---|
| 주보 | `content/bulletins/YYYY-MM-DD.md` (주일 날짜 — 일요일이 아닌 날짜를 주면 Claude가 어느 주일인지 묻는다), 안에 `pdf: /bulletins/YYYY-MM-DD.pdf` | `public/bulletins/YYYY-MM-DD.pdf` |
| 설교 | `content/sermons/YYYY-MM-DD.md` — 유튜브 주소 · 본문 · 설교자 | 보통 없음(유튜브 표지가 나옴). 표지 사진을 따로 주면 `public/images/sermons/YYYY-MM-DD/` + `thumbnail: { src: …, thumb: … }` |
| 소식 · 공지 | `content/news/영문-이름.md` | `public/images/news/폴더이름/` |
| 사진첩 | `content/albums/YYYY-MM-DD-영문-이름.md` | `public/images/albums/폴더이름/` |
| 일정 | `content/events/` | `public/images/events/폴더이름/` |
| 영상 · 찬양 | `content/videos/` · `content/praise/` | `public/images/videos/폴더이름/` |
| 페이지 문구 · 예배 시간 · 연락처 | `content/pages/*.yaml` · `content/site.yaml` | — |
| 교역자 | `content/staff.yaml` | `public/images/staff/` |
| 홈 첫 화면 슬라이더 | 첫 장 표어 그림 = `content/pages/home.yaml`의 `banner` · 뒤 사진들 = `hero.slides` | `public/images/site/` |
| 하위 페이지 머리 사진 띠 | `content/site.yaml`의 `subTopPhotos` — 주 메뉴별(about · worship · album · news · visit) `image`, 세로 위치 `y`(0 = 사진 위 끝 ~ 100 = 아래 끝). 줄을 지우면 기본 사진 | `public/images/site/` |
| 공동체 사진 · 로고 | `content/pages/community.yaml`의 `image` · `logo` | `public/images/site/` |

파일마다 쓰는 법은 `content/README.md`와 각 폴더의 `_template.md`에 있다.

## 사진 · PDF 규칙

- **사진은 `npm run photos`로 줄인다**: `npm run photos -- public/images/<종류>/<폴더이름> <사진들>`
  - 사진마다 두 장을 만든다. 크게 보기용 `NNN.webp`(긴 변 2400px, 2026-12-05 화질 기준)와 목록용 `NNN-480.webp`(800px)다.
  - 위치(GPS) 등 사진 정보는 지우고, 세로 사진의 방향을 바로잡는다. 번호는 폴더에 있는 번호 다음부터 붙는다.
  - Mac은 아이폰 HEIC도 바꾼다. Windows는 HEIC를 못 바꾸니, 휴대폰에서 JPG로 받아 둔다.
  - 끝에 「붙여 넣을 줄」(src · thumb · width · height)이 나오고, Claude가 이것을 글 파일에 넣는다.
- **원본이 작으면**(긴 변 2400px 미만) 안내가 나온다. 홈 첫 화면에 쓸 사진이면 더 큰 원본을 받는다. 사진첩 · 소식은 괜찮다. 사진을 AI로 키우거나 만들지 않는다.
- **사진 경로**는 `/images/...`처럼 `/`로 시작한다. `/` 없이 시작하는 경로(`albums/...`)는 옛 사이트에서 옮긴 사진 보관소(R2) 주소라, 작업자 컴퓨터에서는 새로 쓰지 않는다.
- **파일 · 폴더 이름**: 영문 소문자 · 숫자 · 하이픈(`-`)만 쓴다. 공백 · 한글 금지. 날짜는 `YYYY-MM-DD`.
- **로고**: 받은 파일 그대로 쓴다(투명 배경 PNG · SVG). 새로 그리거나 고쳐 그리지 않는다.
- **PDF**: 그대로 넣는다. 10MB가 넘으면 줄인 판을 받는다.

## 막힐 때 (Claude가 먼저 이렇게 해 본다)

| 증상 | 처리 |
|---|---|
| 콘텐츠 검사 실패 | 한국어 오류가 가리키는 파일 · 항목을 고쳐 다시 검사 |
| 커밋이 「범위 밖 변경」으로 멈춤 | 그 파일을 커밋에서 뺀다(내용은 그대로). 실수로 바꾼 것이면 작업자에게 묻고 되돌린다. 코드가 바뀌어야 하는 일이면 개발자에게 |
| push가 「범위 밖 변경」으로 멈춤 | 이 브랜치의 커밋에 범위 밖 파일이 들어간 것이다(push 전 검사는 새로 올라갈 커밋을 하나씩 본다). 최신 main을 받아 한 번 더 해 보고, 그래도 멈추면 올리지 않고 개발자에게 브랜치 이름과 함께 알린다 |
| push가 「지금 브랜치만」 · 「강제 push」로 멈춤 | 작업자 브랜치에서는 지금 브랜치(에 있는 버전) 하나만, 원격 커밋을 덮어쓰지 않고 올린다. 확인한 버전만 다시 올리고, 원격이 앞서 있으면 개발자에게 알린다 |
| `scope` 실패 | 커밋 전 · push 전 검사가 막으므로 보통 생기지 않는다. 생기면 병합하지 않고 「개발자 검토 필요」 + PR 주소 |
| 사진 변환 실패 | 보통 저장된 것은 없다. 오류에 적힌 사진을 빼거나 다시 받아 같은 명령을 다시. 「지우지 못한 파일」 목록이 나오면 그 파일들만 지우고(작업자 승인) 다시 |
| `check` 실패 | 실패 기록을 읽고 콘텐츠 문제면 고쳐 검사 · 커밋 → 화면 확인부터 다시(「이어서 하기」). 콘텐츠와 무관하면 병합하지 않고 개발자에게 알림 |
| push 거부 · 권한 없음 | GitHub 다시 로그인(1부 3) → 그래도 안 되면 초대 확인(1부 4) |
| PR 충돌 | 「이어서 하기」 — 최신 `origin/main`을 합치고(`git merge origin/main`) 글 파일의 충돌을 풀어 검사 · 커밋 → 화면 확인 → 올림. 코드 파일이 충돌하면 합치기를 취소하고 개발자에게 |
| 이미 올린 버전에 공개하면 안 될 사진 · 글이 있었음 | 새 커밋으로 빼도 공개 저장소의 PR 기록에 남는다. 병합하지 않고 개발자에게 PR 주소와 함께 「기록에서 지워야 합니다」라고 요청 |
| 미리 허용한 명령인데 승인을 물음 | 명령을 `&&` · `;` · `\|`로 묶었거나 순서 밖의 명령이다. Claude는 명령을 한 줄에 하나씩 실행한다. 처음 보는 명령이면 「이번만 허용」 전에 무엇을 하는지 Claude에게 묻는다 |
| 미리보기에 옛 사진이 안 나옴 | `.env.local`의 사진 주소 한 줄(1부 7)을 확인하고 미리보기를 다시 띄운다 |

## 하지 않는 것

- `main`에 바로 push · 강제 push · 검사 건너뛰기(`--no-verify`). 범위 검사를 피하려고 파일을 옮기거나 `.github/`를 고치지 않는다.
- 검사가 끝나기 전, 실패한 채로, 작업자 화면 확인 없이 병합하지 않는다.
- 배포(`vercel` 명령)는 개발자가 한다.
- 교인 개인 연락처 · 주소를 본인 동의 없이 넣지 않는다. 미성년자 얼굴이 크게 나오는 사진은 올리기 전에 한 번 더 확인한다.
- 비밀번호 · 인증 코드 · 키를 파일이나 PR에 적지 않는다.

---

# 3부 현황 (2026-12-07 기준)

## 사이트

- **홈페이지**: https://www.chungpa21.org. 2026-12-07부터 새 홈페이지다. `chungpa21.org`와 `http://`로 들어와도 이 주소로 넘어간다. 옛 사이트 주소(`/modu/...`)도 새 페이지로 넘어간다. 예전 임시 주소 welcomehome-seven.vercel.app도 열린다.
- **옛 사이트(웹처치)**: 2026-12-07 웹처치가 닫았다. 살아 있던 글 · 사진은 그 전에 모두 옮겼다(마지막 확인 12/7 15:35, 새 글 없음).
- **옮긴 내용**: 설교 406 · 소식/공지 416(새가족 소개 · 중보기도 포함) · 사진첩 239 · 주보 142 · 영상 136 · 찬양 75 · 일정 58.
- **사진**: 옛 사진 약 8천 장은 교회 Cloudflare 사진 보관소(R2 `chungpa-media`)에 있고 `https://media.chungpa21.org`로 나간다. 새로 올리는 사진은 저장소 `public/images/`에 둔다.
- **문의 · 방문 예약 폼**: 홈페이지 양식으로 들어온 글은 `chungpa21c@gmail.com`으로 메일이 온다. 보내는 주소는 「청파중앙교회 홈페이지 `<noreply@chungpa21.org>`」다(2026-12-07 시험 발송 · 배달 확인). 문의자에게 답할 때는 메일에 적힌 연락처로 직접 연락한다.

## 반영(배포)

- 작업자가 병합한 내용은 GitHub `main`에 들어간다. **홈페이지에 나타나게 하는 배포는 지금 개발자가 한다**(Vercel 자동 반영 꺼짐). 병합 뒤 개발자에게 PR 주소와 함께 반영을 요청한다.
- 자동 반영(병합하면 몇 분 뒤 저절로 나타남)은 Vercel을 GitHub에 연결하면 된다(무료). 계정 이전(아래 나3) 때 함께 하거나, 그 전에 켤 수 있다. 켜지면 이 절과 스킬의 「반영」 줄을 고친다.

## 계정 · 서비스

| 무엇 | 누구 계정 | 비고 |
|---|---|---|
| 도메인 `chungpa21.org` | 교회 **후이즈** 계정(whois.co.kr) | 등록인 「청파중앙교회」. **만료 2027-01-16 — 연장은 교회 몫**(아래 할 일 ①) |
| DNS(주소 연결) | 교회 **Cloudflare** 계정(`chungpa21c@gmail.com`, 무료) | 네임서버 `annalise` · `jim.ns.cloudflare.com`. 기록 목록은 아래 |
| 사진 보관소 R2 | 같은 Cloudflare 계정 | 요금 알림 $1, 무료 한도 안 |
| 문의 메일(Resend) | 교회 계정(`chungpa21c`) | `chungpa21.org` 도메인 인증 끝. 받는 곳 `chungpa21c@gmail.com` |
| GitHub 저장소 `onapond/welcome_home`(공개) | 개발자 `onapond` 소유 | `fluent44` 쓰기 권한(수락함) · `chungpa21c` 초대 대기(2026-12-14까지) |
| `main` 규칙 | — | PR로만 들어간다. `scope` 통과(콘텐츠만)면 작업자가 병합하고, 코드가 섞이면 개발자 검토 |
| 배포(Vercel) | 개발자 계정 | 나중에 교회 계정으로 옮긴다(나3) |
| 구글 서치 콘솔(검색 등록) | 개발자 개인 계정 | 2026-12-07 등록 · 사이트맵 제출. 교회 계정은 나중에 소유자로 추가 |
| 네이버 서치어드바이저 | 아직 없음 | 개발자가 진행 예정 |
| 유튜브 · 인스타그램 | 교회 | 설교 영상은 유튜브 주소만 적으면 홈페이지에 나온다 |

- 소유권 · 배포는 교회 계정, 개발(코드)은 개발자 계정이 맡는다(2026-11-28 결정).
- 계정 비밀번호는 교회가 보관한다. 저장소 · 문서 · 대화에 적지 않는다.

## Cloudflare DNS 기록 — 지우거나 바꾸지 말 것

교회 Cloudflare → `chungpa21.org` → DNS에 아래 8개가 있다. 하나라도 지우면 해당 기능이 멈춘다.

| 종류 | 이름 | 값(앞부분) | 쓰는 곳 | 프록시 |
|---|---|---|---|---|
| A | `chungpa21.org` | `216.198.79.1` | 홈페이지(Vercel) | 끔(DNS only) |
| CNAME | `www` | `…vercel-dns-016.com` | 홈페이지(Vercel) | 끔 |
| CNAME | `media` | R2 사진 보관소(자동으로 만들어짐) | 사진 주소 | 켬 |
| TXT | `chungpa21.org` | `google-site-verification=…` | 구글 서치 콘솔 소유 확인 | — |
| TXT | `resend._domainkey` | `p=MIGf…` | 문의 메일 인증(DKIM) | — |
| CNAME | `rsend` | `rsend-apne1.forge.rmta.net` | 문의 메일(Resend) | 끔 |
| CNAME | `send` | `send.forge.rmta.net` | 문의 메일(Resend) | 끔 |
| TXT | `_dmarc` | `v=DMARC1; p=none;` | 메일 위조 방지 | — |

- Vercel 앞(A · `www`)에는 Cloudflare 프록시(주황 구름)를 켜지 않는다. Cloudflare가 「켜라」고 권해도 그대로 둔다.
- 메일(MX) 기록은 없다. 교회 메일은 Gmail이라 도메인과 상관없다.

## 교회가 할 일 — 기한 순

1. **도메인 연장 — 2027-01-16 전**(교회 담당자 · 후이즈).
   - 후이즈 로그인 → 도메인 관리 → `chungpa21.org` 연장.
   - **「도메인만 연장하기」를 고른다.** 기본으로 선택된 「도메인 + 메일 함께」(3년 954,000원 + 부가세)가 아니다.
   - `.org`는 1년 28,600원 · 5년 122,000원(2026-12-07 화면 기준). 블라인드(명의 숨김) 서비스는 `.org`에 안 된다.
   - 자동 연장이 있으면 켠다. 관리 정보(연락처 · 메일)도 교회 것으로 고친다.
   - 웹처치가 보내는 연장 청구서는 내지 않는다. 도메인은 이미 교회 계정에 있다.
2. **GitHub 초대 수락 — 2026-12-14까지**(`chungpa21c`). 1부 4. 만료되면 개발자에게 다시 요청한다.
3. **웹처치 계약 정리**: 옛 사이트는 12/7에 닫혔다. 월납 호스팅을 해지하면서 두 가지를 요청한다.
   - 웹처치 DNS 서버에 남은 `chungpa21.org` 기록을 지워 달라. 남아 있으면 일부 통신사 DNS가 잠깐 옛 주소로 안내할 수 있다(12/7 KT에서 1시간쯤 있었다).
   - 자료 보관(중지 뒤 1년)이 필요 없으면 그렇다고 알린다.
4. **보완 목록 「가」 답 · 파일**(아래)과 **「나」 결정**.

## 보완 목록 — 교회가 확인해 줘야 할 것

지금 홈페이지 문구 중 일부는 교회 확인 없이 임시로 써 둔 것이다. 목록과 진행 표시는 **`content/CHECKLIST.md`** 에 있다(2026-12-07: 가 18개 남음 · 나1 도메인 끝). Claude Code에 「보완 목록 보여줘」라고 하면 하나씩 묻고 고친다.

**작업자가 할 수 있는 일(가)** — 교회에 물어 답 · 파일만 받으면 된다

| | 할 일 | 고칠 곳 |
|---|---|---|
| 가1 | 홈 첫 장 표어 배너 그림 한 장(약 2400 × 650)과 대체 문구 | `pages/home.yaml`의 `banner.image` · `banner.alt`. 뒤쪽 사진 3장은 별도 항목 `hero.slides` |
| 가2 | 담임목사 큰 사진(지금 185×219px) | `pages/about.yaml` |
| 가3 | CU 로고 파일 | `pages/community.yaml` CU `logo` |
| 가4 | 청소년부 사진(`community-students.webp`) 공개 여부 | 비공개로 정하면 아래 순서대로 한다. ① 작업자가 `pages/community.yaml` 청소년부의 `image`와 `site.yaml`의 `subTopPhotos` 세 항목(`about` · `album` · `visit`)을 다른 사진으로 바꾼다. ② 개발자에게 머리 띠 기본 사진(`src/components/layout/SubFrame.tsx`의 `SUB_TOP_FALLBACK`) 교체를 요청한다. ③ 모두 바꾼 뒤 원본 `public/images/site/community-students.webp`를 지운다(남아 있으면 주소로 직접 열린다). ④ 배포 뒤 청소년부 본문, 세 메뉴와 `/privacy`의 머리 띠, 옛 사진 주소가 열리지 않는지 확인한다. |
| 가5 | 새가족 질문 답(복장 · 주차 · 예배 시간 · 아이 · 헌금 · 식사) | `pages/visit.yaml` |
| 가6 | 처음 오시면 진행 순서(안내 위원 · 새가족 등록 · 식사) | `pages/visit.yaml` |
| 가7 | 주차 지원 문구가 사실인지 | `site.yaml` |
| 가8 | 예배별 설명 · 안내 문구 | `site.yaml` · `pages/service-times.yaml` |
| 가9 | 담임목사 소개 · 약력 · 인사말 | `pages/about.yaml` |
| 가10 | 신앙고백 | `pages/about.yaml` |
| 가11 | 공동체 소개 · 인원 · 문의 번호(청소년부 02-714-0042) | `pages/community.yaml` |
| 가12 | 사무실 운영 시간 | `pages/contact.yaml` |
| 가13 | 지하철 · 버스 · 주차 안내 | `pages/location.yaml`(교통편) · `pages/visit.yaml` faq(주차) |
| 가14 | 우편번호 | `site.yaml` |
| 가15 | 교회 위치 좌표(지도에서 확인, 짐작 금지) | `site.yaml` |
| 가16~18 | 개인정보처리방침: 보호책임자 · 보관 기간 · 시행일 | `pages/privacy.yaml` |

**교회가 정하고 개발자가 할 일(나)** — 정한 내용을 `content/CHECKLIST.md` 「정한 것」 줄에 적어 두면 개발자가 이어서 한다.

- ~~나1. 도메인 연결~~ — 2026-12-07 끝(남은 교회 몫은 위 「교회가 할 일」 ①③)
- 나2. 구글 지도를 유지할지, 카카오 지도로 바꿀지.
  - 지금 구글 지도가 있는 곳: 새가족 안내 · 예배시간 본문, 공통 바닥글.
  - 두 페이지의 「오시는 길」에는 카카오맵 · 네이버 지도 길찾기 버튼도 있다.
- 나3. GitHub · Vercel을 교회 계정으로 옮기는 시점. 자동 반영도 이때 켜는 것을 권한다.
- 나4. 지도 등록(카카오맵 · 구글 지도 · 네이버) — 따라 하는 순서는 `docs/map-listings.md`.
  - 구글 지도의 「웹사이트」가 교회 홈페이지가 아닌 `phcoder.rf.gd`로 걸려 있다. 교회가 만든 페이지인지 먼저 확인한다.

## 도메인 경과 (기록)

| 날짜 | 일 |
|---|---|
| 2026-11-28 | 조회. 웹처치가 관리하고, 등록 기관은 후이즈, DNS는 웹처치 서버였다. 도메인 메일은 없었다 |
| 2026-12-01 | 웹처치 답 세 번. 이전 수수료 없음, 등록인은 이미 「청파중앙교회」였다. 교회가 후이즈 계정을 만들어 알려 줬고, **도메인이 교회 후이즈 계정으로 넘어옴**. 게시물 백업(99,000원)은 사지 않기로 함 |
| 2026-12-07 | 교회 Cloudflare에 DNS를 만들고 후이즈 네임서버를 Cloudflare로 바꿈. **새 홈페이지 연결 끝**. 사진 주소 · 문의 메일 주소를 교회 도메인으로 바꿨고, 구글 서치 콘솔에 등록했다. 웹처치는 같은 날 옛 사이트를 닫았다 |

## 연락

막히거나 코드가 바뀌어야 하는 일은 개발자(`onapond`)에게 PR 주소와 함께 알린다.
