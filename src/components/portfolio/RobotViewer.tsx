"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import "@/components/robots/viewer.css";

/**
 * 3D viewer of the competition robots. The 3D code is large, so it is only
 * downloaded when the visitor gets close. `children` is shown until then,
 * and stays if the viewer cannot load.
 */
export default function RobotViewer({ children }: { children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"waiting" | "ready" | "failed">("waiting");

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    let removed = false;
    let dispose: (() => void) | undefined;

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        try {
          const { mountRobots } = await import("@/components/robots/viewer");
          if (removed) return;
          dispose = mountRobots(element, { assets: "/robots/" });
          setState("ready");
        } catch (error) {
          console.error("The 3D robot viewer could not load", error);
          if (!removed) setState("failed");
        }
      },
      { rootMargin: "800px" },
    );
    observer.observe(element);

    return () => {
      removed = true;
      observer.disconnect();
      dispose?.();
    };
  }, []);

  return (
    <div
      className={
        state === "failed" ? undefined : "min-h-[62rem] lg:min-h-[55rem]"
      }
    >
      <div ref={host} />
      {state !== "ready" && children}
    </div>
  );
}
