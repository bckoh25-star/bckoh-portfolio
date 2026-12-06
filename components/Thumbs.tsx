import type { CSSProperties } from "react";

/** 목록 왼쪽의 움직이는 그림. 실제 화면이 아니라 사례의 흐름만 추상적으로 보여 준다. */
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

/** 01: 매달 툴마다 지금도 쓰는지 묻고, 안 쓰는 건 해지한다 */
function Cost() {
  const rows = [true, true, false, true];
  return (
    <div className="w-40">
      <p className="text-[9px] font-semibold text-mute">이번 달에도 쓰고 있나요?</p>
      <div className="mt-1.5 space-y-1">
        {rows.map((used, i) => (
          <span key={i} className="flex items-center gap-1.5 rounded-[4px] border border-line bg-white px-1.5 py-1">
            <span className={"h-1.5 rounded-full " + (used ? "bg-ink " : "bg-[#cfcfca] ") + ["w-10", "w-14", "w-8", "w-12"][i]} />
            <span
              className={
                "th-on ml-auto rounded-full px-1.5 text-[8px] font-semibold leading-[1.6] " +
                (used ? "bg-accent-bg text-accent" : "bg-ink text-white")
              }
              style={d(0.3 + i * 0.5)}
            >
              {used ? "사용 중" : "미사용 → 해지"}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** 02: 시각이 되면 알림이 나간다 (특정 화면이 아닌 일반적인 근태 기호) */
function Attendance() {
  return (
    <div className="relative mb-5 h-14 w-14">
      <svg viewBox="0 0 64 64" className="block h-full w-full" fill="none">
        <circle cx="32" cy="32" r="28" fill="#fff" stroke="var(--color-ink)" strokeWidth="3" />
        {[0, 90, 180, 270].map((a) => (
          <line key={a} x1="32" y1="8" x2="32" y2="12" stroke="var(--color-ink)" strokeWidth="2" strokeLinecap="round" transform={`rotate(${a} 32 32)`} />
        ))}
        <line x1="32" y1="32" x2="22" y2="26" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" />
        <line className="th-spin" x1="32" y1="32" x2="32" y2="14" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="32" cy="32" r="2.5" fill="var(--color-ink)" />
      </svg>
      <span className="th-pop absolute -right-3 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent">
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="#fff">
          <path d="M8 1.5a4 4 0 0 0-4 4v2.6L2.8 10.4a.6.6 0 0 0 .5.9h9.4a.6.6 0 0 0 .5-.9L12 8.1V5.5a4 4 0 0 0-4-4Z" />
          <path d="M6.3 12.5a1.8 1.8 0 0 0 3.4 0Z" />
        </svg>
      </span>
      <span className="th-pop absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2 py-0.5 text-[9px] font-semibold text-white">
        알림 발송
      </span>
    </div>
  );
}

/** 03: 온도 그래프가 기준선을 넘으면 알림이 뜬다 */
function Temp() {
  return (
    <div className="relative w-36">
      <svg viewBox="0 0 144 72" className="block w-full" fill="none">
        <line x1="0" y1="71" x2="144" y2="71" stroke="var(--color-line)" />
        <line x1="0" y1="24" x2="144" y2="24" stroke="var(--color-ink)" strokeWidth="1" strokeDasharray="3 3" />
        <path
          className="th-draw"
          d="M2 58 L22 54 L40 56 L58 46 L76 40 L94 28 L108 18 L124 12 L142 10"
          pathLength={100}
          stroke="var(--color-accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="100"
        />
        <circle className="th-pop" cx="99" cy="24" r="4" fill="var(--color-ink)" />
      </svg>
      <span className="absolute left-0 top-[14px] text-[9px] font-semibold text-mute">기준</span>
      <span className="th-pop absolute -top-3 right-0 rounded-full bg-ink px-1.5 py-0.5 text-[9px] font-semibold text-white">알림</span>
    </div>
  );
}

/** 04: 탭을 넘기면 다른 안내가 보인다 */
function Guide() {
  const tabs = ["사이트", "툴 신청", "안내"];
  const panels = [
    <div key="a" className="space-y-1.5">
      {["w-24", "w-16", "w-20"].map((w) => (
        <span key={w} className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className={"h-1.5 rounded-full bg-[#cfcfca] " + w} />
        </span>
      ))}
    </div>,
    <div key="b" className="grid grid-cols-2 gap-1">
      {[0, 1, 2, 3].map((n) => (
        <span key={n} className={"h-3.5 rounded-[3px] " + (n === 0 ? "bg-accent-bg" : "bg-[#e3e3df]")} />
      ))}
    </div>,
    <div key="c" className="space-y-1.5">
      <span className="block h-2 w-14 rounded-full bg-ink" />
      <span className="block h-1.5 w-28 rounded-full bg-[#cfcfca]" />
      <span className="block h-1.5 w-20 rounded-full bg-[#cfcfca]" />
    </div>,
  ];
  return (
    <div className="w-36 overflow-hidden rounded-[6px] border border-line bg-white">
      <div className="flex gap-1 border-b border-line p-1">
        {tabs.map((t, i) => (
          <span
            key={t}
            className={"th-tab flex-1 rounded-[3px] py-0.5 text-center text-[8px] font-semibold " + (i === 0 ? "bg-ink text-white" : "text-mute")}
            style={d(i === 0 ? 0 : i === 1 ? -4 : -2)}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="relative h-11">
        {panels.map((panel, i) => (
          <div key={i} className={"th-phase absolute inset-0 p-2 " + (i === 0 ? "" : "opacity-0")} style={d(i === 0 ? 0 : i === 1 ? -4 : -2)}>
            {panel}
          </div>
        ))}
      </div>
    </div>
  );
}

/** 05: 팀원이 담당자에게 묻듯이 질문하면 기록 기준으로 답이 온다 */
function Answer() {
  return (
    <div className="w-40 space-y-1.5">
      <span className="th-on ml-auto block w-fit rounded-[8px] rounded-br-[2px] bg-ink px-2 py-1 text-[9px] font-semibold leading-[1.4] text-white" style={d(0)}>
        이 문의, 어떻게 처리해요?
      </span>
      <span className="th-on block w-28 space-y-1 rounded-[8px] rounded-bl-[2px] bg-accent-bg p-2" style={d(0.9)}>
        <span className="block text-[8px] font-semibold text-accent">업무 기록 기준</span>
        <span className="block h-1.5 w-full rounded-full bg-accent-soft" />
        <span className="block h-1.5 w-16 rounded-full bg-accent-soft" />
      </span>
    </div>
  );
}

export default function Thumb({ no }: { no: string }) {
  const map: Record<string, React.ReactNode> = { "01": <Cost />, "02": <Attendance />, "03": <Temp />, "04": <Guide />, "05": <Answer /> };
  return <span aria-hidden>{map[no]}</span>;
}
