"use client";

import { useEffect, useState } from "react";
import { Download, Check, Smartphone } from "lucide-react";

const APP_STORE_URL =
  "https://apps.apple.com/in/app/tringbox-live-song-requests/id6748858527";

type Kind = "text" | "url" | "email" | "phone";
interface Sample {
  kind: Kind;
  label: string;
  value: string;
}

function makeSample(): Sample {
  const code = Math.random().toString(36).slice(2, 8).toUpperCase();
  const tile = Math.floor(Math.random() * 3418);
  const n = Math.floor(1000 + Math.random() * 8999);
  const pool: Sample[] = [
    { kind: "text", label: "Plain text", value: `The VI Wall · your lucky code is ${code}` },
    { kind: "text", label: "Multiline text", value: `One world.\nMillions of players.\nOne giant VI.\n(ref ${code})` },
    { kind: "url", label: "Link", value: `https://www.mach30.in/wall?tile=${tile}` },
    { kind: "email", label: "Email", value: `player${n}@mach30.in` },
    { kind: "phone", label: "Phone number", value: `+1 (415) 555-0${String(n).slice(0, 3)}` },
  ];
  return pool[Math.floor(Math.random() * pool.length)];
}

export function ClipCopy() {
  const [sample, setSample] = useState<Sample | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSample(makeSample());
  }, []);

  /** The tap is the user gesture: write to the clipboard, then open the App
   *  Store. Writing first (awaited) ensures it lands before we navigate. */
  const onDownload = async () => {
    const value = sample?.value;
    if (value) {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
          setCopied(true);
        }
      } catch {
        /* if the write is blocked we still proceed to the App Store */
      }
    }
    window.location.href = APP_STORE_URL;
  };

  return (
    <div className="rounded-2xl glass-strong p-6 sm:p-8 text-center">
      <div className="flex items-center justify-center gap-2 text-ink-faint">
        <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-widest">
          {sample?.label ?? "…"}
        </span>
      </div>

      <p
        className="mt-3 min-h-[3.5rem] whitespace-pre-wrap break-words rounded-xl bg-black/30 p-4 text-left font-mono text-base text-ink"
        style={{ userSelect: "text" }}
      >
        {sample?.value ?? "…"}
      </p>

      <button
        onClick={onDownload}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl btn-neon px-6 py-4 font-display text-lg font-bold"
      >
        {copied ? <Check size={20} /> : <Download size={20} />}
        Download the app
      </button>

      <div className="mt-5 flex items-start gap-2 rounded-xl border border-white/10 bg-black/20 p-4 text-left text-sm text-ink-dim">
        <Smartphone size={18} className="mt-0.5 shrink-0 text-neon-pink" />
        <p>
          Tap <strong>Download the app</strong>. The snippet above is copied to your
          clipboard and the App Store opens so you can install{" "}
          <strong>Tringbox</strong> — then open it to view the copied content.
        </p>
      </div>
    </div>
  );
}
