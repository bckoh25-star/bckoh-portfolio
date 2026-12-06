"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * 사례별 자동 재생 장면. 영상처럼 핵심 흐름이 저절로 넘어간다.
 * 실제 화면이 아니라 개념만 보여 주며, 데이터는 모두 가상.
 */

const STEP_MS = 2600;

function Player({ captions, children }: { captions: string[]; children: (step: number) => ReactNode }) {
  const n = captions.length;
  const [step, setStep] = useState(0);
  // 동작 줄이기 설정이면 자동 재생하지 않는다
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setStep((s) => (s + 1) % n), STEP_MS);
    return () => clearInterval(id);
  }, [playing, n]);

  return (
    <div className="overflow-hidden rounded-one border border-line bg-white">
      <div className="flex items-start justify-between gap-3 border-b border-line bg-panel px-4 py-3 sm:px-5">
        <p className="text-[15px] font-bold leading-[1.5]" aria-live="polite">
          <span className="mr-2 font-serif text-[20px] leading-none text-accent">{step + 1}</span>
          {captions[step]}
        </p>
        <span className="shrink-0 rounded-full border border-line bg-white px-2 py-0.5 text-[11px] text-mute">예시 데이터</span>
      </div>

      <div className="min-h-[190px] px-4 py-5 sm:px-5">{children(step)}</div>

      <div className="flex items-center gap-3 border-t border-line px-4 py-3 sm:px-5">
        <button
          onClick={() => setPlaying(!playing)}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-xs text-cream hover:bg-accent"
          aria-label={playing ? "일시정지" : "재생"}
        >
          {playing ? "❚❚" : "▶"}
        </button>
        <div className="flex flex-1 gap-1">
          {captions.map((c, i) => (
            <button
              key={c}
              onClick={() => {
                setStep(i);
                setPlaying(false);
              }}
              aria-label={`${i + 1}번째 장면`}
              className="h-6 flex-1"
            >
              <span className="block h-1 overflow-hidden rounded-full bg-line">
                <span
                  key={i === step && playing ? `run-${step}` : "still"}
                  className={"block h-full rounded-full bg-accent " + (i < step ? "w-full" : i === step ? (playing ? "th-bar" : "w-full") : "w-0")}
                  style={i === step && playing ? { animationDuration: `${STEP_MS}ms` } : undefined}
                />
              </span>
            </button>
          ))}
        </div>
        <span className="shrink-0 text-xs tabular-nums text-mute">
          {step + 1} / {n}
        </span>
      </div>
    </div>
  );
}

const tag = "rounded-full px-2 py-0.5 text-xs font-semibold";

/* 01 — 매달 물어보면 안 쓰는 것이 걸러진다 */
const tools: [string, number][] = [
  ["디자인 툴", 1],
  ["화상회의", 0],
  ["문서 편집", 0],
  ["설문 도구", 3],
  ["번역 도구", 2],
  ["일정 관리", 0],
];

function CostDemo() {
  return (
    <Player
      captions={[
        "툴마다 담당자를 정해 둠",
        "첫 달: 담당자에게 지금도 쓰는지 확인",
        "다음 달: 다시 확인",
        "그다음 달: 또 확인",
        "안 쓰는 툴이 매달 걸러짐",
      ]}
    >
      {(step) => {
        const month = Math.min(step, 3);
        const left = tools.filter(([, drop]) => drop === 0 || drop > month - (step === 4 ? -1 : 0)).length;
        return (
          <>
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {tools.map(([name, drop]) => {
                const gone = drop !== 0 && (drop < month || step === 4);
                const now = drop !== 0 && drop === month && step !== 4;
                return (
                  <li key={name} className={"flex items-center justify-between rounded-[8px] border border-line px-3 py-2 text-sm transition-opacity " + (gone ? "opacity-40" : "")}>
                    <span className={"font-semibold " + (gone ? "line-through" : "")}>{name}</span>
                    {step === 0 ? (
                      <span className={tag + " bg-panel text-mute"}>담당자 지정</span>
                    ) : (
                      <span className={tag + (now ? " bg-ink text-white" : gone ? " bg-panel text-mute" : " bg-accent-bg text-accent")}>
                        {now ? "미사용 → 해지" : gone ? "해지됨" : "사용 중"}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-sm text-mute">
              비용을 내는 툴 <b className="font-bold text-ink">{step === 4 ? 3 : left}개</b> / 6개
            </p>
          </>
        );
      }}
    </Player>
  );
}

/* 02 — 찍으면 기록, 안 찍으면 알림, 리더는 팀 확인 */
function AttendDemo() {
  const team: [string, boolean][] = [
    ["팀원 A", true],
    ["팀원 B", true],
    ["팀원 C", false],
  ];
  return (
    <Player captions={["사내포탈에서 바로 출근", "누르면 근무 위치와 함께 기록", "안 찍은 사람에게는", "알림 발송", "리더는 팀원 근태를 한눈에 확인"]}>
      {(step) => (
        <div className="mx-auto max-w-[360px]">
          {step < 2 && (
            <div className="text-center">
              <span className={"inline-block rounded-full px-8 py-3 text-sm font-semibold transition-colors " + (step === 0 ? "bg-ink text-cream" : "bg-accent-bg text-accent")}>
                {step === 0 ? "출근" : "✓ 출근 기록 완료"}
              </span>
              <p className={"mt-3 text-sm text-mute transition-opacity " + (step === 1 ? "" : "opacity-0")}>근무 위치 · 사무실</p>
            </div>
          )}
          {(step === 2 || step === 3) && (
            <div>
              <p className="rounded-[8px] border border-line px-4 py-3 text-sm text-mute">출근 기록 없음</p>
              <div className={"mt-2 rounded-[8px] bg-ink px-4 py-3 text-sm text-white transition-opacity " + (step === 3 ? "" : "opacity-0")}>
                <p className="font-semibold">알림 · 아직 출근을 찍지 않았어요</p>
              </div>
            </div>
          )}
          {step === 4 && (
            <ul className="space-y-1.5">
              {team.map(([name, ok]) => (
                <li key={name} className="flex items-center justify-between rounded-[8px] border border-line px-3 py-2 text-sm">
                  <span className="font-semibold">{name}</span>
                  <span className={tag + (ok ? " bg-accent-bg text-accent" : " bg-ink text-white")}>{ok ? "출근" : "미체크"}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </Player>
  );
}

/* 03 — 기준을 넘으면 요청 전에 알림이 온다 */
const LIMIT = 26;
const zones: [string, number, number][] = [
  ["회의실 A", 23.2, 3.6],
  ["회의실 B", 22.8, 1.4],
  ["업무공간 1", 23.0, 1.0],
  ["업무공간 2", 23.6, 1.8],
  ["폰부스", 23.8, 3.1],
  ["라운지", 22.5, 0.8],
];
const tempAt = (base: number, rise: number, hour: number) => base + rise * Math.exp(-((hour - 14) ** 2) / 8);

function TempDemo() {
  const hours = [9, 12, 14, 14, 16];
  return (
    <Player captions={["구역별 실시간 온도를 수집", "오후가 되면 좁은 공간부터 온도 상승", "기준을 넘으면 알림", "요청이 오기 전에 먼저 조치", "다시 적정 온도로"]}>
      {(step) => {
        const hour = hours[step];
        const fixed = step === 4;
        return (
          <>
            <div className="flex items-baseline justify-between">
              <span className="font-serif text-[26px] leading-none tabular-nums">{hour}:00</span>
              <span className="text-xs text-mute">기준 {LIMIT}°</span>
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {zones.map(([name, base, rise]) => {
                const t = fixed ? base + 0.6 : tempAt(base, rise, hour);
                const hot = t >= LIMIT;
                return (
                  <li key={name} className={"rounded-[8px] border px-3 py-2 transition-colors " + (hot ? "border-ink bg-ink text-white" : "border-line")}>
                    <p className="text-xs font-semibold opacity-70">{name}</p>
                    <p className="mt-1 font-serif text-[22px] leading-none tabular-nums">{t.toFixed(1)}°</p>
                  </li>
                );
              })}
            </ul>
            <p className={"mt-3 text-sm font-semibold transition-opacity " + (step === 2 || step === 3 ? "" : "opacity-0")}>
              알림 · 회의실 A, 폰부스 기준 초과{step === 3 && " → 관리실에 조절 요청"}
            </p>
          </>
        );
      }}
    </Player>
  );
}

/* 04 — 많은 정보 중 입사 초기에 필요한 것만 추린다 */
const allInfo = [
  "휴가 신청", "출입 등록", "법인카드 사용", "명함 신청", "노트북 수령", "경조사 지원", "회의실 예약", "계정 발급",
  "건강검진", "주차 등록", "메일 서명", "택배 수령", "비품 신청", "보안 서약", "연말정산", "복지 포인트",
  "메신저 설정", "조직도 확인", "식대 정산", "출장 정산", "장비 반납", "급여 계좌 등록", "사내 동호회", "도서 구입",
  "교육 신청", "좌석 안내", "외부 강의 신고", "퇴직 절차",
];
const guide: [string, string[]][] = [
  ["첫날", ["출입 등록", "노트북 수령", "계정 발급", "좌석 안내"]],
  ["첫 주", ["메신저 설정", "메일 서명", "조직도 확인"]],
  ["다른 부서에 신청", ["보안 서약", "급여 계좌 등록"]],
];
const picked = new Set(guide.flatMap(([, items]) => items));

function GuideDemo() {
  return (
    <Player captions={["정보가 너무 많고 흩어져 있음", "입사 초기에 필요한 것만 선별", "가이드북 하나로 정리", "다른 부서에 신청할 것까지 한곳에"]}>
      {(step) =>
        step < 2 ? (
          <ul className="flex flex-wrap gap-1.5">
            {allInfo.map((x) => {
              const on = step === 1 && picked.has(x);
              return (
                <li key={x} className={"rounded-[6px] px-2.5 py-1 text-xs transition-colors " + (on ? "bg-accent font-semibold text-white" : step === 1 ? "bg-panel text-mute opacity-50" : "bg-panel text-mute")}>
                  {x}
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="grid gap-3 sm:grid-cols-3">
            {guide.map(([head, items], i) => (
              <div key={head} className={"rounded-[8px] border p-3 transition-colors " + (step === 3 && i === 2 ? "border-ink bg-ink text-white" : "border-accent bg-accent-bg")}>
                <p className={"text-xs font-semibold " + (step === 3 && i === 2 ? "text-white/70" : "text-accent")}>{head}</p>
                <ul className="mt-2 space-y-1 text-sm font-semibold">
                  {items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )
      }
    </Player>
  );
}

/* 05 — 담당자에게 묻듯이 물으면 기록 기준으로 답한다 */
function AnswerDemo() {
  const bubbleQ = "ml-auto w-fit max-w-[85%] rounded-[10px] rounded-br-[2px] bg-panel px-3 py-2 text-sm font-semibold";
  return (
    <Player captions={["담당자 부재 중, 팀원에게 문의가 들어옴", "팀원이 담당자에게 묻듯이 질문", "업무 기록을 기준으로 답변", "판단이 필요한 문의는", "답하지 않고 담당자에게 넘김"]}>
      {(step) => (
        <div className="mx-auto max-w-[440px] space-y-2">
          {step < 3 ? (
            <>
              <p className="text-xs text-mute">임직원 → 팀원</p>
              <p className="w-fit max-w-[85%] rounded-[10px] rounded-bl-[2px] border border-line px-3 py-2 text-sm">회의실 예약은 어떻게 해요?</p>
              <p className={bubbleQ + " transition-opacity " + (step >= 1 ? "" : "opacity-0")}>이 문의, 어떻게 처리해요?</p>
              <div className={"w-fit max-w-[90%] rounded-[10px] rounded-bl-[2px] bg-accent-bg px-3 py-2 text-sm transition-opacity " + (step >= 2 ? "" : "opacity-0")}>
                <p className="text-xs font-semibold text-accent">업무 기록 기준 답변</p>
                <p className="mt-1 font-semibold">예약 화면에서 날짜와 시간 선택. 2시간이 넘으면 사유 입력.</p>
              </div>
            </>
          ) : (
            <>
              <p className="text-xs text-mute">임직원 → 팀원</p>
              <p className="w-fit max-w-[85%] rounded-[10px] rounded-bl-[2px] border border-line px-3 py-2 text-sm">법인카드 한도를 올려 줄 수 있나요?</p>
              <p className={bubbleQ}>이 문의, 어떻게 처리해요?</p>
              <div className={"w-fit max-w-[90%] rounded-[10px] rounded-bl-[2px] bg-ink px-3 py-2 text-sm text-white transition-opacity " + (step === 4 ? "" : "opacity-0")}>
                <p className="text-xs font-semibold text-white/70">담당자 확인 필요</p>
                <p className="mt-1 font-semibold">판단이 필요한 건. 담당자 복귀 후 답변 예정.</p>
              </div>
            </>
          )}
        </div>
      )}
    </Player>
  );
}

export default function Demo({ no }: { no: string }) {
  if (no === "01") return <CostDemo />;
  if (no === "02") return <AttendDemo />;
  if (no === "03") return <TempDemo />;
  if (no === "04") return <GuideDemo />;
  return <AnswerDemo />;
}
