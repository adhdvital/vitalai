"use client";

import { useState } from "react";
import type { Energy, FocusSession } from "@/lib/coach";

const ENERGY_OPTIONS: { value: Energy; label: string; hint: string }[] = [
  { value: "low", label: "Low", hint: "foggy / tired" },
  { value: "medium", label: "Medium", hint: "steady" },
  { value: "high", label: "High", hint: "wired / ready" },
];

export default function Home() {
  const [task, setTask] = useState("");
  const [energy, setEnergy] = useState<Energy>("medium");
  const [availableMinutes, setAvailableMinutes] = useState(60);
  const [session, setSession] = useState<FocusSession | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task, energy, availableMinutes }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setSession((await res.json()) as FocusSession);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-full bg-gradient-to-b from-indigo-50 via-white to-white text-zinc-900 dark:from-zinc-950 dark:via-zinc-950 dark:to-black dark:text-zinc-100">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-16 sm:py-24">
        <header className="flex flex-col gap-4">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-indigo-200 bg-white/70 px-3 py-1 text-xs font-medium text-indigo-700 shadow-sm dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300">
            <span className="h-2 w-2 rounded-full bg-indigo-500" />
            vitalai · focus companion
          </span>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Turn the overwhelm into one
            <span className="bg-gradient-to-r from-indigo-600 to-fuchsia-500 bg-clip-text text-transparent">
              {" "}
              calm focus session
            </span>
            .
          </h1>
          <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
            Tell vitalai what you&apos;re avoiding and how much energy you have.
            It designs a timed, ADHD-friendly plan you can actually start.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6 rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-lg backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-8"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="task" className="text-sm font-medium">
              What do you need to focus on?
            </label>
            <textarea
              id="task"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              rows={2}
              placeholder="e.g. Write the first draft of the quarterly report"
              className="resize-none rounded-xl border border-zinc-300 bg-white px-4 py-3 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-950 dark:focus:ring-indigo-900"
            />
          </div>

          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 text-sm font-medium">
              Energy right now
            </legend>
            <div className="grid grid-cols-3 gap-3">
              {ENERGY_OPTIONS.map((opt) => {
                const active = energy === opt.value;
                return (
                  <button
                    type="button"
                    key={opt.value}
                    onClick={() => setEnergy(opt.value)}
                    aria-pressed={active}
                    className={`flex flex-col items-center gap-0.5 rounded-xl border px-3 py-3 text-sm font-medium transition ${
                      active
                        ? "border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm dark:border-indigo-500 dark:bg-indigo-950/50 dark:text-indigo-200"
                        : "border-zinc-300 bg-white text-zinc-700 hover:border-indigo-300 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
                    }`}
                  >
                    {opt.label}
                    <span className="text-xs font-normal text-zinc-500 dark:text-zinc-500">
                      {opt.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="flex flex-col gap-2">
            <label htmlFor="minutes" className="text-sm font-medium">
              Time available:{" "}
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                {availableMinutes} min
              </span>
            </label>
            <input
              id="minutes"
              type="range"
              min={15}
              max={180}
              step={5}
              value={availableMinutes}
              onChange={(e) => setAvailableMinutes(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-base font-semibold text-white shadow-md transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Building your session…" : "Build my focus session"}
          </button>

          {error && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
        </form>

        {session && (
          <section
            aria-label="Your focus session"
            className="flex flex-col gap-6 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6 shadow-lg dark:border-indigo-900 dark:bg-indigo-950/30 sm:p-8"
          >
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-semibold">Your focus session</h2>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-indigo-700 shadow-sm dark:bg-indigo-900/60 dark:text-indigo-200">
                {session.energy} energy
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Stat label="Focus" value={`${session.focusMinutes} min`} />
              <Stat label="Break" value={`${session.breakMinutes} min`} />
              <Stat label="Rounds" value={`${session.rounds}`} />
              <Stat label="Total" value={`${session.totalMinutes} min`} />
            </div>

            <ol className="flex flex-col gap-3">
              {session.steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="text-sm leading-6 text-zinc-700 dark:text-zinc-300">
                    {step}
                  </span>
                </li>
              ))}
            </ol>

            <p className="rounded-xl bg-white/80 px-4 py-3 text-sm italic text-zinc-700 shadow-sm dark:bg-zinc-900/60 dark:text-zinc-300">
              💡 {session.tip}
            </p>
          </section>
        )}
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl bg-white px-4 py-3 shadow-sm dark:bg-zinc-900/60">
      <span className="text-xs uppercase tracking-wide text-zinc-500">
        {label}
      </span>
      <span className="text-lg font-semibold">{value}</span>
    </div>
  );
}
