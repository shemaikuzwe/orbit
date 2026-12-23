"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { DropResult } from "@hello-pangea/dnd";
import { CircleUser, Inbox, Layers, LayoutGrid, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { seedData } from "@/db/seed-data";
import { statuses } from "@/lib/domain";
import { cn } from "@/lib/utils";
import IssueViews from "./issue-views";

const members = [
  { id: "AM", name: "Ana M" },
  { id: "JL", name: "Jo L" },
  { id: "SK", name: "Sam K" },
];
const sampleIssues = seedData.issues.map((issue) => ({
  ...issue,
  identifier: issue.id,
}));
const navItems = [
  { label: "Inbox", icon: Inbox },
  { label: "My issues", icon: CircleUser },
  { label: "All issues", icon: Layers },
  { label: "Projects", icon: LayoutGrid },
];

export function LandingBoard({ signUpHref }: { signUpHref: string }) {
  const router = useRouter();
  const [issues, setIssues] = useState(sampleIssues);
  const [view, setView] = useState<"board" | "list">("board");
  const [selectedId, setSelectedId] = useState("");

  function dragEnd({ draggableId, destination }: DropResult) {
    const status = statuses.find((s) => s === destination?.droppableId);
    const moved = issues.find((issue) => issue.id === draggableId);
    if (!destination || !status || !moved) return;
    const others = issues.filter((issue) => issue.id !== draggableId);
    const column = others.filter((issue) => issue.status === status);
    column.splice(destination.index, 0, { ...moved, status });
    setIssues([
      ...others.filter((issue) => issue.status !== status),
      ...column,
    ]);
  }

  return (
    <div className="flex overflow-hidden rounded-xl border bg-background text-sm leading-normal shadow-[0_20px_60px_-10px_#150b3380]">
      <div
        aria-hidden
        className="flex w-[216px] shrink-0 flex-col gap-0.5 border-r bg-sidebar px-2.5 py-3 text-soft-foreground max-lg:hidden"
      >
        <div className="mb-2 flex items-center gap-2 px-1.5 font-semibold text-foreground">
          <span className="grid size-[22px] place-items-center rounded-md bg-primary text-xs text-primary-foreground">
            O
          </span>
          Orbit
        </div>
        {navItems.map(({ label, icon: Icon }) => (
          <div
            key={label}
            className={cn(
              "flex h-7 items-center gap-2 rounded-md px-2",
              label === "All issues" && "bg-accent text-accent-foreground",
            )}
          >
            <Icon size={15} />
            {label}
          </div>
        ))}
        <div className="mt-4 mb-1 px-2 text-[11px] font-medium text-faint-foreground">
          Your projects
        </div>
        {seedData.projects.map((project) => (
          <div key={project.id} className="flex h-7 items-center gap-2 px-2">
            <i
              className="size-2 rounded-[2px]"
              style={{ background: project.color }}
            />
            {project.name}
          </div>
        ))}
        <div className="mt-auto flex items-center gap-2 px-2 text-[11px] text-muted-foreground">
          <i className="size-1.5 rounded-full bg-emerald-500" />
          Synced
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col [&_h2]:text-sm [&_h3]:text-[15px] [&>div]:auto-cols-[minmax(196px,1fr)]">
        <div className="flex h-[52px] shrink-0 items-center gap-2 border-b px-4 font-semibold">
          All issues
          <span className="text-xs font-normal text-muted-foreground tabular-nums">
            {issues.length}
          </span>
          <div className="ml-2 flex rounded-md border p-px text-xs font-normal">
            {(["board", "list"] as const).map((option) => (
              <button
                type="button"
                key={option}
                aria-pressed={view === option}
                className={cn(
                  "rounded-[5px] px-2 py-0.5 text-muted-foreground capitalize",
                  view === option &&
                    "bg-card text-foreground shadow-[0_0_0_1px_var(--input)]",
                )}
                onClick={() => setView(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <Button asChild size="sm" className="ml-auto h-7 text-xs">
            <Link href={signUpHref}>
              <Plus size={13} />
              New issue
            </Link>
          </Button>
        </div>
        <IssueViews
          view={view}
          issues={issues}
          members={members}
          selectedId={selectedId}
          dragEnd={dragEnd}
          createIssue={() => router.push(signUpHref)}
          onSelect={(issue) => setSelectedId(issue.id)}
        />
      </div>
    </div>
  );
}
