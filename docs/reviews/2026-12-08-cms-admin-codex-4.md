판정: 고칠 것 있음

- 중간 · `.github/workflows/scope.yml:47` · 작업자가 `public/images/news/예배.webp`를 올리면 Git 기본 설정은 경로 전체를 따옴표로 감쌉니다. 48행은 첫 글자가 따옴표인 경로를 범위 밖으로 판정해 정상 사진의 병합을 막습니다. 변경 목록을 `git diff --name-status --no-renames -z`로 만들고 범위 검사와 MIME 검사 모두 상태·경로를 NUL 단위로 읽으세요. [Git 경로 출력 규칙](https://git-scm.com/docs/git-diff#Documentation/git-diff.txt--z)
- 중간 · `public/admin/config.yml:155` · 소식 본문에 사진을 넣고 캡션을 쓰면 CMS는 HTML `<figure>`로 저장합니다. 홈페이지 렌더러(`src/components/ui/Markdown.tsx:78`)와 같은 설정으로 확인하니 사진 자리에는 HTML 태그가 글자로 보였습니다. 본문 편집기의 `captioned_images`를 끄고, 설명은 사진 아래 문단에 쓰도록 안내하세요. [Sveltia 본문 사진 캡션 규칙](https://sveltiacms.app/docs/fields/richtext#image-captions)

3차 지적 중 변경 목록과 검사 대상은 같은 PR 커밋으로 고정됐고, 사진 필드 네 곳에 허용 형식이 지정됐습니다. 현재 Markdown 파일 1,422개에 제목 필터를 적용해 여섯 폴더에서 각각 `_template.md`만 제외되는 것을 확인했습니다. 실제 작업자 계정의 로그인·저장·게시와 Vercel 배포는 미확인입니다.

고칠 것 있음
