import type { Metadata } from "next";
import { UnlockForm } from "@/components/UnlockForm";

export const metadata: Metadata = { title: "Library passcode" };

export default function UnlockPage() {
  return (
    <section className="mx-auto max-w-xl px-5 pt-14">
      <p className="label">Library</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight">Enter the passcode</h1>
      <p className="mt-3 text-dim">Hosted PDFs are shared with a passcode. Browsing the shelf and the official source links does not need one.</p>
      <UnlockForm />
    </section>
  );
}
