"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Playground = dynamic(() => import("@/components/playground"), { ssr: false });

/** Loads the toy when the visitor gets close to it. */
export function PlaygroundMount() {
  const root = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setNear(true);
        watcher.disconnect();
      },
      { rootMargin: "600px" },
    );
    watcher.observe(element);
    return () => watcher.disconnect();
  }, []);

  return <div className="playground" ref={root}>{near && <Playground />}</div>;
}
