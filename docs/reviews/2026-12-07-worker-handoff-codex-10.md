판정: 고칠 것 있음

| 9차 항목 | 상태 | 근거 |
|---|---|---|
| 지난 미리보기 때문에 재시작 실패 | 일부 해결 | `SKILL.md:39`가 시작 시 폴더·PID 확인과 일회 승인을 요구한다. Windows 종료 안내가 빠졌다. |
| 공유 사진을 지워 다른 화면이 깨짐 | 일부 해결 | `SKILL.md:108`, `docs/worker-setup.md:175`대로면 홈에서 뺀 몽골 사진은 예배·소식 머리 띠에 남는다(`content/site.yaml:139,141`). 코드에서 쓰는 사진은 놓친다. |
| 여러 경로 중 범위 밖 파일 오삭제 | 해결 | `SKILL.md:108`에 경로별 확인과 해당 파일의 스테이징·작업 폴더 복구 절차가 있다. |

**새 지적**

- 중간 · `.claude/skills/content-update/SKILL.md:108` · 새 앨범의 두 번째 사진을 빼도 `002.webp`는 기존 앨범 글 237개에서 검색된다. 이를 공유 사진으로 판단하면 제외한 사진이 공개 PR에 남는다. 원본과 축소본 각각의 전체 경로(`/images/albums/…/002.webp` 등)를 고정 문자열로 대조한다.
- 중간 · `.claude/skills/content-update/SKILL.md:108` · 청소년부 사진을 모든 콘텐츠 설정에서 교체해도 `src/components/layout/SubFrame.tsx:14`가 기본 사진으로 쓴다. 파일까지 지우면 개인정보 처리방침의 머리 띠가 깨진다. `content/CHECKLIST.md:24–29`처럼 `src/`도 조회하고 코드 참조가 남으면 개발자에게 교체를 요청한다.
- 중간 · `.claude/skills/content-update/SKILL.md:39`, `docs/worker-setup.md:139` · Windows Git Bash에서 `kill <PID>`로 기존 Windows Node 프로세스를 종료하지 못하면 미리보기를 다시 띄울 수 없다. 두 문서에 폴더·PID 확인과 일회 승인 뒤 Mac은 `kill`, Windows는 PowerShell에서 Next가 표시한 `taskkill /PID <PID> /F`를 쓰도록 적는다.

`src/` 삭제는 커밋 전 스테이징 검사(`.githooks/pre-commit:38–44`)와 push 전 전체 차이·커밋별 검사(`.githooks/pre-push:58–85`)에서 걸린다. 기존 합치기 이력 `a1b4422..1ebce4c`에서 일반 로그 2줄, 첫 부모 로그 1줄을 확인했다. 문서의 작업 순서에서 오산 사례는 찾지 못했다. 리허설과 Windows 실기 시험은 재실행하지 않았다.

고칠 것 있음
