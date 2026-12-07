"use client";

import { useEffect, useState } from "react";
import {
  PUBLIC_PROGRESS_EVENT,
  readPublicProgress,
  type PublicProgressRead,
} from "@/lib/public-progress";

/** One owner for reading the device record and following its events. Surfaces
 *  that only display readiness use this; the lesson's own card also writes, so
 *  it keeps its stateful handler. */
export default function usePublicProgress(): PublicProgressRead | null {
  const [state, setState] = useState<PublicProgressRead | null>(null);
  useEffect(() => {
    const sync = () => setState(readPublicProgress());
    sync();
    window.addEventListener(PUBLIC_PROGRESS_EVENT, sync);
    return () => window.removeEventListener(PUBLIC_PROGRESS_EVENT, sync);
  }, []);
  return state;
}