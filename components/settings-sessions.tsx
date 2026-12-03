"use client";

import { useState } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { Loader2, Monitor, Smartphone, Tablet } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  describeDevice,
  sessionErrorMessage,
  useRevokeOtherSessions,
  useRevokeSession,
  useSignOut,
  type SessionListItem,
} from "@/lib/settings";

function formatLastActive(value: Date | string) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown";
  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
  });
}

function DeviceIcon({ kind }: { kind: "desktop" | "mobile" | "tablet" }) {
  if (kind === "mobile") return <Smartphone size={16} />;
  if (kind === "tablet") return <Tablet size={16} />;
  return <Monitor size={16} />;
}

export default function SettingsSessions({
  current,
  email,
  query,
}: {
  current: SessionListItem;
  email: string;
  query: UseQueryResult<SessionListItem[], Error>;
}) {
  const revoke = useRevokeSession();
  const revokeOthers = useRevokeOtherSessions();
  const signOut = useSignOut();
  const [revoking, setRevoking] = useState<string>();
  const sessions = query.data ?? [];
  const sorted = [...sessions].sort((a, b) => {
    if (a.id === current.id) return -1;
    if (b.id === current.id) return 1;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });
  const others = sessions.filter((session) => session.id !== current.id);

  function revokeOne(session: SessionListItem) {
    if (session.id === current.id) {
      signOut.mutate(undefined, {
        onError: (error) => toast.error(error.message),
      });
      return;
    }
    setRevoking(session.id);
    revoke.mutate(session.token, {
      onSuccess: () => toast.success("Session revoked"),
      onError: (error) => toast.error(sessionErrorMessage(error)),
      onSettled: () => setRevoking(undefined),
    });
  }

  function revokeAllOthers() {
    revokeOthers.mutate(undefined, {
      onSuccess: () => toast.success("Other sessions logged out"),
      onError: (error) => toast.error(sessionErrorMessage(error)),
    });
  }

  return (
    <section className="rounded-lg border bg-card">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b p-5 max-sm:p-4">
        <div>
          <h2 className="text-base font-semibold">
            Where you&apos;re logged in
          </h2>
          <p className="mt-1 max-w-[540px] text-[13px] text-muted-foreground">
            We&apos;ll alert you via{" "}
            <span className="font-medium text-foreground">{email}</span> if
            there&apos;s any unusual activity on your account.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={revokeAllOthers}
          disabled={
            revokeOthers.isPending ||
            revoke.isPending ||
            signOut.isPending ||
            others.length === 0
          }
        >
          {revokeOthers.isPending && <Loader2 className="animate-spin" />}
          Log out of other sessions
        </Button>
      </div>

      {query.isPending ? (
        <div className="space-y-3 p-5">
          {[0, 1].map((row) => (
            <div
              key={row}
              className="h-11 animate-pulse rounded bg-muted"
              aria-hidden
            />
          ))}
          <span className="sr-only">Loading sessions…</span>
        </div>
      ) : query.isError ? (
        <div className="flex flex-wrap items-center justify-between gap-3 p-5">
          <p role="alert" className="text-[13px] text-destructive">
            {sessionErrorMessage(query.error)}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void query.refetch()}
          >
            Retry
          </Button>
        </div>
      ) : sorted.length === 0 ? (
        <p className="p-5 text-[13px] text-muted-foreground">
          No active sessions found.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b text-[11px] font-medium tracking-wide text-faint-foreground uppercase">
                <th className="px-5 py-3 font-medium">Device</th>
                <th className="px-5 py-3 font-medium">Location</th>
                <th className="px-5 py-3 font-medium">Last active</th>
                <th className="px-5 py-3 font-medium">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((session) => {
                const device = describeDevice(session.userAgent);
                const isCurrent = session.id === current.id;
                return (
                  <tr
                    key={session.id}
                    className="border-b last:border-b-0 hover:bg-hover/50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-muted-foreground">
                          <DeviceIcon kind={device.kind} />
                        </span>
                        <span className="text-[13px] font-medium">
                          {device.label}
                        </span>
                        {isCurrent && (
                          <span className="rounded bg-accent px-1.5 py-0.5 text-[10px] font-medium text-accent-foreground">
                            This device
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-[13px] text-muted-foreground">
                      {session.ipAddress || "Unknown"}
                    </td>
                    <td className="px-5 py-4 text-[13px] text-muted-foreground tabular-nums">
                      {formatLastActive(session.updatedAt)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => revokeOne(session)}
                        disabled={
                          signOut.isPending ||
                          revoke.isPending ||
                          revokeOthers.isPending
                        }
                      >
                        {revoking === session.id ||
                        (isCurrent && signOut.isPending) ? (
                          <Loader2 className="animate-spin" />
                        ) : null}
                        {isCurrent ? "Log out" : "Revoke"}
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
