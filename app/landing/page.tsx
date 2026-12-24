import type { Metadata } from "next";
import { Landing } from "@/components/landing";

export const metadata: Metadata = {
  title: "Orbit – Issue tracking that keeps working offline",
  description:
    "Orbit keeps your issues and projects on your device, so changes land instantly and sync when you’re connected.",
};

export default function LandingPage() {
  return <Landing />;
}
