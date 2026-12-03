"use client";

import { useState } from "react";
import { useQueries } from "@tanstack/react-query";
import { useSession } from "@/components/session-provider";
import { cn } from "@/lib/utils";
import { settingsSessionQuery, settingsSessionsQuery } from "@/lib/settings";
import SettingsAccount from "./settings-account";
import SettingsSessions from "./settings-sessions";

const tabs = ["account", "sessions"] as const;
type Tab = (typeof tabs)[number];

export default function Settings() {
  const seed = useSession()!;
  const [tab, setTab] = useState<Tab>("account");
  const [currentQuery, sessionsQuery] = useQueries({
    queries: [settingsSessionQuery(seed), settingsSessionsQuery()],
  });
  const current = currentQuery.data ?? seed;

  return (
    <div className="mx-auto w-full max-w-[1000px] px-6 py-8 max-sm:px-4">
      <h1 className="mb-6 text-2xl font-semibold tracking-[-0.4px]">
        Settings
      </h1>

      <div
        role="tablist"
        aria-label="Settings sections"
        className="flex gap-1 border-b"
      >
        {tabs.map((value) => (
          <button
            key={value}
            type="button"
            role="tab"
            id={`settings-tab-${value}`}
            aria-selected={tab === value}
            aria-controls={`settings-panel-${value}`}
            onClick={() => setTab(value)}
            className={cn(
              "-mb-px border-b-2 px-4 py-3 text-[13px] font-medium capitalize transition-colors",
              tab === value
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {value}
          </button>
        ))}
      </div>

      {currentQuery.isError && (
        <p
          role="alert"
          className="mt-4 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-[13px] text-destructive"
        >
          {currentQuery.error.message}
        </p>
      )}

      <div className="pt-6">
        {tab === "account" ? (
          <div
            role="tabpanel"
            id="settings-panel-account"
            aria-labelledby="settings-tab-account"
          >
            <SettingsAccount user={current.user} />
          </div>
        ) : (
          <div
            role="tabpanel"
            id="settings-panel-sessions"
            aria-labelledby="settings-tab-sessions"
          >
            <SettingsSessions
              current={current.session}
              email={current.user.email}
              query={sessionsQuery}
            />
          </div>
        )}
      </div>
    </div>
  );
}
