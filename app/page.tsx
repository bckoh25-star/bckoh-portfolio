import Projects from "@/components/Projects";

const EMAIL = "bckoh25@gmail.com";

const nav = [
  ["#results", "핵심 성과"],
  ["#projects", "프로젝트"],
  ["#skills", "역량"],
  ["#career", "경력"],
];

// 모두 경력기술서에 있는 수치 — [숫자, 단위, 이름, 보충]
const results = [
  ["72", "개", "IT 툴 사용 여부 매달 자동 확인", "담당자에게 자동으로 확인, 미사용 건 해지"],
  ["72%", "", "시료폰 월 요금 절감", "16개 회선 전수 조사 후 정리"],
  ["22", "개 존", "IoT 온도 모니터링", "센서 약 30개"],
  ["30", "초", "개인정보 서류 발송", "기존 30분"],
  ["5", "개", "신규 오피스 오픈 참여", "1년간"],
];

const sideStats = [
  ["72", "개", "IT 툴 매달 자동 확인"],
  ["72%", "", "시료폰 월 요금 절감"],
  ["22", "개 존", "IoT 온도 모니터링"],
  ["30", "초", "서류 발송 (기존 30분)"],
];

const skills = [
  ["오피스 · 협력업체 운영", "9,000명 규모 대기업부터 100~200명 스타트업까지 운영했고, 1년간 신규 오피스 5개 오픈에 참여했습니다."],
  ["복리후생 운영", "대기업과 스타트업에서 임직원 복리후생을 운영했습니다."],
  ["IT 자산 · 비용 관리", "IT 툴 72개를 전수 점검하고, 지금도 쓰는지 매달 자동으로 확인합니다."],
  ["AI로 도구 제작", "근태시스템 이관, IoT 온도 모니터링, 사용 여부 확인 자동화처럼 필요한 도구를 직접 만듭니다."],
];

const makeTools = ["Claude", "Apps Script", "Slack Bot", "n8n"];
const workTools = ["Google Workspace", "Slack", "Notion", "Jira"];

const career = [
  ["2026.02 — 현재", "스푼랩스", "EX팀 · GA 단독 담당"],
  ["2025.09 — 2026.02", "매스프레소", "People팀 · IT/GA"],
  ["2023.08 — 2025.01", "Java 개발 과정", "수료"],
  ["2020.08 — 2023.05", "쿠팡", "Workplace Management & Benefit · 일반총무"],
  ["2018.01 — 2020.08", "이트너스", "경영지원팀"],
];

function Num({ n, unit, className = "" }: { n: string; unit: string; className?: string }) {
  return (
    <span className={"font-serif leading-none tracking-[-0.02em] " + className}>
      {n}
      {unit && <span className="ml-1 font-sans text-[0.26em] font-bold tracking-normal">{unit}</span>}
    </span>
  );
}

const h2 = "text-sm font-semibold text-mute";

export default function Page() {
  return (
    <div className="mx-auto grid max-w-[1200px] gap-x-20 px-6 md:px-10 lg:grid-cols-[340px_minmax(0,1fr)]">
      {/* 왼쪽: 소개 */}
      <header className="pt-16 lg:sticky lg:top-0 lg:max-h-screen lg:self-start lg:overflow-y-auto lg:pb-10 lg:pt-20">
        <h1 className="text-[52px] font-extrabold leading-[1.1] tracking-[-0.03em]">고병찬</h1>
        <p className="mt-3 text-sm font-medium text-accent">총무 · Workplace · Employee Experience</p>
        <p className="mt-8 text-[22px] font-bold leading-[1.45] tracking-[-0.02em]">
          문제를 먼저 발견하고, 필요한 도구는 AI로 직접 만드는 총무
        </p>
        <p className="mt-5 text-sm leading-[1.85] text-mute">
          총무 7년차입니다. 9,000명 규모 대기업부터 100~200명 스타트업까지 오피스, 협력업체, 복리후생, IT 자산을
          운영했습니다. 지금은 약 200명 규모 회사에서 총무를 단독으로 맡고 있습니다.
        </p>
        <div className="mt-7 flex flex-wrap gap-2">
          <a href="#projects" className="rounded-[8px] bg-ink px-5 py-3 text-sm font-semibold text-cream hover:bg-accent">
            프로젝트 보기
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-[8px] border border-ink px-5 py-3 text-sm font-semibold hover:border-accent hover:text-accent"
          >
            이메일
          </a>
        </div>

        <dl className="mt-7 grid grid-cols-2 overflow-hidden rounded-one border border-line bg-white">
          {sideStats.map(([n, unit, label], i) => (
            <div key={label} className={"-mb-px -mr-px border-b border-r border-line px-4 py-4"}>
              <dd>
                <Num n={n} unit={unit} className={"text-[36px] " + (i === 0 ? "text-accent" : "")} />
              </dd>
              <dt className="mt-2 text-xs text-mute">{label}</dt>
            </div>
          ))}
        </dl>

        <nav className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-sm font-semibold">
          {nav.map(([href, label]) => (
            <a key={href} href={href} className="hover:text-accent">
              {label}
            </a>
          ))}
        </nav>
      </header>

      {/* 오른쪽: 본문 */}
      <main className="min-w-0 pb-16 pt-16 lg:pt-20">
        <section id="results">
          <h2 className={h2}>핵심 성과</h2>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {results.map(([n, unit, label, sub], i) => (
              <div key={label} className="border-t border-ink pt-4">
                <dd>
                  <Num n={n} unit={unit} className={"text-[60px] " + (i === 0 ? "text-accent" : "")} />
                </dd>
                <dt className="mt-3 text-sm font-bold">{label}</dt>
                {sub && <p className="mt-1 text-xs tabular-nums text-mute">{sub}</p>}
              </div>
            ))}
          </dl>
        </section>

        <section id="projects" className="mt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
            <h2 className={h2}>주요 프로젝트</h2>
            <p className="text-xs text-mute">항목을 누르면 상세가 열립니다</p>
          </div>
          <div className="-mt-6">
            <Projects />
          </div>
        </section>

        <section id="skills" className="mt-24">
          <h2 className={h2}>역량과 도구</h2>
          <dl className="mt-6 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {skills.map(([head, body]) => (
              <div key={head}>
                <dt className="font-bold">{head}</dt>
                <dd className="mt-2 text-sm leading-[1.8] text-mute">{body}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-8 flex flex-wrap gap-2 text-sm font-semibold">
            {makeTools.map((t) => (
              <li key={t} className="rounded-[8px] border border-ink bg-ink px-3 py-1.5 text-cream">
                {t}
              </li>
            ))}
            {workTools.map((t) => (
              <li key={t} className="rounded-[8px] border border-ink px-3 py-1.5">
                {t}
              </li>
            ))}
          </ul>
        </section>

        <section id="career" className="mt-24">
          <h2 className={h2}>경력</h2>
          <ol className="mt-6 border-t border-line">
            {career.map(([period, org, role], i) => (
              <li key={period} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[180px_1fr]">
                <span className={"text-sm tabular-nums " + (i === 0 ? "font-semibold text-accent" : "text-mute")}>
                  {period}
                </span>
                <span>
                  <b className="font-bold">{org}</b> · {role}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <footer id="contact" className="mt-24 text-xs leading-[1.8] text-mute">
          <p>
            연락처{" "}
            <a href={`mailto:${EMAIL}`} className="font-semibold text-ink underline underline-offset-4 hover:text-accent">
              {EMAIL}
            </a>
          </p>
          <p className="mt-2">
            이 페이지에는 실제 사내 화면, 데이터, 구성원 정보가 들어 있지 않습니다.
          </p>
          <p className="mt-2">© 2026 고병찬</p>
        </footer>
      </main>
    </div>
  );
}
