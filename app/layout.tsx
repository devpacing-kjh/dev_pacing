import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link"; // 페이지 이동을 도와주는 Next.js 기능

export const metadata: Metadata = {
  title: "마라톤 구간 기록 팔찌 스토어",
  description: "나만의 마라톤 완주 기념품",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="bg-gray-50 text-gray-900">
        {/* 상단 네비게이션 바 */}
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold text-blue-600">
              Runners Mark
            </Link>
            <nav className="space-x-6 font-medium text-gray-600">
              <Link href="/shop" className="hover:text-blue-600 transition">스토어(대여/구매)</Link>
              <Link href="/portfolio" className="hover:text-blue-600 transition">나의 러닝 기록</Link>
            </nav>
          </div>
        </header>

        {/* 각 페이지의 본문이 들어갈 자리 */}
        <main className="max-w-5xl mx-auto min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}