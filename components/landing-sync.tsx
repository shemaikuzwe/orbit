"use client";

import { useEffect, useState, type ReactNode } from "react";
import { statuses } from "@/lib/domain";
import { cn } from "@/lib/utils";
import type { Status } from "@/lib/workspace";
import { StatusIcon } from "./issue-icons";

const titles = [
  "Refine mobile navigation",
  "Build the command menu",
  "Polish empty states",
  "Audit keyboard accessibility",
];
const initialDesktop: Status[] = ["In progress", "Todo", "Todo", "Backlog"];
const initialLaptop: Status[] = ["Done", "In progress", "Todo", "Backlog"];
const rowClass = "flex h-12 w-full items-center gap-2.5 px-4 text-left";

function Device({
  name,
  tone,
  status,
  children,
}: {
  name: string;
  tone: string;
  status: string;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border-strong bg-card text-sm">
      <div className="flex h-12 items-center justify-between gap-2 border-b bg-sidebar px-4 font-semibold">
        {name}
        <span
          role="status"
          className="flex items-center gap-2 text-[13px] font-normal text-muted-foreground"
        >
          <i className={cn("size-1.5 rounded-full", tone)} />
          {status}
        </span>
      </div>
      <ul className="divide-y">{children}</ul>
    </div>
  );
}

function IssueRow({
  title,
  status,
  pending = false,
}: {
  title: string;
  status: Status;
  pending?: boolean;
}) {
  return (
    <>
      <StatusIcon status={status} size={16} />
      <span className="min-w-0 flex-1 truncate">{title}</span>
      <span
        className={cn(
          "text-[13px] whitespace-nowrap text-muted-foreground",
          pending && "text-amber-700 dark:text-[#dfb969]",
        )}
      >
        {status}
      </span>
    </>
  );
}

export function LandingSync() {
  const [laptop, setLaptop] = useState(initialLaptop);
  const [desktop, setDesktop] = useState(initialDesktop);
  const [online, setOnline] = useState(false);
  const pending = laptop.filter((status, i) => status !== desktop[i]).length;

  useEffect(() => {
    if (!online) return;
    const timer = setTimeout(() => setDesktop(laptop), 700);
    return () => clearTimeout(timer);
  }, [online, laptop]);

  function advance(index: number) {
    setLaptop(
      laptop.map((status, i) =>
        i === index
          ? statuses[(statuses.indexOf(status) + 1) % statuses.length]
          : status,
      ),
    );
  }

  const laptopStatus = !online
    ? {
        tone: "bg-amber-500",
        status: pending ? `Offline · ${pending} saved locally` : "Offline",
      }
    : pending
      ? { tone: "bg-sky-500", status: "Syncing…" }
      : { tone: "bg-emerald-500", status: "Synced" };

  return (
    <>
      <div className="grid items-end gap-x-16 gap-y-5 md:grid-cols-2">
        <h2 className="text-4xl leading-[1.08] font-semibold tracking-[-0.04em] text-balance lg:text-5xl">
          Lose the connection, not the work
        </h2>
        <p className="max-w-[50ch] text-pretty text-muted-foreground">
          Your workspace lives in a database on your device. Edit on a train or
          a plane, and Orbit sends the changes when you’re back online.
        </p>
      </div>
      <div className="mt-12 grid items-center sm:grid-cols-[minmax(0,1fr)_150px_minmax(0,1fr)]">
        <Device name="Laptop" {...laptopStatus}>
          {titles.map((title, i) => (
            <li key={title}>
              <button
                type="button"
                className={cn(rowClass, "-outline-offset-2 hover:bg-hover")}
                onClick={() => advance(i)}
              >
                <IssueRow
                  title={title}
                  status={laptop[i]}
                  pending={laptop[i] !== desktop[i]}
                />
              </button>
            </li>
          ))}
        </Device>
        <div className="relative grid place-items-center max-sm:h-28">
          <i
            aria-hidden
            className={cn(
              "absolute border-border-strong max-sm:inset-y-0 max-sm:border-l-2 sm:inset-x-0 sm:border-t-2",
              online ? "border-primary" : "border-dashed",
            )}
          />
          <button
            type="button"
            className="relative h-11 rounded-full border border-border-strong bg-background px-4 text-[15px] font-medium hover:bg-hover"
            onClick={() => setOnline(!online)}
          >
            {online ? "Go offline" : "Reconnect"}
          </button>
        </div>
        <Device name="Desktop" tone="bg-emerald-500" status="Synced">
          {titles.map((title, i) => (
            <li key={title}>
              <div className={rowClass}>
                <IssueRow title={title} status={desktop[i]} />
              </div>
            </li>
          ))}
        </Device>
      </div>
      <p className="mt-5 text-[15px] text-muted-foreground">
        Try it: change an issue on the laptop, then reconnect.
      </p>
    </>
  );
}
