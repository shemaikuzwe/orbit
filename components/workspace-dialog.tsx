"use client";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { ArrowUpRight, Building2, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

export default function WorkspaceDialog({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: () => void;
}) {
  const router = useRouter();
  const nameInput = useRef<HTMLInputElement>(null);
  const create = useMutation({
    mutationFn: async (name: string) => {
      const result = await authClient.organization.create({
        name,
        slug: `workspace-${crypto.randomUUID()}`,
      });
      if (result.error)
        throw new Error(result.error.message || "Unable to create workspace");
    },
    onSuccess: () => {
      toast.success("Workspace created");
      onCreated();
      router.refresh();
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !create.isPending) onClose();
      }}
    >
      <DialogContent
        showCloseButton={false}
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          nameInput.current?.focus();
        }}
        className="w-[440px] max-w-[calc(100%-32px)] gap-0 overflow-hidden rounded-[11px] border-input bg-popover p-0 shadow-[0_30px_120px_#0009] sm:max-w-[440px]"
      >
        <DialogTitle className="sr-only">New workspace</DialogTitle>
        <DialogDescription className="sr-only">
          Create a workspace with its own issues and projects.
        </DialogDescription>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (create.isPending) return;
            const data = new FormData(event.currentTarget);
            const name = String(data.get("name")).trim();
            if (name) create.mutate(name);
          }}
        >
          <div className="flex h-[59px] items-center gap-[9px] border-b px-[23px] text-[11px] text-soft-foreground">
            <Building2 size={17} /> New workspace
            <Button
              variant="ghost"
              size="none"
              type="button"
              className="ml-auto inline-flex size-[25px] items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Close dialog"
              disabled={create.isPending}
              onClick={onClose}
            >
              <X size={18} />
            </Button>
          </div>
          <label className="flex flex-col gap-2 p-6 text-[11px] text-soft-foreground">
            Workspace name
            <Input
              ref={nameInput}
              className="h-auto rounded-[5px] border-input bg-background p-2.5 text-xs md:text-xs"
              name="name"
              placeholder="e.g. Acme Labs"
              required
              maxLength={100}
              disabled={create.isPending}
            />
          </label>
          <footer className="flex items-center justify-end gap-3 border-t px-[23px] py-4">
            <Button
              variant="secondary"
              type="button"
              className="border border-input"
              disabled={create.isPending}
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              className="border border-white/15 shadow-[0_1px_3px_#0004]"
              type="submit"
              disabled={create.isPending}
            >
              {create.isPending && <Loader2 className="size-4 animate-spin" />}
              Create workspace <ArrowUpRight size={14} />
            </Button>
          </footer>
        </form>
      </DialogContent>
    </Dialog>
  );
}
