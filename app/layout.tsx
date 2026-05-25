import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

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
      <body className="antialiased flex flex-col min-h-screen">
        {/* 상단 네비게이션 바 (헤더) */}
        <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link
              href="/"
              className="text-xl font-bold text-blue-600 tracking-tight"
            >
              Runners Mark
            </Link>
            <nav className="space-x-6 font-medium text-gray-600 text-sm md:text-base">
              <Link href="/shop" className="hover:text-blue-600 transition">
                스토어(대여/구매)
              </Link>
              <Link
                href="/portfolio"
                className="hover:text-blue-600 transition"
              >
                나의 러닝 기록
              </Link>
              {/* 👇 새롭게 추가된 메뉴 */}
              <Link
                href="/device"
                className="hover:text-blue-600 transition text-blue-600 font-bold"
              >
                내 기기 관리
              </Link>
            </nav>
          </div>
        </header>

        {/* 각 페이지의 본문이 들어갈 자리 (flex-grow를 줘서 본문이 짧아도 푸터가 바닥에 붙게 만듭니다) */}
        <main className="flex-grow w-full max-w-5xl mx-auto">{children}</main>

        {/* 👇 새롭게 추가된 하단 푸터 (Footer) 영역 */}
        <footer className="bg-gray-50 border-t border-gray-200 mt-20">
          <div className="max-w-5xl mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6">
              {/* 왼쪽: 로고 및 브랜드 설명 */}
              <div className="text-center md:text-left">
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  Runners Mark
                </h2>
                <p className="text-sm text-gray-500">
                  모든 1km의 순간을 완벽하게 기록하다.
                </p>
              </div>

              {/* 오른쪽: 이용약관 등 부가 메뉴 */}
              <div className="flex gap-6 text-sm text-gray-500 font-medium">
                <Link href="/terms" className="hover:text-gray-900 transition">
                  이용약관
                </Link>
                <Link
                  href="/privacy"
                  className="hover:text-gray-900 transition"
                >
                  개인정보처리방침
                </Link>
                <Link
                  href="/support"
                  className="hover:text-gray-900 transition"
                >
                  고객센터
                </Link>
              </div>
            </div>

            {/* 맨 아래 카피라이트 */}
            <div className="mt-10 pt-8 border-t border-gray-200 text-center text-sm text-gray-400">
              © {new Date().getFullYear()} Runners Mark. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
