import type { Metadata } from "next";
import { ClipCopy } from "@/components/ClipCopy";

export const metadata: Metadata = {
  title: "Copy to Clipboard",
  description: "Tap to copy a random piece of text, a link, an email, or a phone number to your clipboard.",
  robots: { index: false, follow: false },
};

export default function ClipPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold">
        Copy to <span className="neon-text">Clipboard</span>
      </h1>
      <p className="mt-2 text-ink-dim">
        Tap the button below: the snippet is copied to your clipboard and the App
        Store opens to install the app.
      </p>
      <div className="mt-6">
        <ClipCopy />
      </div>
    </div>
  );
}
