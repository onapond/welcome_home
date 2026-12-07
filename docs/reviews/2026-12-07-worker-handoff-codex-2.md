판정: 고칠 것 있음

|번호|상태|근거|
|---|---|---|
|1|해결|photos.mjs:65 링크·정션 거부, 156행 실제 위치 재확인.|
|2|해결|photos.mjs:142 두 파일명 집계, 168행 배타적 복사.|
|3|부분|photos.mjs:180 일괄 변환 후 이번 복사본·빈 새 폴더만 정리한다. 삭제 오류 때 잔여물이 남는다.|
|4|부분|settings.json:14 정상 push가 일치하지만 추가 대상까지 허용한다.|
|5|부분|pre-commit:22 범위 밖 변경과 대표적 훅 생략 옵션을 막지만 브랜치 판별 오류는 통과한다.|
|6|부분|SKILL.md:34–37 gh 2.96은 두 검사 조회·SHA 지정 병합을 지원한다. 검사 등록 지연 처리가 남았다.|
|7|해결|SKILL.md:47–48 커밋 전에는 해당 경로만 스테이징에서 빼고, scope 실패는 개발자에게 넘긴다.|
|8|해결|SKILL.md:27 요청마다 남은 변경을 확인하고 fetch한 origin/main에서 시작한다.|
|9|부분|SKILL.md:31·worker-setup.md:135 작업자 확인을 받지만 못 봤다고 적어도 병합된다. 주보 예시는 목록이라 PDF 내용도 확인할 수 없다.|
|10|부분|worker-setup.md:40 셸 구분은 맞지만 104행의 Windows 시작 명령은 Git Bash에서 경로 이동에 실패해도 Claude를 실행한다.|
|11|부분|worker-setup.md:94 기존 훅은 보존한다. content/README.md:7대로 연결해도 SKILL.md:20은 경로 문자열만 보고 작업을 막는다.|
|12|해결|SKILL.md:60, worker-setup.md:148에 선택 표지 thumbnail을 명시했다.|

**남은 문제와 수정 방향** · SKILL.md는 `.claude/skills/content-update/SKILL.md`다.

- 높음 · `.claude/settings.json:14` 현재 브랜치와 단일 push 대상을 검증하는 명령만 허용한다. `.githooks/pre-commit:21` 브랜치 조회 실패와 27행의 grep 오류도 성공 처리하므로 전체 ref를 읽고 정상적인 미일치와 오류를 구분한다.
- 중간 · `.githooks/pre-commit:1` autocrlf=true로 체크아웃할 내용을 Bash로 검사하니 11행에서 구문 오류가 났다. 훅에 `text eol=lf`를 지정한다. origin/main이 없으면 23행에서 커밋을 막는다.
- 중간 · `.githooks/pre-commit:25` main의 코드 변경을 포함한 충돌을 해결해도 옛 공통 조상과 비교해 커밋이 막힌다. main 병합 중에는 병합할 main 기준으로 작업자 변경을 검사한다.
- 중간 · `SKILL.md:36` scope만 끝났으면 watch가 즉시 끝나 재조회 횟수를 소진한다. 두 결과가 나올 때까지 10초 간격으로 최대 10분 기다린다. [gh 2.96 구현](https://github.com/cli/cli/blob/v2.96.0/pkg/cmd/pr/checks/checks.go#L205-L212)
- 중간 · `SKILL.md:31` 주보 상세에서 PDF까지 열고 미확인이면 병합을 보류한다. 새 설치에서 기존 사진은 빈 /media를 가리키므로 미리보기에 공개 R2 주소를 설정한다.
- 중간 · `SKILL.md:31` Next 16.2.2가 추적 파일 next-env.d.ts의 import를 .next/dev로 바꿔 다음 요청이 멈춘다. 종료 후 시작 전과 비교해 자동 변경분만 복원한다.
- 중간 · `docs/worker-setup.md:104` Git Bash에는 75행의 경로와 `&&`를 쓴다. `SKILL.md:20` 기존 훅은 개발자가 연결한 뒤 실제 프로젝트 검사 호출로 확인한다.
- 낮음 · `scripts/photos.mjs:180` 삭제 오류가 나도 다음 파일 정리를 계속하고 남은 경로를 알려 준다.

고칠 것 있음
