# 작업자 인계 11차 독립 검토

검토 대상은 10차 지적을 반영한 `9b2542f`의 사진 제외 및 미리보기 재시작 절차다.

## 수정할 항목

**중간 · 제외한 사진이 같은 앨범의 표지와 공유 미리보기에 남을 수 있다.** `.claude/skills/content-update/SKILL.md:108`은 사진 줄을 지운 뒤 남은 참조가 있으면 파일을 보존하도록 한다. 같은 글의 `cover`에서도 제외해야 하는 경우를 다루지 않는다. 미리보기 예시도 앨범 상세만 가리킨다(`.claude/skills/content-update/SKILL.md:41`).

- **실패 장면** — `content/albums/_template.md:6`대로 첫 사진을 표지로 지정한 뒤, 작업자가 “앨범에서 첫 사진을 빼 주세요”라고 한다. 템플릿을 메모리에서 읽어 첫 사진을 `photos`에서 뺐을 때 상세에 표시할 사진은 `002.webp` 한 장이었지만, 실제 `albumCover` 함수는 `001.webp`를 반환했다(`src/lib/content/index.ts:55`). 앨범 목록과 공유 미리보기는 그 표지를 사용한다(`src/app/news/gallery/page.tsx:21`, `src/app/news/gallery/[id]/page.tsx:27`). 상세 사진만 확인하면 제외한 사진이 남은 채 승인할 수 있다.
- **고칠 방향** — 앨범에서 사진을 뺄 때 같은 글의 `cover`가 그 사진이면 표지 지정을 함께 지우거나 남은 사진으로 바꾼다. 그 뒤 다른 글과 코드의 참조를 조회해 파일 삭제 여부를 정한다. 표지가 바뀐 경우 작업자는 상세와 목록을 함께 확인한다.

## 10차 지적 확인

- **같은 이름의 다른 사진과 구분** — 작업 지침 108줄이 원본과 축소본을 각각 전체 경로로 조회하도록 바뀌었다. 다른 앨범의 동명 파일은 해당 경로에 일치하지 않는다.
- **다른 화면에서 쓰는 사진 보존** — 홈 몽골 사진과 같은 경로가 예배·소식 설정에도 있다(`content/site.yaml:139`, `content/site.yaml:141`). 청소년부 기본 사진은 코드에서 같은 경로를 찾을 수 있다(`src/components/layout/SubFrame.tsx:14`). 두 사례 모두 새 조회 범위에 들어간다.
- **Windows 미리보기 종료** — 작업 지침 39줄과 `docs/worker-setup.md:139`의 Windows 명령이 설치된 Next.js의 안내와 일치한다(`node_modules/next/dist/build/lockfile.js:193`). Windows 실기와 브라우저 화면은 이번에 확인하지 않았다.

고칠 것 있음
