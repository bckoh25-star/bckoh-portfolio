import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

const num = Instrument_Serif({
  variable: "--font-num",
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

export const metadata: Metadata = {
  title: "고병찬 — 문제를 먼저 발견하고, 도구는 직접 만드는 총무",
  description:
    "총무 7년차 고병찬의 포트폴리오. 누수 비용 점검, 근태시스템 이관, IoT 온도 모니터링, 임직원 가이드북, 부재 시 업무 백업 구조.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={num.variable}>
      <body>{children}</body>
    </html>
  );
}
