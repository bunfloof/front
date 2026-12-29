"use client";

import {
  type MouseEvent,
  type ReactNode,
  type RefObject,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { DEMO_ORIGIN, type DemoTarget, demoUrl } from "@/lib/panelDemo";

// The live demo is one window (PanelDemoSection) that links all over the
// homepage open things in (DemoLink). This provider sits around all of them
// and does the talking with the demo.

// The demo's own Content-Security-Policy header (frame-ancestors) names the
// pages that may embed it. Keep this list the same as that header. On any
// other address a browser refuses to draw the frame, so the links open the
// demo in a new tab there instead.
// Addresses that header allows for development go in
// NEXT_PUBLIC_DEMO_EMBED_ORIGINS in .env.development.local (not committed),
// comma-separated and written the way the header has them, for example
// http://203.0.113.5:3407. `next build` does not read that file, so they
// stay out of the published site.
const EMBED_ORIGINS = [
  "https://foxomy.com",
  "https://www.foxomy.com",
  ...(process.env.NEXT_PUBLIC_DEMO_EMBED_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
];

// The page's address is only known in the browser: null while prerendering.
const subscribeToNothing = () => () => {};
const canEmbedHere = () => EMBED_ORIGINS.includes(window.location.origin);
const unknownOnServer = () => null;

// Links do not reload the demo. They send it a message (window.postMessage),
// and the demo changes page in place:
//   to the demo:   { source: "foxomy-home", id, type: "navigate", path, launch? }
//   from the demo: { source: "foxomy-demo", type: "ready" } once it can take
//                  requests, and { source: "foxomy-demo", type: "done", id }
//                  after carrying one out
// "launch" names a program to open on that page (see Program in
// lib/panelDemo.ts). On a load it is asked for in the demo's address:
// ?launch=<program>.
// A demo that has not said "ready", or does not confirm a request within
// CONFIRM_MS, gets its frame reloaded on the wanted page instead, so the
// links work whatever version of the demo is running.
const CONFIRM_MS = 1000;

/** The link that sent the visitor up to the demo, to offer the way back. */
interface CameFrom {
  name: string;
  element: HTMLElement;
}

interface DemoActions {
  /** Whether this address may show the demo. null while prerendering. */
  canEmbed: boolean | null;
  /** Opens a place in the demo and brings the demo's window into view. */
  open: (target: DemoTarget, from: CameFrom) => void;
}

interface DemoWindow {
  canEmbed: boolean | null;
  windowRef: RefObject<HTMLDivElement | null>;
  frameRef: RefObject<HTMLIFrameElement | null>;
  /** What the frame loads. Each reload gets a new frame (visit). */
  frame: { src: string; visit: number };
  /** False until the window is close to the screen: the demo is a whole app. */
  wanted: boolean;
  want: () => void;
  cameFrom: CameFrom | null;
  goBack: () => void;
}

const ActionsContext = createContext<DemoActions | null>(null);
const WindowContext = createContext<DemoWindow | null>(null);

function useRequired<T>(context: React.Context<T | null>) {
  const value = useContext(context);
  if (!value) throw new Error("This has to be inside <PanelDemoProvider>");
  return value;
}
export const useDemoWindow = () => useRequired(WindowContext);

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

export function PanelDemoProvider({ children }: { children: ReactNode }) {
  const canEmbed = useSyncExternalStore<boolean | null>(
    subscribeToNothing,
    canEmbedHere,
    unknownOnServer
  );
  const windowRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [wanted, setWanted] = useState(false);
  const [frame, setFrame] = useState({
    src: demoUrl({ path: "/" }),
    visit: 0,
  });
  const [cameFrom, setCameFrom] = useState<CameFrom | null>(null);

  // The conversation with the demo: whether it can take requests, whether it
  // has been on screen before, where it was last sent, and the timers of the
  // requests it has not confirmed yet.
  const demo = useRef({
    ready: false,
    seen: false,
    target: { path: "/" } as DemoTarget,
    lastId: 0,
    waiting: new Map<number, number>(),
  });

  useEffect(() => {
    const state = demo.current;
    const onMessage = (event: MessageEvent) => {
      const fromDemo =
        event.origin === DEMO_ORIGIN &&
        event.source === frameRef.current?.contentWindow &&
        event.data?.source === "foxomy-demo";
      if (!fromDemo) return;
      if (event.data.type === "ready") state.ready = state.seen = true;
      if (event.data.type === "done") {
        window.clearTimeout(state.waiting.get(event.data.id));
        state.waiting.delete(event.data.id);
      }
    };
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      state.waiting.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const reload = useCallback(() => {
    const state = demo.current;
    state.ready = false;
    state.waiting.forEach((timer) => window.clearTimeout(timer));
    state.waiting.clear();
    // The visitor may have picked another theme inside the demo by now.
    const src = demoUrl(state.target, { keepTheme: state.seen });
    setFrame((f) => ({ src, visit: f.visit + 1 }));
  }, []);

  /** Sends the demo to a place, by message if it can take one. */
  const navigate = useCallback(
    (target: DemoTarget) => {
      const state = demo.current;
      const demoWindow = frameRef.current?.contentWindow;
      state.target = target;
      if (!state.ready || !demoWindow) return reload();
      const id = ++state.lastId;
      demoWindow.postMessage(
        { source: "foxomy-home", id, type: "navigate", ...target },
        DEMO_ORIGIN
      );
      state.waiting.set(id, window.setTimeout(reload, CONFIRM_MS));
    },
    [reload]
  );

  const want = useCallback(() => setWanted(true), []);

  const open = useCallback(
    (target: DemoTarget, from: CameFrom) => {
      setWanted(true);
      setCameFrom(from);
      navigate(target);
      // Bring the window's top below the navbar, unless it is in view already.
      windowRef.current?.focus({ preventScroll: true });
      windowRef.current?.scrollIntoView({
        block: "nearest",
        behavior: scrollBehavior(),
      });
    },
    [navigate]
  );

  const goBack = useCallback(() => {
    if (!cameFrom) return;
    cameFrom.element.focus({ preventScroll: true });
    cameFrom.element.scrollIntoView({
      block: "center",
      behavior: scrollBehavior(),
    });
    setCameFrom(null);
  }, [cameFrom]);

  const actions = useMemo(() => ({ canEmbed, open }), [canEmbed, open]);

  return (
    <ActionsContext.Provider value={actions}>
      <WindowContext.Provider
        value={{
          canEmbed,
          windowRef,
          frameRef,
          frame,
          wanted,
          want,
          cameFrom,
          goBack,
        }}
      >
        {children}
      </WindowContext.Provider>
    </ActionsContext.Provider>
  );
}

interface DemoLinkProps {
  to: DemoTarget;
  /** What it opens, for the "Back to ..." link under the demo. */
  name: string;
  className?: string;
  children: ReactNode;
}

/**
 * Link that opens something in the live demo on this page. It is a real link
 * to the demo: where the demo cannot be embedded, or with a modifier key
 * held, it opens in a new tab.
 */
export function DemoLink({ to, name, className, children }: DemoLinkProps) {
  const { canEmbed, open } = useRequired(ActionsContext);

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const newTab =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (!canEmbed || newTab) return;
    event.preventDefault();
    open(to, { name, element: event.currentTarget });
  };

  return (
    <a
      href={demoUrl(to)}
      target="_blank"
      rel="noopener"
      onClick={onClick}
      className={className}
    >
      {children}
    </a>
  );
}
