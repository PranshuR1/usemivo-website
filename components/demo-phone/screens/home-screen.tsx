"use client";

import { useState } from "react";
import { ArrowRight, Flower2, Leaf, Shield, Sprout } from "lucide-react";
import { heroPhone, homeSpotlight, homeCards } from "@/data/content";
import { cn } from "@/lib/utils";

export type HomeHighlight =
  | "liveTime"
  | "truthChecks"
  | "insight"
  | "estimate"
  | "breakdown"
  | "forgotten"
  | "milo"
  | "receipt"
  | "forecast";

const cardHighlights: HomeHighlight[] = ["estimate", "breakdown", "forgotten", "milo", "receipt", "forecast"];

const ring = "ring-2 ring-accent shadow-[0_0_20px_-4px_rgba(212,135,42,0.5)]";

function SpotlightCard({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn("rounded-2xl bg-gradient-to-br from-accent/25 via-accent/10 to-transparent p-4", ring)}>
      {children}
    </div>
  );
}

const sampleWeek = [
  ["Mon", 45], ["Tue", 18], ["Wed", 0], ["Thu", 36],
  ["Fri", 9], ["Sat", 51], ["Sun", 30],
] as const;

const weekMinutes = sampleWeek.reduce((sum, [, minutes]) => sum + minutes, 0);

function StudyPreview() {
  const [day, setDay] = useState(6);
  const [label, minutes] = sampleWeek[day];

  return (
    <>
      <div className="rounded-2xl bg-espresso p-4 text-cream" aria-live="polite">
        <p className="text-xs font-medium text-accent">{label} · Study receipt</p>
        <div className="my-3 flex items-center justify-between gap-1">
          <div>
            <p className="text-2xl font-semibold tabular-nums">{minutes} min</p>
            <p className="text-[11px] text-cream-muted">Verified study</p>
          </div>
          <ArrowRight size={17} aria-hidden="true" className="text-accent" />
          <div>
            <p className="text-2xl font-semibold tabular-nums text-accent">{Math.floor(minutes / 3)} min</p>
            <p className="text-[11px] text-cream-muted">Scroll time</p>
          </div>
        </div>
        <p className="border-t border-cream/15 pt-2 text-[11px] text-cream-muted">For Instagram inside Mivo</p>
      </div>
      <div className="rounded-2xl border border-kept/20 bg-kept/5 p-3">
        <p className="text-sm font-semibold text-ink">Study Garden</p>
        <div className="my-3 grid grid-cols-7 gap-0.5">
          {sampleWeek.map(([name, time], index) => {
            const Plant = time >= 30 ? Flower2 : time >= 10 ? Sprout : Leaf;
            return (
              <button
                type="button"
                key={name}
                aria-label={`${name}, ${time} minutes`}
                aria-pressed={day === index}
                onClick={() => setDay(index)}
                className="flex flex-col items-center gap-2 rounded-full py-2 text-[10px] text-ink-body hover:bg-kept/10 aria-pressed:bg-kept/20"
              >
                {time ? <Plant size={19} className={time >= 30 ? "text-accent-deep" : "text-kept"} /> : <span className="my-2 h-[3px] w-2 rounded-full bg-ink/30" />}
                {name[0]}
              </button>
            );
          })}
        </div>
        <p className="text-center text-xs text-ink-body">
          {label} · {minutes} min · {minutes >= 30 ? "In bloom" : minutes >= 10 ? "Bud" : minutes ? "Sprout" : "Seed"}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-2xl bg-accent/15 p-3">
          <p className="text-lg font-semibold text-ink">{Math.floor(weekMinutes / 60)}h {weekMinutes % 60}m</p>
          <p className="text-[11px] text-ink-body">Study this week</p>
        </div>
        <div className="rounded-2xl bg-ink/5 p-3">
          <p className="text-lg font-semibold text-ink">{heroPhone.time}</p>
          <p className="text-[11px] text-ink-body">Screen time today</p>
        </div>
      </div>
    </>
  );
}

export function HomeScreen({ highlight }: { highlight?: HomeHighlight }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-ink-muted">{heroPhone.greeting}</p>
          <p className="text-lg font-semibold text-ink">{heroPhone.name}</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-accent-deep">
          <Shield size={16} />
        </div>
      </div>

      {!highlight ? <StudyPreview /> : (
        <>
          {highlight === "estimate" && (
            <SpotlightCard>
              <p className="text-[11px] font-medium uppercase tracking-wider text-accent-deep">
                {homeSpotlight.estimate.label}
              </p>
              <div className="mt-2 flex items-center gap-3">
                <div>
                  <p className="text-[10px] text-ink-muted">Your guess</p>
                  <p className="text-xl font-semibold text-ink-muted line-through decoration-ink-muted/50">
                    {homeSpotlight.estimate.guess}
                  </p>
                </div>
                <span className="text-ink-muted">→</span>
                <div>
                  <p className="text-[10px] text-ink-muted">Reality</p>
                  <p className="text-2xl font-semibold text-ink">{homeSpotlight.estimate.actual}</p>
                </div>
              </div>
              <p className="mt-2 text-xs text-ink-body">{homeSpotlight.estimate.note}</p>
            </SpotlightCard>
          )}

          {highlight === "breakdown" && (
            <SpotlightCard>
              <p className="text-[11px] font-medium uppercase tracking-wider text-accent-deep">
                {homeSpotlight.breakdown.label}
              </p>
              <div className="mt-2.5 flex flex-col gap-2">
                {homeSpotlight.breakdown.apps.map((app) => (
                  <div key={app.name} className="flex items-center justify-between text-sm">
                    <span className="text-ink-body">{app.name}</span>
                    <span className="font-medium text-ink">{app.time}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          )}

          {highlight === "forgotten" && (
            <SpotlightCard>
              <p className="text-[11px] font-medium uppercase tracking-wider text-accent-deep">
                {homeSpotlight.forgotten.label}
              </p>
              <p className="mt-1 text-4xl font-semibold text-ink">{homeSpotlight.forgotten.value}</p>
              <p className="mt-1 text-xs text-ink-body">{homeSpotlight.forgotten.note}</p>
            </SpotlightCard>
          )}

          {highlight === "milo" && (
            <SpotlightCard>
              <p className="text-[11px] font-medium uppercase tracking-wider text-accent-deep">
                {homeCards.milo.label}
              </p>
              <div className="mt-2.5 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/20 text-lg font-semibold text-accent-deep">
                  {homeCards.milo.name[0]}
                </div>
                <div>
                  <p className="text-xs text-ink-muted">{homeCards.milo.name} says</p>
                  <p className="text-[15px] font-medium leading-snug text-ink">“{homeCards.milo.line}”</p>
                </div>
              </div>
              <p className="mt-2.5 text-xs text-ink-body">{homeCards.milo.note}</p>
            </SpotlightCard>
          )}

          {highlight === "receipt" && (
            <SpotlightCard>
              <p className="text-[11px] font-medium uppercase tracking-wider text-accent-deep">
                {homeCards.receipt.label}
              </p>
              <p className="mt-1.5 text-[10px] uppercase tracking-wider text-ink-muted">Total tracked</p>
              <p className="text-3xl font-semibold text-ink">{homeCards.receipt.tracked}</p>
              <p className="mt-2 text-xs text-ink-body">{homeCards.receipt.note}</p>
            </SpotlightCard>
          )}

          {highlight === "forecast" && (
            <SpotlightCard>
              <p className="text-[11px] font-medium uppercase tracking-wider text-accent-deep">
                {homeCards.forecast.label}
              </p>
              <p className="mt-1.5 text-2xl font-semibold text-ink">{homeCards.forecast.goal}</p>
              <p className="mt-2 text-xs text-ink-body">{homeCards.forecast.note}</p>
            </SpotlightCard>
          )}

          {!(highlight && cardHighlights.includes(highlight)) && (
            <div
              className={cn(
                "rounded-2xl bg-gradient-to-br from-accent/25 via-accent/10 to-transparent p-4 transition-shadow",
                highlight === "liveTime" && ring
              )}
            >
              <p className="text-[11px] font-medium uppercase tracking-wider text-accent-deep">
                {heroPhone.liveLabel}
              </p>
              <p className="mt-1 text-4xl font-semibold text-ink">{heroPhone.time}</p>
              <p className="text-xs text-ink-muted">{heroPhone.timeSub}</p>
              <div className="mt-3 flex items-center gap-2 text-xs">
                <span className="rounded-full bg-bg/40 px-2 py-1 text-ink-body">{heroPhone.unlocks}</span>
                <span className="rounded-full bg-kept/20 px-2 py-1 text-kept">{heroPhone.unlocksTrend}</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            {heroPhone.stats.map((stat) => (
              <div
                key={stat.label}
                className={cn(
                  "rounded-2xl bg-ink/5 p-3 transition-shadow",
                  highlight === "truthChecks" && stat.label === "Truth checks" && ring
                )}
              >
                <p className="text-xl font-semibold text-ink">{stat.value}</p>
                <p className="text-[11px] text-ink-muted">{stat.label}</p>
                {stat.trend && (
                  <p className="mt-1 text-[11px] text-kept">
                    {stat.trend} <span className="text-ink-muted">{stat.trendSub}</span>
                  </p>
                )}
              </div>
            ))}
          </div>

          <div
            className={cn(
              "rounded-2xl border border-ink/10 p-3.5 transition-shadow",
              highlight === "insight" && ring
            )}
          >
            <p className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
              {heroPhone.insightLabel}
            </p>
            <p className="mt-1.5 text-[13px] leading-snug text-ink-body">{heroPhone.insight}</p>
          </div>
        </>
      )}
    </div>
  );
}
