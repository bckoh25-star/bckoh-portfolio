import type { CSSProperties } from "react";

/** 목록 왼쪽의 움직이는 그림. 실제 화면이 아니라 사례의 흐름만 추상적으로 보여 준다. */
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

/** 01: 담당자 지정 → 확인 → 응답 → 해지가 매달 돈다 */
function Cost() {
  return (
    <div className="w-36">
      <div className="flex items-center gap-1">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="flex flex-1 items-center gap-1">
            <span className={"th-lit h-7 flex-1 rounded-[4px] " + (i === 3 ? "bg-accent" : "bg-[#cfcfca]")} style={d(i)} />
            {i < 3 && <span className="text-[9px] text-mute">→</span>}
          </span>
        ))}
      </div>
      <p className="mt-2 text-center text-[10px] font-semibold text-mute">↻ 매달 반복</p>
    </div>
  );
}

/** 02: 출근을 누르면 한 주 기록이 채워진다 */
function Attendance() {
  return (
    <div className="w-36">
      <span className="th-press mx-auto block w-16 rounded-full bg-accent py-1 text-center text-[10px] font-semibold text-white">출근</span>
      <div className="mt-3 grid grid-cols-5 gap-1">
        {["월", "화", "수", "목", "금"].map((day, i) => (
          <span key={day} className="text-center text-[9px] text-mute">
            {day}
            <span className="th-on mt-1 block h-5 rounded-[3px] bg-ink" style={d(0.5 + i * 0.45)} />
          </span>
        ))}
      </div>
    </div>
  );
}

/** 03: 구역 타일 중 일부가 기준을 넘으면 알림이 뜬다 */
function Temp() {
  const hot = [2, 9];
  return (
    <div className="relative w-36">
      <div className="grid grid-cols-4 gap-1">
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className={"h-5 rounded-[3px] border border-line " + (hot.includes(i) ? "th-hot bg-ink" : i % 5 === 1 ? "bg-accent-bg" : "bg-white")}
            style={hot.includes(i) ? d(i === 2 ? 0 : 0.5) : undefined}
          />
        ))}
      </div>
      <span className="th-on absolute -right-2 -top-3 rounded-full bg-accent px-1.5 py-0.5 text-[9px] font-semibold text-white" style={d(1.2)}>
        알림
      </span>
    </div>
  );
}

/** 04: 찾으면 바로 나온다 */
function Guide() {
  return (
    <div className="w-32">
      <span className="flex h-5 items-center rounded-full border border-ink px-2">
        <span className="th-type block h-1.5 w-12 rounded-full bg-ink" />
      </span>
      <div className="mt-2.5 space-y-2">
        {["w-24", "w-16", "w-20"].map((w, i) => (
          <span key={w} className={"th-on block h-1.5 rounded-full " + w + (i === 0 ? " bg-accent" : " bg-[#cfcfca]")} style={d(1.2 + i * 0.3)} />
        ))}
      </div>
    </div>
  );
}

/** 05: 질문 → 기록 기준 답변, 판단이 필요한 건은 담당자에게 */
function Answer() {
  return (
    <div className="w-36 space-y-1.5">
      <span className="th-on ml-auto block h-4 w-20 rounded-[6px] border border-ink bg-white" style={d(0)} />
      <span className="th-on block h-6 w-24 rounded-[6px] bg-accent-bg" style={d(0.7)} />
      <span className="th-on block w-fit rounded-full bg-ink px-2 py-0.5 text-[9px] font-semibold text-white" style={d(1.4)}>
        담당자 확인 필요
      </span>
    </div>
  );
}

export default function Thumb({ no }: { no: string }) {
  const map: Record<string, React.ReactNode> = { "01": <Cost />, "02": <Attendance />, "03": <Temp />, "04": <Guide />, "05": <Answer /> };
  return <span aria-hidden>{map[no]}</span>;
}
