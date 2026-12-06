import Projects from "@/components/Projects";

const EMAIL = "bckoh25@gmail.com";

const nav = [
  ["#projects", "프로젝트"],
  ["#skills", "도구"],
  ["#career", "경력"],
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
          총무 7년차, 9,000명 규모 대기업부터 100~200명 스타트업까지 오피스, 협력업체, 복리후생, IT 자산 운영
          <br />
          현재 약 200명 규모 회사에서 총무 단독 담당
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
        <section id="projects">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
            <h2 className={h2}>주요 프로젝트</h2>
            <p className="text-xs text-mute">항목을 누르면 상세 보기</p>
          </div>
          <div className="-mt-6">
            <Projects />
          </div>
        </section>

        <section id="skills" className="mt-24">
          <h2 className={h2}>도구</h2>
          <ul className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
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
          <p className="mt-2">이 페이지는 AI를 활용해 직접 만들고 배포</p>
          <p className="mt-2">© 2026 고병찬</p>
        </footer>
      </main>
    </div>
  );
}
