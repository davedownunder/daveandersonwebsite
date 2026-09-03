"use client";

import { useEffect } from "react";
import * as amplitude from "@amplitude/analytics-browser";

// Amplitude browser API key. Public by design — like the GA4 ID, it ships in
// the client bundle on every Amplitude-tagged site, so it is not a secret.
// Set NEXT_PUBLIC_AMPLITUDE_API_KEY in Vercel and in .env.local; unset, this
// renders no tag rather than a broken one.
//
// Read as a full literal expression, not destructured: Next inlines
// `process.env.NEXT_PUBLIC_*` at build time by textual substitution, so a
// dynamic lookup would come back undefined in the browser.
const AMPLITUDE_API_KEY = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;

export default function Amplitude() {
  useEffect(() => {
    if (!AMPLITUDE_API_KEY) return;

    amplitude.init(AMPLITUDE_API_KEY, {
      // Page views, sessions, form interactions, file downloads and marketing
      // attribution are on by default; element interactions (clicks) are not,
      // so ask for them explicitly. Naming one key keeps the rest at default.
      autocapture: { elementInteractions: true },
    });
  }, []);

  return null;
}
