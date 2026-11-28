import Image from "next/image";

const frame = "rounded-xl border border-line bg-night shadow-2xl shadow-black/40";

function Bar({ className }: { className: string }) {
  return <div className={`h-2 rounded-full ${className}`} />;
}

const posterTones = [
  "from-[#2fdcff] to-[#4d2be0]",
  "from-[#f07bff] to-[#5b2be0]",
  "from-[#a98bff] to-[#1e3a8a]",
  "from-[#4d7dff] to-[#07051a]",
  "from-[#f07bff] to-[#2fdcff]",
];

export function StreamingVisual() {
  return (
    <div aria-hidden className="relative pb-8 sm:pr-12">
      <div className={`${frame} overflow-hidden`}>
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <div className="flex items-center gap-2">
            <Image src="/zenz-mark.png" alt="" width={42} height={28} className="h-4 w-auto" />
            <span className="hidden gap-3 text-xs text-muted sm:flex">
              <span className="font-semibold text-ink">Home</span>
              <span>Films</span>
              <span>Series</span>
              <span>Live</span>
            </span>
          </div>
          <span className="size-5 rounded-full bg-ink/15" />
        </div>
        <div className="p-4 sm:p-5">
          <div className="relative flex h-28 flex-col justify-end overflow-hidden rounded-lg bg-gradient-to-br from-[#4d2be0] via-[#8a3df0] to-[#f07bff] p-4 sm:h-36">
            <p className="text-[0.65rem] font-bold tracking-wide text-ink/80">NEW SERIES</p>
            <p className="display mt-1 text-lg text-ink sm:text-xl">Your Original</p>
            <div className="mt-2 flex gap-2">
              <span className="rounded bg-ink px-2.5 py-1 text-[0.65rem] font-bold text-night">▶ Play</span>
              <span className="rounded bg-night/50 px-2.5 py-1 text-[0.65rem] font-semibold text-ink">+ My list</span>
            </div>
          </div>
          <p className="mt-4 text-xs font-semibold text-muted">Trending now</p>
          <div className="mt-2 grid grid-cols-5 gap-2">
            {posterTones.map((tone) => (
              <div key={tone} className={`aspect-[2/3] rounded-md bg-gradient-to-b ${tone}`} />
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3 pb-1">
            <span className="flex items-center gap-1.5 rounded bg-[#e5234f] px-2 py-1 text-[0.6rem] font-bold tracking-wide text-white">
              <span className="live-dot size-1.5 rounded-full bg-white" />
              LIVE
            </span>
            <Bar className="w-2/5 bg-ink/15" />
          </div>
        </div>
      </div>
      <div className="absolute right-0 bottom-0 w-24 rounded-[1.25rem] border-2 border-ink/25 bg-night p-1.5 shadow-2xl shadow-black/60 sm:w-32">
        <div className="overflow-hidden rounded-[0.9rem] bg-night-raised">
          <div className="mx-auto mt-1.5 h-1 w-7 rounded-full bg-ink/25" />
          <div className="space-y-2 p-2.5">
            <div className="flex h-12 items-center justify-center rounded-md bg-gradient-to-br from-[#2fdcff] to-[#4d2be0] text-xs text-ink sm:h-16">
              ▶
            </div>
            <div className="h-1 rounded-full bg-ink/15">
              <div className="h-1 w-3/5 rounded-full bg-cyan" />
            </div>
            <Bar className="w-4/5 bg-ink/30" />
            <div className="grid grid-cols-3 gap-1">
              <div className="aspect-[2/3] rounded-sm bg-magenta/60" />
              <div className="aspect-[2/3] rounded-sm bg-violet/60" />
              <div className="aspect-[2/3] rounded-sm bg-cyan/60" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const releasePlan = [
  { label: "Trailer drop", status: "Live", tone: "bg-cyan text-night" },
  { label: "Social campaign", status: "Running", tone: "bg-violet text-night" },
  { label: "Search ads", status: "Running", tone: "bg-magenta text-night" },
  { label: "Influencer collab", status: "Planned", tone: "bg-ink/10 text-ink" },
];

export function MarketingVisual() {
  return (
    <div aria-hidden className="grid gap-4 sm:grid-cols-[1fr_1.15fr] sm:items-start">
      <div>
        <p className="mb-2 text-xs font-semibold text-muted">In the feed</p>
        <div className={`${frame} overflow-hidden`}>
          <div className="flex items-center gap-2.5 p-3">
            <span className="brand-gradient size-8 rounded-full" />
            <p className="text-xs leading-tight font-semibold">
              Your release
              <span className="block font-normal text-muted">Sponsored</span>
            </p>
          </div>
          <div className="relative flex aspect-[4/5] flex-col items-center justify-center bg-gradient-to-br from-[#4d2be0] via-[#8a3df0] to-[#f07bff]">
            <span className="flex size-12 items-center justify-center rounded-full bg-night/70 pl-1 text-lg text-ink">
              ▶
            </span>
            <span className="display mt-4 text-sm text-ink">Official Trailer</span>
          </div>
          <div className="flex items-center justify-between gap-2 p-3 text-xs">
            <span className="font-semibold">Now streaming</span>
            <span className="shrink-0 rounded-md bg-ink/10 px-2.5 py-1.5 font-semibold">Watch now</span>
          </div>
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-semibold text-muted">Release plan</p>
        <div className={`${frame} p-4 sm:p-5`}>
          <ul className="space-y-3">
            {releasePlan.map((item) => (
              <li key={item.label} className="flex items-center justify-between gap-3 border-b border-line pb-3 text-sm last:border-b-0 last:pb-0">
                <span className="font-medium">{item.label}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${item.tone}`}>{item.status}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-lg border border-line p-3">
            <p className="text-xs text-muted">Reach this week</p>
            <div className="mt-3 flex h-16 items-end gap-1.5">
              {[30, 45, 38, 60, 72, 66, 90].map((height, index) => (
                <span key={index} className="brand-gradient flex-1 rounded-sm" style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const clips = [
  [
    ["w-[18%]", "bg-magenta/80"],
    ["w-[30%]", "bg-violet/80"],
    ["w-[22%]", "bg-magenta/60"],
    ["w-[27%]", "bg-violet/60"],
  ],
  [
    ["w-[40%]", "bg-cyan/60"],
    ["w-[34%]", "bg-cyan/40"],
    ["w-[23%]", "bg-cyan/60"],
  ],
];

const waveform = [3, 7, 5, 9, 4, 8, 6, 3, 9, 5, 7, 4, 8, 3, 6, 9, 5, 4, 7, 8, 3, 6, 9, 4, 7, 5, 8, 3, 6, 4, 9, 5, 7, 3, 8, 6];

export function ProductionVisual() {
  return (
    <div aria-hidden className={`${frame} overflow-hidden`}>
      <div className="relative flex aspect-video items-center justify-center bg-[radial-gradient(ellipse_at_center,#2a1680,#07051a_75%)]">
        <Image
          src="/zenz-mark.png"
          alt=""
          width={864}
          height={575}
          sizes="(min-width: 1024px) 18vw, 40vw"
          className="w-2/5"
        />
        <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded bg-[#e5234f] px-2 py-1 text-[0.65rem] font-bold tracking-wide text-white">
          <span className="live-dot size-1.5 rounded-full bg-white" />
          REC
        </span>
        <span className="absolute top-3 right-3 rounded bg-night/70 px-2 py-1 text-[0.65rem] font-semibold text-ink">
          EP 01 · SC 12 · TK 3
        </span>
        <span className="absolute right-3 bottom-3 rounded bg-night/70 px-2 py-1 font-mono text-xs text-ink">
          00:00:12:08
        </span>
      </div>
      <div className="relative space-y-1.5 border-t border-line p-3">
        <div className="absolute top-0 bottom-0 left-[46%] z-10 w-px bg-ink">
          <span className="absolute -top-px -left-1 size-2 rotate-45 bg-ink" />
        </div>
        {clips.map((track, index) => (
          <div key={index} className="flex gap-1">
            {track.map(([width, color], clip) => (
              <div key={clip} className={`h-7 rounded-sm sm:h-9 ${width} ${color}`} />
            ))}
          </div>
        ))}
        <div className="flex h-7 items-center justify-between gap-px rounded-sm bg-ink/5 px-1 sm:h-9">
          {waveform.map((height, index) => (
            <span
              key={index}
              className="w-0.5 rounded-full bg-muted/70"
              style={{ height: `${height * 10}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const loopNodes = [
  { label: "Produce", detail: "makes the content", position: "top-0 left-1/2 -translate-x-1/2", color: "text-magenta" },
  { label: "Stream", detail: "puts it on screen", position: "right-0 bottom-[6%]", color: "text-cyan" },
  { label: "Promote", detail: "brings the viewers", position: "bottom-[6%] left-0", color: "text-violet" },
];

export function LoopDiagram() {
  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-md">
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" fill="none">
        <defs>
          <marker id="loop-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0l10 5-10 5z" fill="#f3f1ff" />
          </marker>
        </defs>
        <path d="M262 92a135 135 0 0 1 56 158" stroke="#f07bff" strokeWidth="2" markerEnd="url(#loop-arrow)" />
        <path d="M268 318a135 135 0 0 1-136 0" stroke="#2fdcff" strokeWidth="2" markerEnd="url(#loop-arrow)" />
        <path d="M82 250a135 135 0 0 1 56-158" stroke="#a98bff" strokeWidth="2" markerEnd="url(#loop-arrow)" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Image src="/zenz-mark.png" alt="" width={864} height={575} sizes="160px" className="w-[32%]" />
      </div>
      {loopNodes.map((node) => (
        <div
          key={node.label}
          className={`absolute w-[42%] max-w-40 rounded-xl border border-line bg-night px-2 py-2.5 text-center ${node.position}`}
        >
          <p className={`display text-lg ${node.color}`}>{node.label}</p>
          <p className="mt-1 text-xs text-muted">{node.detail}</p>
        </div>
      ))}
    </div>
  );
}

const codeLines = [
  { indent: 0, parts: [["w-10", "bg-violet/70"], ["w-16", "bg-cyan/70"]] },
  { indent: 1, parts: [["w-14", "bg-magenta/60"], ["w-24", "bg-ink/25"]] },
  { indent: 1, parts: [["w-8", "bg-violet/70"], ["w-20", "bg-azure/70"], ["w-10", "bg-ink/25"]] },
  { indent: 2, parts: [["w-28", "bg-ink/25"], ["w-12", "bg-cyan/60"]] },
  { indent: 2, parts: [["w-16", "bg-magenta/60"], ["w-14", "bg-ink/25"]] },
  { indent: 1, parts: [["w-6", "bg-violet/70"]] },
  { indent: 0, parts: [["w-4", "bg-ink/25"]] },
];

const indents = ["pl-0", "pl-5", "pl-10"];

export function TechVisual() {
  return (
    <div aria-hidden className="relative pb-10 sm:pr-14">
      <div className={`${frame} overflow-hidden`}>
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-[#e5234f]/80" />
          <span className="size-2.5 rounded-full bg-violet/70" />
          <span className="size-2.5 rounded-full bg-cyan/70" />
          <span className="ml-3 rounded bg-ink/10 px-2 py-0.5 font-mono text-[0.65rem] text-muted">player.tsx</span>
        </div>
        <div className="space-y-2.5 p-4 font-mono sm:p-5">
          {codeLines.map((line, index) => (
            <div key={index} className="flex items-center gap-3">
              <span className="w-4 text-right text-[0.65rem] text-muted/60">{index + 1}</span>
              <div className={`flex gap-2 ${indents[line.indent]}`}>
                {line.parts.map(([width, color], part) => (
                  <Bar key={part} className={`${width} ${color}`} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-xs">
          <span className="flex items-center gap-2 text-muted">
            <span className="size-1.5 rounded-full bg-cyan" />
            Build passed
          </span>
          <span className="rounded bg-azure/20 px-2 py-0.5 font-semibold text-azure">Deployed</span>
        </div>
      </div>
      <div className="absolute right-0 bottom-0 w-40 rounded-xl border border-line bg-night-raised p-2 shadow-2xl shadow-black/60 sm:w-52">
        <div className="flex items-center gap-1.5 px-1 pb-2">
          <Image src="/zenz-mark.png" alt="" width={42} height={28} className="h-3 w-auto" />
          <span className="h-1.5 flex-1 rounded-full bg-ink/10" />
        </div>
        <div className="flex aspect-video items-center justify-center rounded-md bg-gradient-to-br from-[#4d7dff] via-[#8a3df0] to-[#f07bff] text-sm text-ink">
          ▶
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1">
          <div className="aspect-video rounded-sm bg-magenta/50" />
          <div className="aspect-video rounded-sm bg-violet/50" />
          <div className="aspect-video rounded-sm bg-cyan/50" />
        </div>
      </div>
    </div>
  );
}
