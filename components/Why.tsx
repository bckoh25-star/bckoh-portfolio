import type { Why as WhyData, WhyBox } from "@/data/projects";

function Box({ b }: { b: WhyBox }) {
  const result = b.tag === "결과";
  return (
    <div className={"flex-1 rounded-[8px] border p-3 " + (result ? "border-accent bg-accent-bg" : "border-line bg-white")}>
      <p className={"text-[11px] font-semibold " + (result ? "text-accent" : "text-mute")}>{b.tag}</p>
      <p className="mt-1 text-sm font-bold leading-[1.4]">{b.title}</p>
      {b.sub && <p className="mt-1 text-xs leading-[1.5] text-mute">{b.sub}</p>}
    </div>
  );
}

/** 해결 흐름 그림: 입력 → 처리 → 결과 */
export default function Flow({ why }: { why: WhyData }) {
  return (
    <div className="flex flex-col gap-1 rounded-one border border-line bg-panel p-3 sm:flex-row sm:items-stretch sm:gap-1.5 sm:p-4" role="img" aria-label={why.flowLabel}>
      {why.flow.map((col, i) => (
        <div key={i} className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-stretch sm:gap-1.5">
          {i > 0 && (
            <span className="self-center text-sm text-mute" aria-hidden>
              <span className="sm:hidden">↓</span>
              <span className="hidden sm:inline">→</span>
            </span>
          )}
          <div className="flex flex-1 flex-col gap-1.5">
            {(Array.isArray(col) ? col : [col]).map((b) => (
              <Box key={b.title} b={b} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
