판정: 고칠 것 있음

1. **높음 · `scripts/photos.mjs:42`** — `path.relative(imagesRoot, outDir)`는 경로 문자열만 검사한다. 상위 디렉터리가 링크면 72행과 112행이 `public/images/` 밖에 폴더와 사진을 쓴다. 생성 전에 저장소부터 기존 경로 구성요소를 검사해 링크·정션을 거부하고 실제 저장 위치를 확인한다.

2. **중간 · `scripts/photos.mjs:78`** — 번호 계산은 큰 사진만 센다. 작은 사진만 남은 번호를 재사용하면 117행이 기존 썸네일을 덮어쓴다. 두 변환을 동시에 시작해도 같은 번호를 고를 수 있다. 두 파일명을 모두 집계하고 번호를 배타적으로 확보한다.

3. **중간 · `scripts/photos.mjs:108`** — 사진마다 즉시 `.toFile`하지만 붙여 넣을 줄은 전부 성공해야 출력한다. Windows에서 JPG 다음 HEIC가 실패하면 앞 사진은 남고, JPG로 교체해 일괄 재시도하면 앞 사진이 다른 번호로 중복된다. 임시 위치에서 변환을 마친 뒤 반영하고 실패하면 이번 실행의 산출물만 정리한다.

4. **중간 · `.claude/settings.json:13`** — `content/:*`는 `content/ *`와 같아서 실제 브랜치 인수 `content/2026-12-14-bulletin`과 일치하지 않는다. 정상 push에도 승인이 필요하다. 현재 브랜치와 단일 push 대상을 검증하는 명령만 허용한다. [Claude Code 권한 문법](https://code.claude.com/docs/en/permissions#wildcard-patterns)

5. **높음 · `.claude/settings.json:11`** — `git add:*`와 `git commit:*`는 요청 밖 파일의 스테이징과 훅 생략까지 허용한다. 공개 브랜치에 push한 뒤에야 `scope`가 실패하므로 실수로 포함한 파일은 이미 공개된다. 올릴 경로와 스테이징 목록을 검사하고 훅을 실행하는 커밋 절차만 사전 허용한다.

6. **중간 · `.claude/skills/content-update/SKILL.md:33`** — `--watch`는 보고된 검사만 기다린다. `scope`만 먼저 끝나고 `check`가 아직 없을 때의 재조회 절차가 없고, 검사 직후 새 커밋이 올라오면 다른 내용이 병합될 수 있다. 두 이름의 성공을 같은 PR 버전에서 확인하고 확인한 SHA를 `--match-head-commit`에 넘긴다. [병합 옵션](https://cli.github.com/manual/gh_pr_merge)

7. **중간 · `.claude/skills/content-update/SKILL.md:44`** — 추적 파일에 대한 `git restore --source=origin/main -- <경로>`는 작업 트리만 복원한다. 32행대로 세 폴더만 스테이징하면 범위 밖 파일의 복원은 커밋되지 않아 같은 검사가 다시 실패한다. 해당 경로만 `--staged --worktree`로 복원하고 커밋할 차이를 확인한다.

8. **중간 · `.claude/skills/content-update/SKILL.md:28`** — 시작 점검은 세션당 한 번이고 `git switch -c`는 현재 브랜치에서 갈라진다. 첫 PR이 개발자 검토 대기로 남으면 다음 요청의 PR에 첫 변경도 들어간다. 요청마다 남은 변경을 확인하고 최신 `origin/main`을 시작점으로 명시한다.

9. **중간 · `.claude/skills/content-update/SKILL.md:31`** — 사진·배너 변경도 「콘텐츠 검사 통과」 뒤 바로 올린다. 사진이 잘못 잘려도 빌드는 성공할 수 있다. 화면 변경은 병합 전 실제 브라우저로 해당 페이지를 열고 확인 결과를 PR에 남기도록 두 문서에 넣는다(`docs/검토규칙.md:27`, ⑯).

10. **중간 · `docs/worker-setup.md:38`** — Windows Git Bash에서도 `uname -s`가 성공해 「실패하면 Windows」 분기를 타지 않는다. 72행의 `%USERPROFILE%`도 안내한 PowerShell에서는 확장되지 않는다. Git Bash와 PowerShell을 구별하고 셸별로 문서 폴더 경로를 구한다.

11. **중간 · `docs/worker-setup.md:87`** — 기존 훅이 있을 때 `git config core.hooksPath .githooks`를 실행하면 이 저장소에서 기존 훅이 꺼진다. `content/README.md:7`대로 기존 훅을 보존하고 프로젝트 검사를 연결하도록 안내한다.

12. **낮음 · `docs/worker-setup.md:137`** — 설교 사진 칸의 「없음」은 `content/sermons/_template.md:11`의 선택 항목 `thumbnail`과 다르다. 직원이 설교 표지를 주는 경우를 스킬 55행과 인계서 양쪽에 적는다.

고칠 것 있음
