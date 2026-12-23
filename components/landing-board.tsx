"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { DropResult } from "@hello-pangea/dnd";
import { CircleUser, Inbox, Layers, LayoutGrid } from "lucide-react";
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
    <div className="mt-10 flex h-[430px] overflow-hidden rounded-xl border bg-background text-left text-[13px] leading-normal shadow-[0_30px_60px_-20px_#1a103a66] sm:h-[500px] lg:mt-16">
      <div
        aria-hidden
        className="flex w-[190px] shrink-0 flex-col gap-0.5 border-r bg-sidebar px-2.5 py-3 text-soft-foreground max-lg:hidden"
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
      <div className="flex min-w-0 flex-1 flex-col [&>div]:auto-cols-[minmax(196px,1fr)]">
        <div className="flex h-[52px] shrink-0 items-center gap-2 border-b px-4 font-semibold">
          All issues
          <span className="text-xs font-normal text-muted-foreground tabular-nums">
            {issues.length}
          </span>
        </div>
        <IssueViews
          view="board"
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
