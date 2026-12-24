import { Check, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { PriorityIcon, StatusIcon } from "./issue-icons";
import { Avatar, IssueLabel } from "./issue-meta";

const heading =
  "text-4xl leading-[1.08] font-semibold tracking-[-0.04em] text-balance lg:text-5xl";
const shortcuts = [
  { label: "Open the command menu", keys: ["⌘", "K"] },
  { label: "Create an issue", keys: ["C"] },
  { label: "Go to your inbox", keys: ["G", "I"] },
  { label: "Next or previous issue", keys: ["J", "K"] },
];
const commandGroups = [
  {
    name: "Actions",
    commands: [
      { label: "Create issue", shortcut: "C" },
      { label: "Create project", shortcut: "" },
      { label: "Switch to dark theme", shortcut: "" },
    ],
  },
  {
    name: "Go to",
    commands: [
      { label: "Inbox", shortcut: "G I" },
      { label: "My issues", shortcut: "G M" },
      { label: "All issues", shortcut: "G A" },
      { label: "Projects", shortcut: "G P" },
    ],
  },
];
const checklist = [
  { label: "Close on page change", done: true },
  { label: "Dim the board behind it", done: true },
  { label: "Check touch targets on small phones", done: false },
];
const blocks = [
  { label: "Checklist", hint: "[]" },
  { label: "Code block", hint: "```" },
  { label: "Blockquote", hint: ">" },
];
const properties = [
  {
    name: "Status",
    value: (
      <>
        <StatusIcon status="In progress" /> In progress
      </>
    ),
  },
  {
    name: "Priority",
    value: (
      <>
        <PriorityIcon priority="Medium" /> Medium
      </>
    ),
  },
  {
    name: "Assignee",
    value: (
      <>
        <Avatar id="SK" name="Sam K" /> Sam K.
      </>
    ),
  },
  {
    name: "Label",
    value: <IssueLabel label="Design" className="text-sm text-foreground" />,
  },
  {
    name: "Project",
    value: (
      <>
        <i className="size-2 rounded-[2px] bg-[#7cbfa6]" /> Mobile experience
      </>
    ),
  },
  { name: "Due date", value: "Jan 15" },
];
const notifications = [
  {
    actor: { id: "AM", name: "Ana M" },
    title: "Design the project overview",
    detail: "Ana M. assigned it to you",
    unread: true,
  },
  {
    actor: { id: "JL", name: "Jo L" },
    title: "Build the command menu",
    detail: "Jo L. commented",
    unread: true,
  },
  {
    actor: { id: "SK", name: "Sam K" },
    title: "Finalize the brand palette",
    detail: "Sam K. commented",
    unread: false,
  },
];
const projects = [
  {
    name: "Platform foundation",
    color: "#a89af9",
    detail: "At risk, due Jan 22",
    percent: 62,
  },
  {
    name: "Website refresh",
    color: "#e0a779",
    detail: "On track, due Feb 5",
    percent: 56,
  },
  {
    name: "Mobile experience",
    color: "#7cbfa6",
    detail: "Planned, due Mar 12",
    percent: 14,
  },
];

export function KeyboardSection() {
  return (
    <div className="grid items-center gap-x-18 gap-y-12 md:grid-cols-2">
      <div>
        <h2 className={heading}>Move through work without the mouse</h2>
        <p className="mt-4 mb-7 max-w-[50ch] text-pretty text-white/85">
          Open the command menu to create, search or jump anywhere. The actions
          you use most have their own keys.
        </p>
        <ul className="divide-y divide-white/20 border-t border-white/20">
          {shortcuts.map((shortcut) => (
            <li
              key={shortcut.label}
              className="flex h-14 items-center gap-2 border-white/20"
            >
              <span className="flex-1">{shortcut.label}</span>
              {shortcut.keys.map((key) => (
                <kbd
                  key={key}
                  className="grid h-[34px] min-w-[34px] place-items-center rounded-lg bg-white text-[15px] font-medium text-[#33266f] shadow-[0_3px_0_#33266f]"
                >
                  {key}
                </kbd>
              ))}
            </li>
          ))}
        </ul>
      </div>
      <div
        aria-hidden
        className="overflow-hidden rounded-xl bg-popover text-[15px] text-popover-foreground shadow-[0_30px_60px_-20px_#1a103a99]"
      >
        <div className="flex h-14 items-center gap-2.5 border-b px-4 text-muted-foreground">
          <Search size={17} />
          Type a command or search issues…
        </div>
        <div className="p-2">
          {commandGroups.map((group) => (
            <div key={group.name}>
              <div className="px-2.5 pt-2 pb-1 text-[13px] text-muted-foreground">
                {group.name}
              </div>
              {group.commands.map((command) => (
                <div
                  key={command.label}
                  className={cn(
                    "flex h-[38px] items-center justify-between rounded-md px-2.5",
                    command.label === "Create issue" &&
                      "bg-accent text-accent-foreground",
                  )}
                >
                  {command.label}
                  <span className="text-[13px] text-muted-foreground">
                    {command.shortcut}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function IssueSection() {
  return (
    <>
      <div className="grid items-end gap-x-16 gap-y-5 md:grid-cols-2">
        <h2 className={heading}>Keep the thinking next to the task</h2>
        <p className="max-w-[50ch] text-pretty text-muted-foreground">
          Write specs, checklists and code inside the issue. Type / for blocks,
          or use the Markdown you already know.
        </p>
      </div>
      <div className="mt-12 grid overflow-hidden rounded-xl border border-border-strong bg-card sm:grid-cols-[minmax(0,1fr)_250px]">
        <div className="p-5 sm:p-10">
          <span className="text-sm text-muted-foreground">ORB-26</span>
          <h3 className="mt-1 mb-3 text-2xl font-semibold tracking-tight">
            Refine mobile navigation
          </h3>
          <p>
            The sidebar covers the board on small screens. It should slide over,
            then close when you pick a page.
          </p>
          <h4 className="mt-5 mb-2 font-semibold">Before we ship</h4>
          <ul className="space-y-1.5 text-base">
            {checklist.map((item) => (
              <li
                key={item.label}
                className={cn(
                  "flex items-center gap-2.5",
                  item.done && "text-muted-foreground line-through",
                )}
              >
                <span
                  className={cn(
                    "grid size-[17px] shrink-0 place-items-center rounded-[5px] border border-border-strong",
                    item.done &&
                      "border-primary bg-primary text-primary-foreground",
                  )}
                >
                  {item.done && <Check size={12} strokeWidth={3} />}
                </span>
                {item.label}
              </li>
            ))}
          </ul>
          <div aria-hidden className="mt-4 text-base">
            <span className="border-r-2 border-primary pr-0.5">/</span>
            <div className="mt-2 max-w-[250px] rounded-md border bg-popover p-1 text-sm shadow-md">
              {blocks.map((block) => (
                <div
                  key={block.label}
                  className={cn(
                    "flex h-9 items-center justify-between rounded-sm px-2.5",
                    block.label === "Checklist" &&
                      "bg-accent text-accent-foreground",
                  )}
                >
                  {block.label}
                  <span className="font-mono text-[13px] text-muted-foreground">
                    {block.hint}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <dl className="grid content-start gap-4 bg-sidebar p-5 text-sm max-sm:grid-cols-2 max-sm:border-t sm:border-l sm:py-7">
          {properties.map((property) => (
            <div key={property.name}>
              <dt className="mb-0.5 text-[13px] text-muted-foreground">
                {property.name}
              </dt>
              <dd className="flex items-center gap-2">{property.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-16 grid gap-x-16 gap-y-14 md:grid-cols-2 lg:mt-22">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">
            An inbox for what involves you
          </h3>
          <p className="mt-2 mb-5 text-base text-muted-foreground">
            Assignments and comments on your issues arrive in one place.
          </p>
          <ul className="divide-y border-y text-[15px]">
            {notifications.map((notification) => (
              <li
                key={notification.title}
                className="flex h-16 items-center gap-3"
              >
                <i
                  className={cn(
                    "size-1.5 shrink-0 rounded-full",
                    notification.unread && "bg-primary",
                  )}
                />
                <Avatar {...notification.actor} />
                <div
                  className={cn(
                    "min-w-0 leading-snug",
                    notification.unread && "font-medium",
                  )}
                >
                  <div className="truncate">{notification.title}</div>
                  <div className="text-sm font-normal text-muted-foreground">
                    {notification.detail}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">
            Projects that report themselves
          </h3>
          <p className="mt-2 mb-5 text-base text-muted-foreground">
            Finished issues move the progress bar for you.
          </p>
          <ul className="divide-y border-y text-[15px]">
            {projects.map((project) => (
              <li key={project.name} className="flex h-16 items-center gap-3">
                <i
                  className="size-2 shrink-0 rounded-[2px]"
                  style={{ background: project.color }}
                />
                <div className="min-w-0 flex-1 leading-snug">
                  <div className="truncate">{project.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {project.detail}
                  </div>
                </div>
                <div className="h-1.5 w-1/3 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${project.percent}%` }}
                  />
                </div>
                <span className="w-9 text-right text-muted-foreground tabular-nums">
                  {project.percent}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
