# 프로젝트 작업 지침

- Node.js 24.22.3 이상 24.x, pnpm, Next.js App Router, TypeScript, Tailwind CSS를 사용합니다.
- 프로젝트 소개는 Payload projects 컬렉션에 저장하고 공개 페이지는 서버의 Payload Local API로 읽습니다.
- 편집자는 /admin에서 Payload 계정으로 로그인합니다. 콘텐츠 쓰기와 사용자 정보 접근은 인증된 편집자에게만 허용합니다.
- Supabase 스키마 변경은 supabase/migrations의 SQL로 적용합니다. Payload 테이블은 비공개 payload 스키마에 두고 서버용 DB 계정에 필요한 권한만 부여합니다. 공개 테이블에는 권한과 RLS 정책을 함께 정의합니다.
- 환경변수가 바뀌면 .env.example과 README를 갱신합니다. 환경변수의 실제 값은 커밋하지 않습니다.
- 변경 후 pnpm typecheck와 pnpm build로 확인합니다.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
