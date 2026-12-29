"use client";
import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { useTheme } from "@/lib/theme-store";
import type { ThemeId } from "@/themes/registry";
import "./playground.css";

const Waiting = () => <div className="toy-waiting" />;

const TOYS: Record<ThemeId, ComponentType> = {
  titan: dynamic(() => import("./TitanToy"), { ssr: false, loading: Waiting }),
  note: dynamic(() => import("./NoteToy"), { ssr: false, loading: Waiting }),
  gate: dynamic(() => import("./GateToy"), { ssr: false, loading: Waiting }),
  sword: dynamic(() => import("./SwordToy"), { ssr: false, loading: Waiting }),
  ninja: dynamic(() => import("./NinjaToy"), { ssr: false, loading: Waiting }),
  saiyan: dynamic(() => import("./SaiyanToy"), { ssr: false, loading: Waiting }),
  element: dynamic(() => import("./ElementToy"), { ssr: false, loading: Waiting }),
  pirate: dynamic(() => import("./PirateToy"), { ssr: false, loading: Waiting }),
};

export default function Playground() {
  const theme = useTheme();
  const Toy = TOYS[theme];
  return (
    <div className="toy-root">
      <Toy key={theme} />
    </div>
  );
}
