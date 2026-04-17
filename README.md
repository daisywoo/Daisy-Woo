# Daisy Woo

Next.js로 만든 해외영업 포트폴리오 원페이지 웹사이트입니다.  
DB 없이 한 페이지로 구성되어 있으며, 지원용 포트폴리오나 자기소개 사이트로 바로 활용할 수 있습니다.

## Stack

- Next.js 15
- React 19
- TypeScript
- CSS

## Run

```bash
npm install
npm run dev
```

개발 서버가 실행되면 브라우저에서 `http://localhost:3000` 으로 확인할 수 있습니다.

## Build

```bash
npm run build
npm start
```

## Structure

```text
app/
  globals.css
  layout.tsx
  page.tsx
```

- `app/page.tsx`: 메인 원페이지 포트폴리오 콘텐츠
- `app/globals.css`: 전체 스타일과 반응형 레이아웃
- `app/layout.tsx`: 기본 레이아웃과 메타데이터

## Customize

현재 사이트에는 아래 섹션이 포함되어 있습니다.

- Hero
- Profile
- Strengths
- Impact
- Experience
- Contact

다음 항목을 본인 정보에 맞게 수정하면 바로 실사용 가능합니다.

- 이름 또는 브랜드명
- 경력 기간
- 실제 성과 수치
- 이메일, LinkedIn, 이력서 링크
- 타깃 국가 및 산업군

## Notes

- DB는 사용하지 않습니다.
- 정적 콘텐츠 중심의 단일 페이지 사이트입니다.
- 현재 프로젝트는 `npm run build` 기준으로 빌드 확인이 완료되었습니다.
