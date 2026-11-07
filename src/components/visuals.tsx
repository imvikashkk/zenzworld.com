import Image from "next/image";

const frame = "rounded-xl border border-line bg-night shadow-2xl shadow-black/40";

function Bar({ className }: { className: string }) {
  return <div className={`h-2 rounded-full ${className}`} />;
}

export function SoftwareVisual() {
  return (
    <div aria-hidden className="relative pb-8 sm:pr-12">
      <div className={`${frame} overflow-hidden`}>
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="ml-3 truncate rounded-full bg-ink/8 px-3 py-1 text-xs text-muted">
            yourbusiness.com
          </span>
        </div>
        <div className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[7rem_1fr]">
          <div className="space-y-3.5 border-r border-line p-4">
            <Bar className="w-full bg-cyan/70" />
            <Bar className="w-4/5 bg-ink/15" />
            <Bar className="w-full bg-ink/15" />
            <Bar className="w-3/5 bg-ink/15" />
            <Bar className="w-4/5 bg-ink/15" />
          </div>
          <div className="p-4 sm:p-5">
            <div className="brand-gradient h-20 rounded-lg opacity-90 sm:h-28" />
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[0, 1, 2].map((item) => (
                <div key={item} className="space-y-2 rounded-lg border border-line p-3">
                  <Bar className="w-3/4 bg-ink/30" />
                  <Bar className="w-full bg-ink/10" />
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2.5 pb-3">
              <Bar className="w-full bg-ink/10" />
              <Bar className="w-5/6 bg-ink/10" />
              <Bar className="w-2/3 bg-ink/10" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute right-0 bottom-0 w-24 rounded-[1.25rem] border-2 border-ink/25 bg-night p-1.5 shadow-2xl shadow-black/60 sm:w-32">
        <div className="overflow-hidden rounded-[0.9rem] bg-night-raised">
          <div className="mx-auto mt-1.5 h-1 w-7 rounded-full bg-ink/25" />
          <div className="space-y-2 p-2.5">
            <div className="h-12 rounded-md bg-cyan/70 sm:h-16" />
            <Bar className="w-4/5 bg-ink/30" />
            <Bar className="w-full bg-ink/10" />
            <Bar className="w-2/3 bg-ink/10" />
            <div className="h-5 rounded-full bg-ink/80" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdsVisual() {
  return (
    <div aria-hidden className="grid gap-4 sm:grid-cols-[1.25fr_1fr] sm:items-start">
      <div>
        <p className="mb-2 text-xs font-semibold text-muted">In search</p>
        <div className={`${frame} p-4 sm:p-5`}>
          <div className="rounded-full border border-line px-4 py-2 text-sm text-muted">
            what your customer types
          </div>
          <div className="mt-5">
            <p className="text-xs text-muted">
              <span className="font-bold text-ink">Sponsored</span> · yourbusiness.com
            </p>
            <p className="mt-1.5 text-lg leading-snug font-semibold text-violet">
              The answer they were looking for
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Your offer, shown when someone is already searching for it.
            </p>
          </div>
          <div className="mt-5 space-y-2.5 opacity-60">
            <Bar className="w-1/3 bg-ink/20" />
            <Bar className="w-3/4 bg-ink/15" />
            <Bar className="w-full bg-ink/10" />
          </div>
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-semibold text-muted">In the feed</p>
        <div className={`${frame} overflow-hidden`}>
          <div className="flex items-center gap-2.5 p-3">
            <span className="brand-gradient size-8 rounded-full" />
            <p className="text-xs leading-tight font-semibold">
              Your business
              <span className="block font-normal text-muted">Sponsored</span>
            </p>
          </div>
          <div className="relative flex aspect-[5/4] items-center justify-center bg-gradient-to-br from-[#4d2be0] via-[#8a3df0] to-[#f07bff]">
            <span className="flex size-12 items-center justify-center rounded-full bg-night/70 pl-1 text-lg text-ink">
              ▶
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 p-3 text-xs">
            <span className="font-semibold">Your headline</span>
            <span className="shrink-0 rounded-md bg-ink/10 px-2.5 py-1.5 font-semibold">Learn more</span>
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

export function VideoVisual() {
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
          LIVE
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
  { label: "Video", detail: "becomes the ad", position: "top-0 left-1/2 -translate-x-1/2", color: "text-magenta" },
  { label: "Ads", detail: "bring the people", position: "right-0 bottom-[6%]", color: "text-violet" },
  { label: "Site", detail: "shows what worked", position: "bottom-[6%] left-0", color: "text-cyan" },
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
        <path d="M262 92a135 135 0 0 1 56 158" stroke="#a98bff" strokeWidth="2" markerEnd="url(#loop-arrow)" />
        <path d="M268 318a135 135 0 0 1-136 0" stroke="#2fdcff" strokeWidth="2" markerEnd="url(#loop-arrow)" />
        <path d="M82 250a135 135 0 0 1 56-158" stroke="#f07bff" strokeWidth="2" markerEnd="url(#loop-arrow)" />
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
