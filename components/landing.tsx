import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LandingBoard } from "./landing-board";
import { IssueSection, KeyboardSection } from "./landing-features";
import { LandingSync } from "./landing-sync";

const signUpHref = "/sign-in?mode=sign-up";
const container = "mx-auto w-full max-w-[1160px] px-4 sm:px-10";

function Logo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "size-[26px] shrink-0 rounded-full border-2 bg-[linear-gradient(transparent_50%,currentColor_50%)]",
        className,
      )}
    />
  );
}

function SignUpButton({ className }: { className?: string }) {
  return (
    <Button
      asChild
      className={cn("h-11 px-5 text-base font-medium", className)}
    >
      <Link href={signUpHref}>Create your workspace</Link>
    </Button>
  );
}

export function Landing() {
  return (
    <div className="overflow-x-clip text-[17px] leading-relaxed">
      <header className={cn(container, "flex h-[72px] items-center gap-2.5")}>
        <Logo className="border-primary text-primary" />
        <span className="text-lg font-semibold tracking-tight">Orbit</span>
        <nav
          aria-label="Sections"
          className="ml-7 flex gap-7 text-[15px] text-soft-foreground max-md:hidden"
        >
          <a href="#offline" className="hover:text-foreground">
            Offline
          </a>
          <a href="#keyboard" className="hover:text-foreground">
            Keyboard
          </a>
          <a href="#issues" className="hover:text-foreground">
            Issues
          </a>
        </nav>
        <Button
          asChild
          variant="outline"
          className="ml-auto h-10 px-4 text-[15px] font-medium"
        >
          <Link href="/sign-in">Sign in</Link>
        </Button>
      </header>
      <main>
        <section className="pt-10 lg:pt-20">
          <div
            className={cn(
              container,
              "grid items-end gap-x-12 gap-y-5 md:grid-cols-[1.3fr_1fr]",
            )}
          >
            <h1 className="text-[38px] leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[64px]">
              Issue tracking that keeps working offline
            </h1>
            <div>
              <p className="mb-5 max-w-[50ch] text-pretty text-soft-foreground lg:text-[19px]">
                Orbit keeps your issues and projects on your device, so changes
                land instantly and sync when you’re connected.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <SignUpButton />
                <Button
                  asChild
                  variant="outline"
                  className="h-11 px-5 text-base font-medium"
                >
                  <a href="#offline">See how sync works</a>
                </Button>
              </div>
            </div>
          </div>
          <div className="mt-10 bg-brand py-5 sm:py-8 lg:mt-17 lg:py-15">
            <div className={cn(container, "max-w-[1300px]")}>
              <LandingBoard signUpHref={signUpHref} />
            </div>
          </div>
        </section>
        <section
          id="offline"
          className={cn(container, "py-20 lg:pt-28 lg:pb-34")}
        >
          <LandingSync />
        </section>
        <section
          id="keyboard"
          className="bg-brand py-20 text-white lg:py-[120px]"
        >
          <div className={container}>
            <KeyboardSection />
          </div>
        </section>
        <section id="issues" className={cn(container, "py-20 lg:py-34")}>
          <IssueSection />
        </section>
        <section className="bg-brand pt-20 text-white lg:pt-[120px]">
          <div
            className={cn(
              container,
              "grid items-end gap-x-12 gap-y-5 md:grid-cols-[1.3fr_1fr]",
            )}
          >
            <h2 className="text-[40px] leading-[1.08] font-semibold tracking-[-0.03em] lg:text-[64px]">
              Start your first board
            </h2>
            <div>
              <p className="mb-5 max-w-[50ch] text-white/85">
                Sign up with Google or email, name your team and add an issue.
              </p>
              <SignUpButton className="bg-white text-[#33266f] hover:bg-white/90" />
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-brand pt-20 pb-7 lg:pt-[120px] text-[15px] text-white">
        <div className={cn(container, "flex items-center gap-2.5")}>
          <Logo className="border-white" />
          <span className="flex-1 font-semibold">Orbit</span>
          <Link href="/sign-in" className="hover:underline">
            Sign in
          </Link>
        </div>
      </footer>
    </div>
  );
}
