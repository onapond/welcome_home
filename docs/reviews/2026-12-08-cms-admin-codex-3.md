판정: 고칠 것 있음

- 높음 · `.github/workflows/scope.yml:29` · 파일 목록과 개수는 PR의 현재 상태에서 읽고, 57행은 검사를 시작한 시점의 커밋을 꺼냅니다. 같은 초안을 연속 저장하면 파일 수가 같아도 이전 커밋의 업로드가 형식 검사에서 빠질 수 있습니다. 이벤트의 base·head SHA로 변경 목록을 산출하고, 같은 head의 파일을 검사하세요. [GitHub 변경 파일 API](https://docs.github.com/en/rest/pulls/pulls#list-pull-requests-files)
- 중간 · `public/admin/config.yml:49` · 여섯 편집 폴더에 `_template.md`가 실제 글과 같은 확장자로 들어 있고 CMS 목록에서 제외하는 설정이 없습니다. 작업자가 예시 주보를 열어 이번 주 PDF로 바꾸면 게시까지 마쳐도 홈페이지는 그 파일을 건너뜁니다(`src/lib/content/load.ts:208`). 템플릿은 기존 작성 절차에서 계속 쓸 수 있게 두고 CMS 편집 목록에서 제외하세요. [Sveltia 목록 규칙](https://sveltiacms.app/docs/collections/entries/listings#including-and-excluding-entries)
- 중간 · `public/admin/config.yml:145` · 소식·사진첩·특별영상의 사진 선택기는 기본값으로 SVG도 받습니다. 행사 포스터 SVG를 선택하면 초안은 공개 저장소에 저장되지만 `scope.yml:83`에서 게시가 막히며, 인계서대로 기다렸다 다시 눌러도 해결되지 않습니다. 사진 필드의 `accept`에서 SVG를 제외하고 JPG·PNG로 올리도록 안내하세요. [Sveltia 사진 필드](https://sveltiacms.app/docs/fields/image)

2차 지적 중 목록 조회 실패 시 중단, 설교자 기본값 제거, 검사 미실행 시 안내, 준비 중 표시와 자동 배포 안내는 반영됐습니다. 실제 작업자 계정의 로그인·저장·게시와 Vercel 배포는 미확인입니다.

고칠 것 있음
