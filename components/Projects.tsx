"use client";

import { useEffect, useState, type ReactNode } from "react";
import { projects, type Project } from "@/data/projects";
import Why from "./Why";
import Thumb from "./Thumbs";
import Demo from "./Demos";

function Chip({ children }: { children: ReactNode }) {
  return <span className="rounded-[6px] bg-panel px-2.5 py-1 text-xs font-medium">{children}</span>;
}

function Label({ children }: { children: ReactNode }) {
  return <h4 className="border-b border-line pb-2 text-sm font-semibold text-accent">{children}</h4>;
}

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-ink/50 p-0 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
    >
      <div className="mx-auto max-w-[960px] bg-cream sm:rounded-[14px]" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-cream px-6 py-6 sm:rounded-t-[14px] md:px-10">
          <div>
            <p className="text-xs font-semibold text-accent">
              {p.no} · {p.cat}
            </p>
            <h3 className="mt-2 text-[24px] font-bold leading-[1.3] tracking-[-0.02em] md:text-[30px]">{p.title}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="닫기"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-panel text-xl leading-none hover:bg-line"
          >
            ×
          </button>
        </div>

        <div className="space-y-10 px-6 py-8 md:px-10 md:py-10">
          <section>
            <Label>문제</Label>
            <p className="mt-4 whitespace-pre-line text-[17px] leading-[1.8]">{p.background}</p>
            {p.pains && (
              <ul className="mt-3 space-y-2">
                {p.pains.map((a) => (
                  <li key={a} className="relative pl-5 leading-[1.75]">
                    <span className="absolute left-0 top-[11px] h-1.5 w-1.5 rounded-full bg-mute" />
                    {a}
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section>
            <Label>해결</Label>
            <div className="mt-4">
              <Why why={p.why} />
            </div>
            <p className="mt-6 text-sm font-semibold">한눈에 보기</p>
            <div className="mt-2">
              <Demo key={p.no} no={p.no} />
            </div>
            {p.extra && (
              <>
                <p className="mt-6 text-sm font-semibold">그 밖에 한 일</p>
                <ul className="mt-2 space-y-2">
                  {p.extra.map((a) => (
                    <li key={a} className="relative pl-5 leading-[1.75]">
                      <span className="absolute left-0 top-[11px] h-1.5 w-1.5 rounded-full bg-accent" />
                      {a}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.tools.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </section>
          <section>
            <Label>이렇게 만든 이유</Label>
            <ul className="mt-4 space-y-3">
              {p.why.reasons.map((a) => (
                <li key={a} className="relative pl-5 leading-[1.75]">
                  <span className="absolute left-0 top-[11px] h-1.5 w-1.5 rounded-full bg-accent" />
                  {a}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <Label>결과</Label>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.outcomes.map((o) => (
                <li key={o} className="rounded-[6px] bg-accent-bg px-3 py-2 text-sm font-semibold text-accent">
                  {o}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <>
      <ul className="mt-6">
        {projects.map((p) => (
          <li key={p.no} className="border-b border-line">
            <button
              onClick={() => setOpen(p)}
              className="group grid w-full gap-x-8 gap-y-5 py-8 text-left sm:grid-cols-[200px_1fr] sm:items-center"
            >
              <span className="flex aspect-[3/2] w-full items-center justify-center rounded-[8px] bg-panel transition-colors group-hover:bg-accent-bg sm:w-[200px]">
                <Thumb no={p.no} />
              </span>
              <span className="block min-w-0">
                <span className="block text-xs font-semibold text-accent">
                  {p.no} · {p.cat}
                </span>
                <span className="mt-2 block text-[24px] font-bold leading-[1.3] tracking-[-0.02em] sm:text-[28px]">
                  {p.title}
                </span>
                <span className="mt-4 grid grid-cols-[36px_1fr] gap-x-3 gap-y-1.5 text-[15px] leading-[1.6]">
                  <span className="font-semibold text-mute">문제</span>
                  <span>{p.problem}</span>
                  <span className="font-semibold text-accent">해결</span>
                  <span className="font-semibold">{p.solution}</span>
                </span>
                <span className="mt-5 block text-sm font-semibold text-mute group-hover:text-accent">상세 보기 →</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open && <Modal p={open} onClose={() => setOpen(null)} />}
    </>
  );
}
