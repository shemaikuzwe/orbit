"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { useLiveQuery } from "@tanstack/react-db";
import { Check, ChevronsUpDown, Loader2, Plus } from "lucide-react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { getSync } from "@/lib/sync";
import WorkspaceDialog from "./workspace-dialog";

function WorkspaceBadge({ name }: { name: string }) {
  return (
    <span
      aria-hidden
      className="grid size-[22px] shrink-0 place-items-center rounded-md bg-primary text-xs font-semibold text-primary-foreground"
    >
      {name[0]?.toUpperCase()}
    </span>
  );
}

export function WorkspaceMenu({
  teamId,
  onSwitched,
}: {
  teamId: string;
  onSwitched: () => void;
}) {
  const router = useRouter();
  const [creating, setCreating] = useState(false);
  const { data: workspaces = [] } = useLiveQuery((q) =>
    q.from({ team: getSync().teams }).orderBy(({ team }) => team.name),
  );
  const name =
    workspaces.find((workspace) => workspace.id === teamId)?.name ??
    "Workspace";
  const switchWorkspace = useMutation({
    mutationFn: async (organizationId: string) => {
      const result = await authClient.organization.setActive({
        organizationId,
      });
      if (result.error)
        throw new Error(result.error.message || "Unable to switch workspace");
    },
    onSuccess: () => {
      onSwitched();
      router.refresh();
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-md px-1.5 text-left text-[13px] font-semibold hover:bg-hover"
          aria-label={`${name}, switch workspace`}
          title={name}
          disabled={switchWorkspace.isPending}
        >
          <WorkspaceBadge name={name} />
          <span className="min-w-0 flex-1 truncate">{name}</span>
          {switchWorkspace.isPending ? (
            <Loader2 size={13} className="animate-spin text-muted-foreground" />
          ) : (
            <ChevronsUpDown size={13} className="text-muted-foreground" />
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-60">
          <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
            Workspaces
          </DropdownMenuLabel>
          {workspaces.map((workspace) => (
            <DropdownMenuItem
              key={workspace.id}
              aria-current={workspace.id === teamId ? "true" : undefined}
              onSelect={() => {
                if (workspace.id !== teamId)
                  switchWorkspace.mutate(workspace.id);
              }}
            >
              <WorkspaceBadge name={workspace.name} />
              <span className="min-w-0 flex-1 truncate">{workspace.name}</span>
              {workspace.id === teamId && <Check className="text-primary" />}
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => setCreating(true)}>
            <Plus className="mx-[3px]" /> Create workspace
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {creating && (
        <WorkspaceDialog
          onClose={() => setCreating(false)}
          onCreated={() => {
            setCreating(false);
            onSwitched();
          }}
        />
      )}
    </>
  );
}
