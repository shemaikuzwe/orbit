"use client";

import { Extension, type Editor, type Range } from "@tiptap/core";
import { ReactRenderer } from "@tiptap/react";
import Suggestion, { type SuggestionProps } from "@tiptap/suggestion";
import {
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  ListTodo,
  Minus,
  Quote,
  SquareCode,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Command = {
  title: string;
  hint: string;
  icon: LucideIcon;
  run: (editor: Editor, range: Range) => void;
};

const commands: Command[] = [
  {
    title: "Heading 1",
    hint: "#",
    icon: Heading1,
    run: (e, r) =>
      e.chain().focus().deleteRange(r).toggleHeading({ level: 1 }).run(),
  },
  {
    title: "Heading 2",
    hint: "##",
    icon: Heading2,
    run: (e, r) =>
      e.chain().focus().deleteRange(r).toggleHeading({ level: 2 }).run(),
  },
  {
    title: "Heading 3",
    hint: "###",
    icon: Heading3,
    run: (e, r) =>
      e.chain().focus().deleteRange(r).toggleHeading({ level: 3 }).run(),
  },
  {
    title: "Bulleted list",
    hint: "-",
    icon: List,
    run: (e, r) => e.chain().focus().deleteRange(r).toggleBulletList().run(),
  },
  {
    title: "Numbered list",
    hint: "1.",
    icon: ListOrdered,
    run: (e, r) => e.chain().focus().deleteRange(r).toggleOrderedList().run(),
  },
  {
    title: "Checklist",
    hint: "[]",
    icon: ListTodo,
    run: (e, r) => e.chain().focus().deleteRange(r).toggleTaskList().run(),
  },
  {
    title: "Code block",
    hint: "```",
    icon: SquareCode,
    run: (e, r) => e.chain().focus().deleteRange(r).toggleCodeBlock().run(),
  },
  {
    title: "Blockquote",
    hint: ">",
    icon: Quote,
    run: (e, r) => e.chain().focus().deleteRange(r).toggleBlockquote().run(),
  },
  {
    title: "Divider",
    hint: "---",
    icon: Minus,
    run: (e, r) => e.chain().focus().deleteRange(r).setHorizontalRule().run(),
  },
];

type MenuProps = {
  items: Command[];
  index: number;
  onSelect: (item: Command) => void;
};

function Menu({ items, index, onSelect }: MenuProps) {
  if (!items.length) return null;
  return (
    <div className="w-56 rounded-md border bg-popover p-1 text-popover-foreground shadow-md">
      {items.map((item, i) => (
        <button
          type="button"
          key={item.title}
          className={cn(
            "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-[13px]",
            i === index && "bg-accent text-accent-foreground",
          )}
          // Keep focus in the editor so the command applies at the cursor.
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onSelect(item)}
        >
          <item.icon className="size-4 text-muted-foreground" />
          {item.title}
          <span className="ml-auto font-mono text-[11px] text-faint-foreground">
            {item.hint}
          </span>
        </button>
      ))}
    </div>
  );
}

/** Opens a block menu when "/" is typed. */
export const SlashMenu = Extension.create({
  name: "slashMenu",
  addProseMirrorPlugins() {
    return [
      Suggestion<Command, Command>({
        editor: this.editor,
        char: "/",
        // Inside a modal, mount in the dialog so its focus trap and
        // outside-click dismissal don't block or close it. Otherwise body.
        container: '[role="dialog"]',
        items: ({ query }) =>
          commands.filter((c) =>
            c.title.toLowerCase().includes(query.toLowerCase()),
          ),
        command: ({ editor, range, props }) => props.run(editor, range),
        render: () => {
          let renderer: ReactRenderer<unknown, MenuProps> | undefined;
          let unmount: (() => void) | undefined;
          let props: SuggestionProps<Command, Command>;
          let index = 0;
          const update = () =>
            renderer?.updateProps({
              items: props.items,
              index,
              onSelect: props.command,
            });
          return {
            onStart(start) {
              props = start;
              index = 0;
              renderer = new ReactRenderer(Menu, {
                editor: start.editor,
                className: "z-50 pointer-events-auto",
                props: { items: start.items, index, onSelect: start.command },
              });
              unmount = start.mount(renderer.element);
            },
            onUpdate(next) {
              props = next;
              index = 0;
              update();
            },
            onKeyDown({ event }) {
              const count = props.items.length;
              if (!count) return false;
              if (event.key === "ArrowDown") index = (index + 1) % count;
              else if (event.key === "ArrowUp")
                index = (index - 1 + count) % count;
              else if (event.key === "Enter") {
                props.command(props.items[index]);
                return true;
              } else return false;
              update();
              return true;
            },
            onExit() {
              unmount?.();
              renderer?.destroy();
            },
          };
        },
      }),
    ];
  },
});
