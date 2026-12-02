# Supa Portfolio

Next.js App Router와 Payload CMS로 운영하는 포트폴리오입니다. 프로젝트 제목, 슬러그, 소개는 Supabase PostgreSQL의 전용 스키마에 저장합니다. 홈은 매 요청마다 Payload Local API로 읽어 편집 내용을 반영합니다.

## 개발

Node.js 24.22.3 이상 24.x와 pnpm 10.33.0을 사용합니다.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

[홈](http://127.0.0.1:3000) · [관리자](http://127.0.0.1:3000/admin) · [프로젝트 REST API](http://127.0.0.1:3000/api/projects)

첫 실행은 로컬 관리자 화면에서 본인의 이메일과 비밀번호로 첫 계정을 생성합니다. 이후 편집자는 로그인하여 프로젝트를 추가하거나 수정할 수 있습니다. 계정 생성 전에는 외부에 배포하지 마세요.

## 환경 설정

현재 작업 폴더는 연결된 Supabase를 사용합니다. 새 환경에서는 .env.example을 .env.local로 복사하고 다음 값을 설정합니다.

| 변수 | 용도 |
| --- | --- |
| DATABASE_URL | 서버 전용 PostgreSQL 접속 URI. 호스팅 환경에서는 전용 계정과 Supabase pooler를 사용합니다. 이 프로젝트의 URI 옵션은 `sslmode=verify-full&sslrootcert=supabase/certs/prod-ca-2021.crt`입니다. |
| PAYLOAD_SECRET | 세션 서명 및 암호화용 비밀값. 운영 환경에서 고정하여 사용합니다. |
| NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY | 선택 사항. 기존 Storage 연결 점검 명령인 pnpm db:check에 사용합니다. |

새 DB에는 supabase/migrations의 SQL을 먼저 적용합니다. 첫 마이그레이션은 비공개 payload 스키마, portfolio_payload 역할, 초기 프로젝트를 생성합니다. DB 관리자가 이 역할에 LOGIN과 고유 비밀번호를 설정한 뒤 해당 계정의 URI를 앱에 제공합니다. 로컬 Supabase는 Docker 실행 후 `pnpm db:start`와 `pnpm exec supabase migration up --local`로 준비할 수 있습니다.

## 스키마와 배포

- 컬렉션 정의는 src/payload.config.ts에 있습니다. 변경 후 `pnpm exec payload generate:types`와 `pnpm exec payload generate:importmap`을 실행합니다.
- Payload의 자동 스키마 반영은 꺼져 있습니다. src/migrations는 Payload가 차이를 계산할 때 사용하는 생성 기록입니다. 스키마 변경 시 `pnpm exec payload migrate:create`의 UP SQL을 검토해 supabase/migrations에 추가하고, 새 테이블 및 시퀀스에 앱 계정 권한을 부여합니다. 실행은 Supabase CLI 한 곳에서 관리합니다.
- 원격 반영은 `pnpm exec supabase db push --linked`로 진행합니다. 프리뷰 환경에는 별도 테스트 DB와 비밀값을 사용하세요.
- Vercel 프로젝트에 서버용 DATABASE_URL과 PAYLOAD_SECRET을 등록합니다. Node.js는 24.x, 빌드 명령은 `pnpm build`입니다.
- 로컬 검증은 `pnpm typecheck`, `pnpm build` 순으로 진행합니다.

GitHub의 `main` 브랜치에 푸시하면 Vercel의 `hwanjunys-projects/supa-portfolio` 프로젝트가 운영 배포를 시작합니다.

## 버거 메뉴 편집

로그인 후 /admin의 **버거 메뉴**에서 이름, 영문 이름, 종류, 원화 가격, 설명, 배지, 이미지 주소를 편집합니다. 가격은 0 이상의 정수로 입력합니다. 이미지 주소에는 공개 HTTPS 이미지 URL 또는 기존 사이트 이미지 경로를 넣습니다. 현재 이미지 경로는 /bun-club/classic.jpg, /bun-club/bacon.jpg, /bun-club/chicken.jpg입니다. 이미지 파일 업로드는 지원하지 않습니다.

정렬 순서가 작은 메뉴부터 표시하며, 같은 순서에서는 생성된 ID 순으로 표시합니다. 공개 메뉴에 표시를 해제하면 비로그인 방문자에게 노출되지 않습니다. 메뉴를 모두 숨기거나 삭제하면 준비 중 안내가 표시됩니다. 공개 페이지는 매 요청마다 Payload Local API로 메뉴를 읽습니다.
