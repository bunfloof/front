"use client";

import { useEffect } from "react";

// The page's inline script only runs when /demo is loaded from the server.
// Arriving here through a link inside the site does not run it, so this does
// the same job in that case.
export function DemoRedirect({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);

  return null;
}
