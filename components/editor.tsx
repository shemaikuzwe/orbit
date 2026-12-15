"use client";

import { Extension } from "@tiptap/core";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { TaskItem, TaskList } from "@tiptap/extension-list";
import { Placeholder } from "@tiptap/extensions";
import { Markdown } from "@tiptap/markdown";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { common, createLowlight } from "lowlight";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { SlashMenu } from "./slash-menu";

const lowlight = createLowlight(common);

export default function Editor({
  value,
  onChange,
  onBlur,
  onSubmit,
  placeholder,
  editable = true,
  className,
  autoFocus,
  "aria-label": ariaLabel,
}: {
  value: string;
  onChange?: (markdown: string) => void;
  onBlur?: () => void;
  onSubmit?: () => void;
  placeholder?: string;
  editable?: boolean;
  className?: string;
  autoFocus?: boolean;
  "aria-label"?: string;
}) {
  const submitRef = useRef(onSubmit);
  submitRef.current = onSubmit;

  const editor = useEditor({
    immediatelyRender: false,
    content: value,
    contentType: "markdown",
    editable,
    autofocus: autoFocus,
    extensions: [
      StarterKit.configure({
        codeBlock: false,
        heading: { levels: [1, 2, 3] },
        link: { openOnClick: !editable, autolink: true },
      }),
      CodeBlockLowlight.configure({ lowlight }),
      TaskList,
      TaskItem.configure({ nested: true }),
      Placeholder.configure({ placeholder: placeholder ?? "" }),
      Markdown,
      SlashMenu,
      Extension.create({
        name: "submitShortcut",
        priority: 1000,
        addKeyboardShortcuts() {
          return {
            "Mod-Enter": () => {
              if (!submitRef.current) return false;
              submitRef.current();
              return true;
            },
          };
        },
      }),
    ],
    editorProps: {
      attributes: {
        class: cn("rich-text outline-none", className),
        "aria-label": ariaLabel ?? "",
      },
    },
    onUpdate: ({ editor }) => onChange?.(editor.getMarkdown()),
    onBlur: () => onBlur?.(),
  });

  return <EditorContent editor={editor} />;
}
