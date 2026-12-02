import type { ReactNode } from 'react';

export const metadata = { title: '포트폴리오', description: '프로젝트 포트폴리오' };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="ko"><body>{children}</body></html>;
}
