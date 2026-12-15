"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Box, X, ArrowUpRight, Loader2 } from "lucide-react";
import type { Project } from "@/lib/workspace";
export default function ProjectDialog({
  onClose,
  onSave,
  pending = false,
}: {
  pending?: boolean;
  onClose: () => void;
  onSave: (project: Project) => void;
}) {
  const [target, setTarget] = useState("");
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="w-[520px] max-w-[calc(100%-32px)] gap-0 overflow-hidden rounded-[11px] border-input bg-popover p-0 shadow-[0_30px_120px_#0009] sm:max-w-[520px]"
      >
        <DialogTitle className="sr-only">New project</DialogTitle>
        <DialogDescription className="sr-only">
          Create a project to organize your issues.
        </DialogDescription>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (pending) return;
            const data = new FormData(e.currentTarget);
            onSave({
              id: crypto.randomUUID(),
              name: String(data.get("name")).trim(),
              description: String(data.get("description")),
              color: String(data.get("color")),
              target: String(data.get("target") ?? ""),
              health: "Planned",
              leadId: "",
            });
          }}
        >
          <div className="flex h-[59px] items-center gap-[9px] border-b border-border px-[23px] text-[11px] text-soft-foreground">
            <Box size={17} /> New project
            <Button
              variant="ghost"
              size="none"
              type="button"
              className="ml-auto inline-flex size-[25px] items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Close dialog"
              onClick={onClose}
            >
              <X size={18} />
            </Button>
          </div>
          <div className="p-6 [&>h2]:mb-[25px] [&>h2]:text-[21px] [&>h2]:font-medium [&>h2]:tracking-[-.5px] max-[700px]:[&>h2]:text-[19px] [&_label]:mb-[19px] [&_label]:flex [&_label]:flex-col [&_label]:gap-2 [&_label]:text-[11px] [&_label]:text-soft-foreground">
            <h2>Make room for your next idea.</h2>
            <label>
              Project name
              <Input
                className="h-auto rounded-[5px] border-input bg-background p-2.5 text-xs md:text-xs"
                name="name"
                placeholder="e.g. A better onboarding"
                required
                autoFocus
                maxLength={80}
              />
            </label>
            <label>
              Description
              <Textarea
                className="h-[85px] resize-y rounded-[5px] border-input bg-background p-2.5 text-xs md:text-xs"
                name="description"
                placeholder="What are you working towards?"
                maxLength={250}
              />
            </label>
            <div className="flex gap-5 [&>label:first-child]:flex-1">
              <label>
                Target date
                <DatePicker
                  value={target}
                  onChange={setTarget}
                  name="target"
                  placeholder="Select date"
                  className="h-auto w-full justify-start rounded-[5px] border border-input bg-background p-2.5 text-xs text-soft-foreground hover:bg-background"
                />
              </label>
              <label>
                Project color
                <Input
                  className="h-[38px] w-[65px] rounded-[5px] border-input bg-background p-[5px]"
                  type="color"
                  name="color"
                  defaultValue="#a89af9"
                />
              </label>
            </div>
          </div>
          <footer className="flex items-center justify-end gap-3 border-t border-border px-[23px] py-4 [&>span]:mr-auto [&>span]:text-[10px] [&>span]:text-muted-foreground max-[700px]:[&>span]:hidden">
            <Button
              variant="secondary"
              type="button"
              className="border border-input"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              className="border border-white/15 shadow-[0_1px_3px_#0004] [&_kbd]:ml-2.5 [&_kbd]:rounded-[3px] [&_kbd]:border [&_kbd]:border-primary-foreground/25 [&_kbd]:px-1 [&_kbd]:text-primary-foreground/60 [&_kbd:empty]:hidden"
              type="submit"
              disabled={pending}
            >
              {pending && <Loader2 className="size-4 animate-spin" />}
              Create project <ArrowUpRight size={14} />
            </Button>
          </footer>
        </form>
      </DialogContent>
    </Dialog>
  );
}
