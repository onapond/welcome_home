판정: 고칠 것 있음

- 높음 · `.github/workflows/scope.yml:82` · 업로드 목록을 받는 `gh api`가 실패해도 반복문은 성공으로 끝납니다. 조회가 끊긴 뒤의 파일은 실제 형식을 검사하지 않고도 필수 검사 `scope`를 통과할 수 있습니다. 28행과 82행이 같은 PR 커밋의 변경 목록을 한 번만 구해 쓰고, 조회 실패나 목록 누락 시 검사를 중단하세요. API는 페이지를 끝까지 읽어도 최대 3,000개만 반환합니다. [GitHub 파일 목록 규격](https://docs.github.com/en/rest/pulls/pulls#list-pull-requests-files)
- 중간 · `public/admin/config.yml:94` · 기존 금요기도회 설교 9건에는 설교자 기록이 없습니다. 「사순절 기도회 간증」처럼 설교자가 비어 있는 글을 열면 CMS가 ‘김항우 목사’를 채워, 제목만 고쳐도 확인되지 않은 이름이 함께 저장될 수 있습니다. 이름은 입력 예시로 옮기고 기본값은 비워 두세요. [Sveltia 문자열 기본값](https://sveltiacms.app/docs/fields/string#default)
- 중간 · `docs/worker-setup.md:17` · 공개 저장소는 12월 2일부터 별도 허용 정책이 없으면 `pull_request_target` 검사가 시작되지 않습니다. 이때 ‘1분 뒤 다시 게시’해도 병합은 막힙니다. 운영 저장소의 정책 적용 여부를 확인하고, 필수 검사 자체가 뜨지 않을 때 개발자가 확인할 설정을 안내하세요. [GitHub 변경 공지](https://github.blog/changelog/2026-11-02-pull_request_target-blocked-by-default-december-2/)
- 중간 · `docs/worker-setup.md:246` · 요청서 기준으로 GitHub App은 아직 생성 전인데 인계서는 로그인 가능한 상태로 안내합니다. 앱 설치와 운영 인증 설정을 마치고 작업자 계정으로 로그인·게시를 확인할 때까지 준비 중으로 표시하세요. 125행의 수동 배포 안내도 232행의 병합 후 자동 배포와 맞추세요.

1차 지적 중 심볼릭 링크 차단, 첫 저장 전 공개 안내, 옛 R2 글의 편집 경로, 작은 사진 갱신·정리, 가4의 교체 대상은 반영됐습니다. 실제 GitHub 로그인·저장·병합과 Vercel 배포는 미확인입니다.

고칠 것 있음
