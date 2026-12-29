"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Lock, Play, RotateCcw, ShieldCheck } from "lucide-react";

type ProjectVisualId = "oct-ai" | "secure-2fa" | "pathfinder";

const OCT_CLASSES = [
  {
    id: "CNV",
    fullName: "Choroidal Neovascularization",
    regionFocus: "Subretinal vascular membrane region",
    cx: 158,
    cy: 74,
    rx: 42,
    ry: 16,
  },
  {
    id: "DME",
    fullName: "Diabetic Macular Edema",
    regionFocus: "Intraretinal fluid thickening zone",
    cx: 120,
    cy: 64,
    rx: 38,
    ry: 18,
  },
  {
    id: "Drusen",
    fullName: "Drusen Deposits",
    regionFocus: "RPE elevation & sub-RPE deposits",
    cx: 192,
    cy: 80,
    rx: 34,
    ry: 13,
  },
  {
    id: "Normal",
    fullName: "Normal Retinal Architecture",
    regionFocus: "Intact foveal contour & uniform layers",
    cx: 150,
    cy: 68,
    rx: 56,
    ry: 12,
  },
] as const;

function OctAiVisual() {
  const [selectedClass, setSelectedClass] = useState<(typeof OCT_CLASSES)[number]["id"]>("CNV");
  const active = OCT_CLASSES.find((c) => c.id === selectedClass) ?? OCT_CLASSES[0];

  return (
    <div className="rounded-xl border border-[rgba(243,242,236,0.09)] bg-[#0D0E0D] p-4 sm:p-5 flex flex-col justify-between h-full">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(243,242,236,0.07)]">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A8A8A0]">
          ResNet-50 + Grad-CAM Schematic
        </span>
        <span className="font-mono text-[11px] text-[#B8F228]">
          &lt;200ms CPU Inference
        </span>
      </div>

      {/* Retinal OCT Layer Schematic + Grad-CAM Attention Zone */}
      <div className="my-4 rounded-lg border border-[rgba(243,242,236,0.07)] bg-[#090A09] p-3">
        <svg
          viewBox="0 0 300 132"
          className="w-full h-36 sm:h-40"
          role="img"
          aria-label={`OCT scan Grad-CAM class schematic for ${active.fullName}`}
        >
          <defs>
            <radialGradient id="gradcam-heat" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#B8F228" stopOpacity="0.52" />
              <stop offset="55%" stopColor="#B8F228" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#B8F228" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle scan frame */}
          <rect
            x="8"
            y="8"
            width="284"
            height="116"
            rx="6"
            fill="#0B0C0B"
            stroke="rgba(243,242,236,0.08)"
          />

          {/* Simulated OCT retinal layer contours */}
          <path
            d="M 16 46 Q 90 42, 150 56 T 284 46"
            fill="none"
            stroke="rgba(243,242,236,0.22)"
            strokeWidth="1.5"
          />
          <path
            d={
              selectedClass === "DME"
                ? "M 16 64 Q 88 52, 125 60 Q 155 72, 195 62 T 284 64"
                : selectedClass === "CNV"
                ? "M 16 66 Q 92 64, 155 78 Q 190 66, 230 68 T 284 66"
                : "M 16 64 Q 90 60, 150 68 T 284 64"
            }
            fill="none"
            stroke="rgba(243,242,236,0.45)"
            strokeWidth="1.8"
          />
          <path
            d={
              selectedClass === "Drusen"
                ? "M 16 84 Q 95 82, 160 83 Q 192 72, 224 84 T 284 84"
                : "M 16 84 Q 90 80, 150 86 T 284 84"
            }
            fill="none"
            stroke="rgba(243,242,236,0.28)"
            strokeWidth="1.5"
          />

          {/* Grad-CAM Attention Region */}
          <ellipse
            cx={active.cx}
            cy={active.cy}
            rx={active.rx}
            ry={active.ry}
            fill="url(#gradcam-heat)"
          />
          <ellipse
            cx={active.cx}
            cy={active.cy}
            rx={active.rx * 0.65}
            ry={active.ry * 0.65}
            fill="none"
            stroke="#B8F228"
            strokeOpacity="0.65"
            strokeDasharray="3 3"
            strokeWidth="1"
          />

          <text
            x="18"
            y="24"
            fill="#70716B"
            fontSize="8.5"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            CLASS: {active.id.toUpperCase()}
          </text>
          <text
            x="18"
            y="112"
            fill="#A8A8A0"
            fontSize="8"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            {active.regionFocus}
          </text>
        </svg>
      </div>

      {/* 4 Diagnostic Classes Selector */}
      <div className="space-y-3">
        <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="Select OCT scan class">
          {OCT_CLASSES.map((cls) => {
            const isSelected = cls.id === selectedClass;
            return (
              <button
                key={cls.id}
                type="button"
                onClick={() => setSelectedClass(cls.id)}
                className={`rounded-md py-1.5 px-2 text-xs font-mono transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#B8F228] text-[#0B0C0B] font-semibold"
                    : "bg-[#151715] text-[#A8A8A0] border border-[rgba(243,242,236,0.08)] hover:text-[#F3F2EC]"
                }`}
              >
                {cls.id}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#70716B]">
          <span>{active.fullName}</span>
          <span>FastAPI · React · MongoDB · PDF</span>
        </div>
      </div>
    </div>
  );
}

const AUTH_STEPS = [
  {
    step: "01",
    title: "Registration & Login",
    detail: "Flask endpoint validates user registration & session credentials.",
    badge: "Werkzeug",
  },
  {
    step: "02",
    title: "SHA-256 Hashing",
    detail: "Passwords hashed with SHA-256 and persisted in SQLite.",
    badge: "SQLite",
  },
  {
    step: "03",
    title: "QR Enrollment",
    detail: "Automated QR code generation links user account to authenticator app.",
    badge: "PyOTP",
  },
  {
    step: "04",
    title: "TOTP Verification",
    detail: "Time-based 6-digit OTP validated against shared secret window.",
    badge: "2FA Active",
  },
] as const;

function SecureAuthVisual() {
  const [activeStep, setActiveStep] = useState(0);
  const current = AUTH_STEPS[activeStep];

  return (
    <div className="rounded-xl border border-[rgba(243,242,236,0.09)] bg-[#0D0E0D] p-4 sm:p-5 flex flex-col justify-between h-full">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(243,242,236,0.07)]">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A8A8A0]">
          2FA Verification Workflow
        </span>
        <span className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 font-mono text-[11px] text-[#B8F228]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          TOTP + SHA-256
        </span>
      </div>

      {/* Stepper Cards */}
      <div className="my-4 space-y-2">
        {AUTH_STEPS.map((item, idx) => {
          const isCurrent = idx === activeStep;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`w-full text-left rounded-lg px-3 py-2.5 border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                isCurrent
                  ? "bg-[#151814] border-[#B8F228]/50 text-[#F3F2EC]"
                  : "bg-[#101210] border-[rgba(243,242,236,0.07)] text-[#A8A8A0] hover:border-[rgba(243,242,236,0.16)]"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`font-mono text-[11px] ${
                    isCurrent ? "text-[#B8F228] font-semibold" : "text-[#70716B]"
                  }`}
                >
                  {item.step}
                </span>
                <span className="text-xs sm:text-[13px] font-medium truncate">
                  {item.title}
                </span>
              </div>
              <span
                className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] ${
                  isCurrent
                    ? "bg-[#B8F228]/15 text-[#B8F228]"
                    : "bg-[#171917] text-[#70716B]"
                }`}
              >
                {item.badge}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-[rgba(243,242,236,0.07)] bg-[#090A09] px-3 py-2.5 flex items-start gap-2.5">
        <Lock className="h-3.5 w-3.5 text-[#B8F228] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-[#A8A8A0] leading-relaxed">{current.detail}</p>
      </div>
    </div>
  );
}

type AlgoType = "BFS" | "DFS" | "Dijkstra";

const ROWS = 6;
const COLS = 10;
const START_KEY = "1,1";
const END_KEY = "4,8";
const INITIAL_WALLS = new Set(["0,4", "1,4", "2,4", "3,4", "4,4", "2,6", "3,6", "4,6", "5,6"]);

function keyOf(r: number, c: number) {
  return `${r},${c}`;
}

function computeTraversal(algo: AlgoType, walls: Set<string>) {
  const dirs = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1],
  ];
  const visitedOrder: string[] = [];
  const parent = new Map<string, string | null>();
  const visited = new Set<string>();
  let found = false;

  if (algo === "BFS" || algo === "Dijkstra") {
    const queue: string[] = [START_KEY];
    visited.add(START_KEY);
    parent.set(START_KEY, null);

    while (queue.length > 0) {
      const curr = queue.shift()!;
      visitedOrder.push(curr);
      if (curr === END_KEY) {
        found = true;
        break;
      }
      const [r, c] = curr.split(",").map(Number);
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        const nk = keyOf(nr, nc);
        if (
          nr >= 0 &&
          nr < ROWS &&
          nc >= 0 &&
          nc < COLS &&
          !walls.has(nk) &&
          !visited.has(nk)
        ) {
          visited.add(nk);
          parent.set(nk, curr);
          queue.push(nk);
        }
      }
    }
  } else {
    const stack: string[] = [START_KEY];
    parent.set(START_KEY, null);

    while (stack.length > 0) {
      const curr = stack.pop()!;
      if (visited.has(curr)) continue;
      visited.add(curr);
      visitedOrder.push(curr);
      if (curr === END_KEY) {
        found = true;
        break;
      }
      const [r, c] = curr.split(",").map(Number);
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        const nk = keyOf(nr, nc);
        if (
          nr >= 0 &&
          nr < ROWS &&
          nc >= 0 &&
          nc < COLS &&
          !walls.has(nk) &&
          !visited.has(nk)
        ) {
          if (!parent.has(nk)) parent.set(nk, curr);
          stack.push(nk);
        }
      }
    }
  }

  const path: string[] = [];
  if (found) {
    let cur: string | null = END_KEY;
    while (cur) {
      path.unshift(cur);
      cur = parent.get(cur) ?? null;
    }
  }
  return { visitedOrder, path };
}

function PathfindingVisual() {
  const [algo, setAlgo] = useState<AlgoType>("BFS");
  const [walls, setWalls] = useState<Set<string>>(() => new Set(INITIAL_WALLS));
  const [visitedCells, setVisitedCells] = useState<Set<string>>(() => new Set());
  const [pathCells, setPathCells] = useState<Set<string>>(() => new Set());
  const [running, setRunning] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const resetGrid = (resetWalls = false) => {
    clearTimers();
    setRunning(false);
    setVisitedCells(new Set());
    setPathCells(new Set());
    if (resetWalls) setWalls(new Set(INITIAL_WALLS));
  };

  const runAlgorithm = (targetAlgo: AlgoType = algo) => {
    clearTimers();
    setVisitedCells(new Set());
    setPathCells(new Set());
    setRunning(true);

    const { visitedOrder, path } = computeTraversal(targetAlgo, walls);

    visitedOrder.forEach((cellKey, i) => {
      const t = window.setTimeout(() => {
        setVisitedCells((prev) => {
          const next = new Set(prev);
          next.add(cellKey);
          return next;
        });

        if (i === visitedOrder.length - 1) {
          path.forEach((pathKey, j) => {
            const pt = window.setTimeout(() => {
              setPathCells((prev) => {
                const next = new Set(prev);
                next.add(pathKey);
                return next;
              });
              if (j === path.length - 1) {
                setRunning(false);
              }
            }, j * 38);
            timersRef.current.push(pt);
          });
          if (path.length === 0) {
            setRunning(false);
          }
        }
      }, i * 24);
      timersRef.current.push(t);
    });
  };

  const toggleWall = (cellKey: string) => {
    if (running || cellKey === START_KEY || cellKey === END_KEY) return;
    setVisitedCells(new Set());
    setPathCells(new Set());
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(cellKey)) next.delete(cellKey);
      else next.add(cellKey);
      return next;
    });
  };

  const gridCells = useMemo(() => {
    const items: { r: number; c: number; key: string }[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        items.push({ r, c, key: keyOf(r, c) });
      }
    }
    return items;
  }, []);

  return (
    <div className="rounded-xl border border-[rgba(243,242,236,0.09)] bg-[#0D0E0D] p-4 sm:p-5 flex flex-col justify-between h-full">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(243,242,236,0.07)]">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A8A8A0]">
          Interactive Grid Preview
        </span>
        <div className="flex items-center gap-1">
          {(["BFS", "DFS", "Dijkstra"] as const).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => {
                setAlgo(a);
                runAlgorithm(a);
              }}
              className={`rounded px-2 py-1 text-[11px] font-mono transition-colors cursor-pointer ${
                algo === a
                  ? "bg-[#B8F228] text-[#0B0C0B] font-semibold"
                  : "bg-[#151715] text-[#A8A8A0] hover:text-[#F3F2EC]"
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive 10x6 Grid */}
      <div
        className="my-4 grid grid-cols-10 gap-1.5"
        role="grid"
        aria-label="Interactive pathfinding algorithm demonstration grid"
      >
        {gridCells.map(({ key }) => {
          const isStart = key === START_KEY;
          const isEnd = key === END_KEY;
          const isWall = walls.has(key);
          const isPath = pathCells.has(key);
          const isVisited = visitedCells.has(key);

          let cellClass =
            "bg-[#141614] border-[rgba(243,242,236,0.07)] hover:border-[rgba(243,242,236,0.22)]";
          if (isStart) {
            cellClass = "bg-[#F3F2EC] border-[#F3F2EC] text-[#0B0C0B]";
          } else if (isEnd) {
            cellClass = "bg-[#B8F228] border-[#B8F228] text-[#0B0C0B]";
          } else if (isWall) {
            cellClass = "bg-[#2C2F2B] border-[#3F433E]";
          } else if (isPath) {
            cellClass = "bg-[#B8F228]/80 border-[#B8F228]";
          } else if (isVisited) {
            cellClass = "bg-[#2A371E] border-[#4A612E]";
          }

          return (
            <button
              key={key}
              type="button"
              onClick={() => toggleWall(key)}
              aria-label={
                isStart
                  ? "Start node"
                  : isEnd
                  ? "Target node"
                  : isWall
                  ? "Obstacle cell, click to clear"
                  : "Empty cell, click to toggle obstacle"
              }
              className={`aspect-square rounded-[4px] border text-[9px] font-mono font-bold flex items-center justify-center transition-colors cursor-pointer ${cellClass}`}
            >
              {isStart ? "S" : isEnd ? "T" : ""}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-mono text-[#70716B]">
          Click cells to toggle obstacles
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => resetGrid(true)}
            aria-label="Reset pathfinding grid"
            className="inline-flex items-center gap-1 rounded-md border border-[rgba(243,242,236,0.12)] bg-[#141614] px-2.5 py-1.5 text-[11px] font-mono text-[#A8A8A0] hover:text-[#F3F2EC] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={() => runAlgorithm(algo)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#B8F228] hover:bg-[#CDF75A] px-3 py-1.5 text-[11px] font-mono font-semibold text-[#0B0C0B] transition-colors cursor-pointer"
          >
            <Play className="h-3 w-3 fill-current" aria-hidden="true" />
            <span>{running ? "Running..." : `Run ${algo}`}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProjectVisual({ id }: { id: ProjectVisualId }) {
  if (id === "oct-ai") return <OctAiVisual />;
  if (id === "secure-2fa") return <SecureAuthVisual />;
  return <PathfindingVisual />;
}
