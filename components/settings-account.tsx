"use client";

import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUpdateAccount } from "@/lib/settings";

type SettingsUser = {
  name: string;
  email: string;
};

export default function SettingsAccount({ user }: { user: SettingsUser }) {
  const [name, setName] = useState(user.name);
  const update = useUpdateAccount();
  const trimmedName = name.trim();
  const dirty = trimmedName !== user.name;
  const valid = trimmedName.length > 0;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!valid || update.isPending) return;
    update.mutate(
      { name: trimmedName },
      {
        onSuccess: () => {
          setName(trimmedName);
          toast.success("Profile updated");
        },
        onError: (error) => toast.error(error.message),
      },
    );
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-lg border bg-card p-6 max-sm:p-4"
    >
      <div>
        <h2 className="text-base font-semibold">Profile</h2>
        <p className="mt-1 text-[13px] text-muted-foreground">
          Update how you appear across Orbit.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-[13px] font-medium">
          Name
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            required
            maxLength={100}
            disabled={update.isPending}
          />
        </label>
        <label className="block space-y-1.5 text-[13px] font-medium">
          Email
          <Input value={user.email} readOnly className="bg-muted/50" />
          <span className="block text-xs font-normal text-muted-foreground">
            Email changes require a verification flow.
          </span>
        </label>
      </div>

      <div className="mt-6 flex items-center justify-end gap-2">
        {!valid && (
          <span className="mr-auto text-[13px] text-destructive">
            Name is required.
          </span>
        )}
        <Button
          type="submit"
          size="sm"
          disabled={!dirty || !valid || update.isPending}
        >
          {update.isPending && <Loader2 className="animate-spin" />}
          Save changes
        </Button>
      </div>
    </form>
  );
}
