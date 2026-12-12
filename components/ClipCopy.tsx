"use client";

import { useCallback, useEffect, useState } from "react";
import { Copy, Check, Shuffle, Smartphone } from "lucide-react";

type Kind = "text" | "url" | "email" | "phone";

interface Sample {
  kind: Kind;
  label: string;
  value: string;
}

/** Pool of random payloads. Mixing kinds demonstrates the Clipboard Viewer
 *  app's content-type detection (text / link / email / phone). */
function makeSamples(): Sample[] {
  const code = Math.random().toString(36).slice(2, 8).toUpperCase();
  const tile = Math.floor(Math.random() * 3418);
  const n = Math.floor(1000 + Math.random() * 8999);
  return [
    { kind: "text", label: "Plain text", value: `The VI Wall · your lucky code is ${code}` },
    { kind: "text", label: "Multiline text", value: `One world.\nMillions of players.\nOne giant VI.\n(ref ${code})` },
    { kind: "url", label: "Link", value: `https://www.mach30.in/wall?tile=${tile}` },
    { kind: "email", label: "Email", value: `player${n}@mach30.in` },
    { kind: "phone", label: "Phone number", value: `+1 (415) 555-0${String(n).slice(0, 3)}` },
  ];
}

export function ClipCopy() {
  const [sample, setSample] = useState<Sample | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pick = useCallback(() => {
    const pool = makeSamples();
    setSample(pool[Math.floor(Math.random() * pool.length)]);
    setCopied(false);
    setError(null);
  }, []);

  useEffect(() => {
    pick();
  }, [pick]);

  const copy = async () => {
    if (!sample) return;
    setError(null);
    try {
      // Preferred modern API (requires HTTPS + a user gesture — this tap).
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(sample.value);
      } else {
        // Fallback for older browsers.
        const ta = document.createElement("textarea");
        ta.value = sample.value;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError("Your browser blocked the copy. Tap the text to select it, then copy manually.");
    }
  };

  return (
    <div className="rounded-2xl glass-strong p-6 sm:p-8">
      <div className="flex items-center gap-2 text-ink-faint">
        <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-widest">
          {sample?.label ?? "Loading"}
        </span>
      </div>

      {/* The payload — tappable to select as a manual fallback. */}
      <p
        className="mt-3 min-h-[3.5rem] whitespace-pre-wrap break-words rounded-xl bg-black/30 p-4 font-mono text-base text-ink"
        style={{ userSelect: "text" }}
      >
        {sample?.value ?? "…"}
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          onClick={copy}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl btn-neon px-6 py-3 font-display text-base font-bold"
        >
          {copied ? <Check size={18} /> : <Copy size={18} />}
          {copied ? "Copied to clipboard" : "Copy to clipboard"}
        </button>
        <button
          onClick={pick}
          aria-label="New random"
          className="inline-flex items-center justify-center gap-2 rounded-xl btn-ghost px-5 py-3 font-semibold"
        >
          <Shuffle size={18} /> New
        </button>
      </div>

      {error && <p className="mt-3 text-sm text-amber-300">{error}</p>}

      <div className="mt-6 flex items-start gap-2 rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-ink-dim">
        <Smartphone size={18} className="mt-0.5 shrink-0 text-neon-pink" />
        <p>
          On your iPhone: tap <strong>Copy to clipboard</strong> (allow paste if asked),
          then open the <strong>Clipboard Viewer</strong> app to see the copied
          content and its detected type.
        </p>
      </div>
    </div>
  );
}
