# 청파중앙교회 홈페이지 리뉴얼 프로젝트

## 프로젝트 개요

청파중앙교회(대한예수교 장로회)의 홈페이지를 현대적으로 리뉴얼한다. 기존 WebChurch 템플릿 기반 사이트(chungpa21.org)를 Next.js 기반으로 전면 재구축한다.

## 교회 정보

- **교회명**: 청파중앙교회 (Chungpa Central Church)
- **교단**: 대한예수교 장로회
- **담임목사**: 김항우 목사
- **위치**: 서울특별시 용산구 청파로73길 58 (서계동)
- **연락처**: 02-714-0041~3, FAX 02-711-8166
- **비전**: "21세기 지도자를 길러내는 교회"
- **설립**: 1962년 (60년+ 역사)
- **유튜브**: https://www.youtube.com/channel/UC7Fk-mpsIQlgykLK4lW3t7g
- **청년부 인스타**: @chungpa_united
- **로고**: public/images/logo.png (붓글씨 "청" + 동심원 물결 + 교회명)
- **영문명**: Chungpa JoongAng Church

## 교회 표어 히스토리 (핵심 스토리라인)

| 년도 | 표어 | 키워드 |
|------|------|--------|
| 2024 | 우리는 한 가족입니다 | 소속감, 뿌리 |
| 2025 | 우리는 여행하는 사람들입니다 | 순례, 여정 |
| 2026 | 일어나 함께가자 | 행동, 동행 |

→ 공동체성을 강조하는 교회. "함께"가 핵심 키워드.

## 기술 스택

- **프레임워크**: Next.js 14+ (App Router)
- **스타일링**: Tailwind CSS
- **언어**: TypeScript
- **콘텐츠**: 저장소 파일(`content/`) — Claude Code가 고치고 git이 이력을 맡는다. Sanity는 제거함(2026-11-27 · 새 의존 추가 금지). 홈페이지는 Supabase를 쓰지 않는다(무료 한도 · 교적 DB와 분리). 폼 = Resend 메일 (사용자 결정 2026-11-27)
- **배포**: Vercel
- **지도**: Kakao Maps API
- **영상**: YouTube embed (설교 아카이브)
- **폰트**: G마켓 산스(`Chungpa Sans`) 하나로 제목 · 본문, 없는 글자만 Pretendard (12/4 · 아래 「타이포그래피」)

## 디자인 시스템

### 브랜드 컬러 (옛 사이트 색 — 12/4 디자인 반영 · 값의 원본은 `src/app/globals.css` `:root`)

```css
--color-primary: #283891;        /* 남색 (옛 사이트 · 메뉴 · 제목 · 경로 막대 · 바닥글) */
--color-primary-light: #3D4EAE;  /* 밝은 남색 */
--color-primary-pale: #5A6AC7;   /* 페일 남색 */
--color-secondary: #57B7DF;      /* 하늘색 (장식 · 남색 바탕 위 강조) */
--color-secondary-light: #8FD7EF;/* 밝은 하늘색 */
--color-accent: #D4A843;         /* 골드 악센트 (표어, 강조) */
--color-bar: #283891;            /* 경로 막대 · 휴대폰 서랍 */
--color-dark: #333333;           /* 텍스트 */
--color-dark-soft: #666666;      /* 서브 텍스트 */
--color-bg: #F5F5F5;             /* 배경 */
--color-bg-warm: #EEEEEE;        /* 세컨드 배경 */
--color-line: #E5E5E5;           /* 선 */
--color-white: #FFFFFF;
```

> **컬러 사용 원칙:**
> - 남색(primary)이 주요 색상: 네비게이션, CTA 버튼, 섹션 배경, 텍스트 강조
> - 하늘색(secondary)은 보조 색상: 배지, 장식 요소, 구분선, 남색 바탕 위 강조. 흰 바탕 글자색으로는 쓰지 않는다(대비 2.3:1) — 흰 바탕의 호버는 남색 + 밑줄
> - 골드(accent)는 최소한으로: 표어 라벨, 특별 강조에만 사용
> - 남색+하늘색 조합이 로고의 "붓글씨+물결" 2톤을 반영

### 디자인 원칙

1. **이모지/AI 아이콘 절대 금지**: 이모지(☀️🌙🙏 등)나 AI 생성 느낌의 아이콘을 사용하지 않는다. Lucide React 또는 커스텀 SVG 아이콘만 사용한다.
2. **실제 사진 사용**: 스톡 이미지 대신 교회 실제 사진을 우선 사용한다. 사진이 없는 경우 placeholder를 넣되, 절대로 AI 생성 이미지를 사용하지 않는다.
3. **절제된 디자인**: 과도한 장식 없이 타이포그래피와 여백으로 품격을 만든다.
4. **한국형 UX**: 카카오톡 공유, 네이버 지도 연동, 모바일 퍼스트를 기본으로 한다.

### 타이포그래피 (12/4 디자인 반영 — 옛 사이트처럼 한 글꼴)

```
제목 · 본문 모두: G마켓 산스(글꼴 이름 "Chungpa Sans", src/app/fonts) — 각진 평면 디자인과 맞춤
보조: Pretendard — G마켓 산스에 없는 글자(한자 등)만
숫자/시간: 같은 글꼴
```

### 로고 사용 규칙

로고 파일: `public/images/logo.png`

```
로고 구성 요소:
┌──────────────────────────────────────────┐
│  [붓글씨 "청"]  대한예수교 장로회         │
│  [동심원 물결]  청파중앙교회              │
│                 Chungpa JoongAng Church   │
└──────────────────────────────────────────┘
```

- **Header (밝은 배경)**: 원본 로고 그대로 사용
- **Header (어두운/투명 배경)**: 흰색 버전 필요 — 로고 이미지에 `brightness(0) invert(1)` 필터 또는 별도 white 버전 제작
- **Favicon**: 붓글씨 "청" 부분만 크롭해서 사용
- **최소 크기**: 높이 32px 이상
- **여백**: 로고 높이의 50% 이상 여백 확보

### 아이콘 규칙

```
✅ 허용: Lucide React 아이콘 (MapPin, Clock, Phone, Users, Play, ChevronRight 등)
✅ 허용: 교회 로고 SVG (제공된 로고 파일 기반)
✅ 허용: 커스텀 SVG 아이콘 (최소한의 선형 아이콘)
❌ 금지: 이모지 (☀️🌙🙏🏠🚶🌅📍🕐👶🅿️ 등)
❌ 금지: AI 생성 아이콘/이미지
❌ 금지: Font Awesome (너무 범용적)
```

## 사이트맵

```
/ (홈)
├── /about (교회소개)
│   ├── /about/vision (비전 & 미션)
│   ├── /about/pastor (담임목사 소개)
│   ├── /about/history (교회 역사)
│   └── /about/beliefs (신앙고백)
├── /visit (새가족 안내) ★ 핵심 페이지
│   ├── /visit/first-time (처음 오시는 분)
│   ├── /visit/service-times (예배 안내)
│   ├── /visit/location (오시는 길)
│   └── /visit/kids (자녀 프로그램)
├── /sermons (설교)
│   ├── /sermons/latest (최신 설교)
│   ├── /sermons/archive (설교 아카이브)
│   └── /sermons/[series] (시리즈별)
├── /community (공동체)
│   ├── /community/youth (청년부 United)
│   ├── /community/students (청소년부)
│   ├── /community/mission (선교)
│   └── /community/groups (소그룹/구역)
├── /connect (참여하기)
│   ├── /connect/serve (봉사)
│   ├── /connect/baptism (세례)
│   ├── /connect/give (헌금)
│   └── /connect/prayer (기도 요청)
├── /news (소식)
│   ├── /news/announcements (공지사항)
│   ├── /news/calendar (교회 캘린더)
│   ├── /news/bulletin (주보)
│   └── /news/gallery (갤러리)
└── /contact (문의)
```

## 페이지별 상세 요구사항

### 홈페이지 (/)
1. **히어로 섹션**: 풀스크린 슬라이더. 교회 실제 사진 배경 + 2026 표어 "일어나 함께가자" + CTA 2개(예배 안내/온라인 예배)
2. **예배 시간 바**: 주일/수요/금요/새벽 예배 시간을 한 줄로 표시. 아이콘은 Lucide의 Sun/Moon/Heart/Sunrise 사용
3. **표어 여정 섹션**: 2024→2025→2026 3년 타임라인. 원형 노드 + 연결선
4. **새가족 안내 섹션**: 좌측 텍스트 + 우측 사진. "방문 예약하기" CTA
5. **최신 설교 섹션**: 메인 카드 1개(최신) + 사이드 리스트 4개
6. **공동체 섹션**: 청년부/청소년부/선교 카드 3개
7. **오시는 길**: 카카오맵 임베드 + 교통편 안내
8. **푸터**: 3컬럼 링크 + 교회 정보 + SNS 링크

### 새가족 페이지 (/visit)
- 가장 중요한 페이지. 미국 성장교회의 "Plan Your Visit" 패턴 적용
- FAQ 아코디언: 복장, 주차, 예배 시간, 아이 프로그램 등
- "방문 예약" 폼: 이름, 연락처, 예배 선택, 인원수

### 설교 페이지 (/sermons)
- 유튜브 채널 연동 (iframe embed)
- 시리즈별 필터링
- 검색 기능
- 날짜/본문/설교자 메타데이터

## 코딩 컨벤션

### 파일 구조
```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx            # 홈
│   ├── about/
│   ├── visit/
│   ├── sermons/
│   ├── community/
│   ├── connect/
│   ├── news/
│   └── contact/
├── components/
│   ├── layout/             # Header, Footer, Nav
│   ├── ui/                 # Button, Card, Badge 등 공통 UI
│   ├── sections/           # 홈페이지 섹션 컴포넌트
│   └── features/           # 설교 플레이어, 지도, 폼 등
├── lib/
│   ├── content/            # content/ 파일 읽기 · 형식 검사
│   ├── media.ts            # 사진 주소
│   └── utils.ts
├── styles/
│   └── globals.css         # Tailwind + 커스텀 CSS variables
└── types/
    └── index.ts
```

### 네이밍
- 컴포넌트: PascalCase (HeroSection.tsx)
- 유틸: camelCase (formatDate.ts)
- CSS 클래스: Tailwind 유틸리티 + 커스텀 클래스는 kebab-case
- 상수: UPPER_SNAKE_CASE

### 품질 기준
- Lighthouse 성능 점수 90+
- 모든 이미지 next/image 사용 (lazy loading, WebP 자동 변환)
- 시맨틱 HTML (header, nav, main, section, article, footer)
- 접근성: aria-label, alt 텍스트, 키보드 내비게이션
- SEO: 메타태그, OG 태그, 구조화된 데이터 (Church schema)
- 반응형: 모바일(~768px) / 태블릿(~1024px) / 데스크톱(1024px~)

## 하네스

- 세션 순서: `/harness:start` → 작업 → `/harness:wrap` (설정: `.claude/harness.conf`)
- 먼저 읽을 것: `HANDOFF.md`의 「지금 상태」 절(최신) → 필요할 때 아래 세션 기록
- 검토 기준: `docs/검토규칙.md` (`/harness:review`)

| 명령 | 용도 |
|---|---|
| `npx tsc --noEmit && npm run lint && npm run build` | 점검(CHECK) |
| `vercel --prod --yes --scope onaponds-projects` | 배포 — 유일한 경로(push는 배포 안 됨) |

## 운영 모델 (사용자 결정 2026-11-27)

- **소유권은 교회**: 최종적으로 교회 계정이 GitHub 조직(공개 저장소) · Vercel · Supabase를 갖는다. 지금은 개발자 개인 계정(`onapond`)에서 작업하고 나중에 옮긴다.
- **개발 주도권은 개발자**: 코드 · 구조 변경은 개발자가 한다.
- **계정 나눔 (사용자 결정 2026-11-28)**: 소유권 · 배포 = 교회 계정, 개발 = 개발자 계정(`onapond`). 앞으로 운영 배포는 교회 계정에서 한다(이전 전까지는 `onaponds-projects`에서 배포).
- **main 규칙 (사용자 결정 2026-11-28 「일반적인 업로드는 다 할 수 있게, 코드단 수정만 바로 병합 못하게」)**: 저장소는 공개. main은 PR로만 들어가고, PR마다 GitHub 「범위 검사」(`.github/workflows/scope.yml`, 검사 이름 `scope`)가 돈다 — `content/` · `public/images/` · `public/bulletins/`만 바뀌면 통과해 작업자가 바로 병합, 코드가 섞이면 실패해 저장소 관리자(onapond)만 검토 후 병합. 강제 push · 삭제 금지
- **교회 직원 1명**: 개인 계정 또는 교회 계정으로 Claude Code를 써서 **콘텐츠 업데이트만** 한다. 작업자 요청(주보 PDF · 설교 · 소식 · 사진 등, 여러 파일 한꺼번에)은 `.claude/skills/content-update` 스킬대로 브랜치 → 검사 → PR로 처리한다.
- **배포에 비용이 생기면 안 된다**: Vercel Hobby + 공개 저장소 + Git 연동이 기본. Pro는 필요할 때만 교회가 판단한다.

### 핵심 규칙
1. **범위 지키기**: 콘텐츠 업데이트 작업에서는 `content/` · 이미지 외 파일을 고치지 않는다
2. **디자인 시스템 준수**: 위에 정의된 컬러/폰트/아이콘 규칙을 반드시 따른다
3. **이모지 금지**: UI에 이모지를 절대 사용하지 않는다. Lucide React 아이콘만 사용한다
4. **한국어 우선**: 모든 UI 텍스트는 한국어. 코드 주석은 영어 가능
5. **커밋 메시지**: `[역할] 작업 내용` 형식 (예: `[frontend] 히어로 섹션 구현`)
