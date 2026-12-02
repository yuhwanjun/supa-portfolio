import "./portfolio.css";
import type { ReactNode } from 'react';

export const metadata = { title: 'BUN CLUB | 포트폴리오', description: '번클럽 브랜드 웹사이트와 프로젝트 포트폴리오' };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="ko"><body>{children}</body></html>;
}
