import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LandingBoard } from "./landing-board";
import { IssueSection, KeyboardSection } from "./landing-features";
import { LandingSync } from "./landing-sync";

const signUpHref = "/sign-in?mode=sign-up";
const container = "mx-auto w-full max-w-[1160px] px-4 sm:px-10";

function Orb({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "block shrink-0 rounded-full border bg-[linear-gradient(transparent_50%,currentColor_50%)]",
        className,
      )}
    />
  );
}

function SignUpButton() {
  return (
    <Button asChild className="h-11 px-5 text-base font-medium">
      <Link href={signUpHref}>Create your workspace</Link>
    </Button>
  );
}

export function Landing() {
  return (
    <div className="overflow-x-clip text-[17px] leading-relaxed">
      <header className={cn(container, "flex h-[72px] items-center gap-2.5")}>
        <Orb className="size-[26px] border-2 border-primary text-primary" />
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
        <section className="relative min-h-[928px] text-center sm:min-h-[984px] lg:min-h-[1194px]">
          <Orb className="absolute top-1 left-1/2 -ml-[460px] size-[920px] border-border-strong text-brand sm:-ml-[490px] sm:size-[980px] lg:-ml-[595px] lg:size-[1190px]" />
          <div className={cn(container, "relative pt-16 lg:pt-26")}>
            <h1 className="mx-auto max-w-[12em] text-[40px] leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-5xl lg:text-7xl">
              Issue tracking that keeps working offline
            </h1>
            <p className="mx-auto mt-5 mb-7 max-w-[50ch] text-pretty text-soft-foreground lg:text-[19px]">
              Orbit keeps your issues and projects on your device, so changes
              land instantly and sync when you’re connected.
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              <SignUpButton />
              <Button
                asChild
                variant="outline"
                className="h-11 px-5 text-base font-medium dark:bg-background"
              >
                <a href="#offline">See how sync works</a>
              </Button>
            </div>
            <LandingBoard signUpHref={signUpHref} />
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
        <section className="relative h-[430px] overflow-hidden text-center">
          <Orb className="absolute top-0 left-1/2 -ml-[430px] size-[860px] border-border-strong text-brand" />
          <div className={cn(container, "relative pt-28")}>
            <h2 className="text-4xl leading-[1.08] font-semibold tracking-[-0.04em] lg:text-5xl">
              Start your first board
            </h2>
            <p className="mt-4 mb-7 text-muted-foreground">
              Sign up with Google or email, name your team and add an issue.
            </p>
            <SignUpButton />
          </div>
        </section>
      </main>
      <footer className="bg-brand pt-28 pb-7 text-[15px] text-white">
        <div className={cn(container, "flex items-center gap-2.5")}>
          <Orb className="size-[26px] border-2 border-white" />
          <span className="flex-1 font-semibold">Orbit</span>
          <Link href="/sign-in" className="hover:underline">
            Sign in
          </Link>
        </div>
      </footer>
    </div>
  );
}
