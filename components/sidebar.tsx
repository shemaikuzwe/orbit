"use client";
import { useEffect, useState, type ReactNode } from "react";
import {
  Inbox,
  CircleUser,
  Layers,
  LayoutGrid,
  Plus,
  Search,
  SquarePen,
} from "lucide-react";
import { getSync } from "@/lib/sync";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/workspace";
import { Avatar } from "./issue-meta";
import { UserMenu } from "./user-menu";

export const pages = [
  "inbox",
  "my-issues",
  "issues",
  "projects",
  "settings",
] as const;
export type Page = (typeof pages)[number];

// Shared by the sidebar and its loading skeleton.
const navItems = [
  { page: "inbox", label: "Inbox", icon: Inbox, count: "inbox" },
  { page: "my-issues", label: "My issues", icon: CircleUser, count: "mine" },
  { page: "issues", label: "All issues", icon: Layers, count: "all" },
  { page: "projects", label: "Projects", icon: LayoutGrid },
] as const;

const frame =
  "fixed inset-y-0 left-0 z-40 flex w-[220px] flex-col gap-0.5 border-r bg-sidebar px-2.5 py-3";
const bar = "animate-pulse rounded bg-muted";

function useSyncStatus() {
  const { database } = getSync();
  const [status, setStatus] = useState(database.currentStatus);
  useEffect(
    () => database.registerListener({ statusChanged: setStatus }),
    [database],
  );
  if (!status.connected)
    return { tone: "bg-amber-500", text: "Offline · saved locally" };
  if (status.dataFlowStatus.uploading || status.dataFlowStatus.downloading)
    return { tone: "bg-sky-500", text: "Syncing…" };
  return { tone: "bg-emerald-500", text: "Synced" };
}

function NavItem({
  active,
  icon,
  count,
  children,
  onClick,
}: {
  active: boolean;
  icon: ReactNode;
  count?: number;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex h-7 w-full items-center gap-2 rounded-md px-2 text-left text-[13px] text-soft-foreground hover:bg-hover",
        active && "bg-accent text-accent-foreground hover:bg-accent",
      )}
      onClick={onClick}
    >
      {icon}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {!!count && (
        <span className="text-[11px] text-muted-foreground tabular-nums">
          {count}
        </span>
      )}
    </button>
  );
}

export function Sidebar({
  open,
  teamName,
  page,
  projectId,
  projects,
  counts,
  user,
  signingOut,
  onNavigate,
  onSearch,
  onCreateIssue,
  onCreateProject,
  onSignOut,
  onSettings,
}: {
  open: boolean;
  teamName: string;
  page: Page;
  projectId: string;
  projects: Project[];
  counts: { inbox: number; mine: number; all: number };
  user: { id: string; name: string };
  signingOut: boolean;
  onNavigate: (page: Page, projectId?: string) => void;
  onSearch: () => void;
  onCreateIssue: () => void;
  onCreateProject: () => void;
  onSignOut: () => Promise<void>;
  onSettings: () => void;
}) {
  const sync = useSyncStatus();
  return (
    <aside
      className={cn(
        frame,
        "max-[700px]:shadow-[20px_0_50px_#0006]",
        !open && "max-[700px]:hidden",
      )}
    >
      <div className="mb-2 flex items-center gap-2 px-1.5">
        <span className="grid size-[22px] place-items-center rounded-md bg-primary text-xs font-semibold text-primary-foreground">
          {teamName[0]?.toUpperCase()}
        </span>
        <span className="min-w-0 flex-1 truncate text-[13px] font-semibold">
          {teamName}
        </span>
        <button
          type="button"
          aria-label="Create issue"
          title="Create issue (C)"
          className="grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-hover hover:text-foreground"
          onClick={onCreateIssue}
        >
          <SquarePen size={15} />
        </button>
      </div>
      <button
        type="button"
        className="mb-2 flex h-7 items-center gap-2 rounded-md border bg-card px-2 text-[13px] text-muted-foreground hover:bg-hover"
        onClick={onSearch}
      >
        <Search size={14} />
        <span className="flex-1 text-left">Search…</span>
        <kbd className="rounded-[3px] border px-1">⌘K</kbd>
      </button>
      {navItems.map((item) => (
        <NavItem
          key={item.page}
          // "All issues" is not active while a project is open.
          active={page === item.page && !(item.page === "issues" && projectId)}
          icon={<item.icon size={15} />}
          count={"count" in item ? counts[item.count] : undefined}
          onClick={() => onNavigate(item.page)}
        >
          {item.label}
        </NavItem>
      ))}
      <div className="mt-4 mb-1 flex items-center justify-between px-2 text-[11px] font-medium text-faint-foreground">
        Your projects
        <button
          type="button"
          aria-label="Create project"
          className="grid size-5 place-items-center rounded text-muted-foreground hover:bg-hover hover:text-foreground"
          onClick={onCreateProject}
        >
          <Plus size={13} />
        </button>
      </div>
      <nav className="-mx-1 flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-1">
        {projects.map((project) => (
          <NavItem
            key={project.id}
            active={page === "issues" && projectId === project.id}
            icon={
              <i
                className="size-2 shrink-0 rounded-[2px]"
                style={{ background: project.color }}
              />
            }
            onClick={() => onNavigate("issues", project.id)}
          >
            {project.name}
          </NavItem>
        ))}
      </nav>
      <div className="mt-2 border-t pt-2">
        <div
          role="status"
          className="mb-1 flex items-center gap-2 px-2 text-[11px] text-muted-foreground"
        >
          <i className={cn("size-1.5 rounded-full", sync.tone)} />
          {sync.text}
        </div>
        <UserMenu
          id={user.id}
          name={user.name}
          onSignOut={onSignOut}
          onSettings={onSettings}
          signingOut={signingOut}
        />
      </div>
    </aside>
  );
}

/** Static navigation and the signed-in user, with bars for synced data. */
export function SidebarSkeleton({
  user,
}: {
  user: { id: string; name: string };
}) {
  return (
    <aside className={cn(frame, "max-[700px]:hidden")}>
      <div className="mb-2 flex h-7 items-center gap-2 px-1.5">
        <span className={cn(bar, "size-[22px] rounded-md")} />
        <span className={cn(bar, "h-3 w-24")} />
      </div>
      <div className="mb-2 flex h-7 items-center gap-2 rounded-md border bg-card px-2 text-[13px] text-muted-foreground">
        <Search size={14} />
        <span className="flex-1">Search…</span>
        <kbd className="rounded-[3px] border px-1">⌘K</kbd>
      </div>
      {navItems.map((item) => (
        <NavItem key={item.page} active={false} icon={<item.icon size={15} />}>
          {item.label}
        </NavItem>
      ))}
      <div className="mt-4 mb-1 px-2 text-[11px] font-medium text-faint-foreground">
        Your projects
      </div>
      <div className="flex flex-1 flex-col gap-0.5">
        {["w-24", "w-32", "w-20"].map((width) => (
          <div key={width} className="flex h-7 items-center gap-2 px-2">
            <span className={cn(bar, "size-2 rounded-[2px]")} />
            <span className={cn(bar, "h-3", width)} />
          </div>
        ))}
      </div>
      <div className="mt-2 border-t pt-2">
        <div className="mb-1 flex h-4 items-center px-2">
          <span className={cn(bar, "h-2.5 w-20")} />
        </div>
        <div className="flex h-8 items-center gap-2 px-2 text-[13px]">
          <Avatar id={user.id} name={user.name} />
          <span className="truncate">{user.name}</span>
        </div>
      </div>
    </aside>
  );
}
