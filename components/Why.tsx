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

/** 사례 상세 맨 아래: 구조도 1장 + 판단 */
export default function Why({ why }: { why: WhyData }) {
  return (
    <div>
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

      <ol className="mt-6 space-y-5">
        {why.decisions.map((d, i) => (
          <li key={d.picked} className="grid grid-cols-[28px_1fr] gap-x-3">
            <span className="font-serif text-[28px] leading-none text-accent">{i + 1}</span>
            <dl className="grid grid-cols-[52px_1fr] gap-x-3 gap-y-1 text-[15px] leading-[1.7]">
              <dt className="font-semibold">고른 것</dt>
              <dd className="font-semibold">{d.picked}</dd>
              {d.dropped && (
                <>
                  <dt className="text-mute">버린 것</dt>
                  <dd>{d.dropped}</dd>
                </>
              )}
              {d.reason && (
                <>
                  <dt className="text-mute">왜</dt>
                  <dd>{d.reason}</dd>
                </>
              )}
            </dl>
          </li>
        ))}
      </ol>
    </div>
  );
}
