import fs from "node:fs";
import path from "node:path";
import { Hero } from "@/components/hero/Hero";
import { TwoAxes } from "@/components/sections/TwoAxes";
import { Headline } from "@/components/sections/Headline";
import {
  ResultsTabs,
  type ControlBRow,
  type SeparationRow,
  type SingleScoreRow,
} from "@/components/sections/ResultsTabs";
import { Diagnosis } from "@/components/sections/Diagnosis";
import { Method } from "@/components/sections/Method";
import { RouterExplorer } from "@/components/explorer/RouterExplorer";
import { Limitations } from "@/components/sections/Limitations";
import { Reproduce } from "@/components/sections/Reproduce";
import { TeamSection } from "@/components/sections/TeamSection";
import type { RoutingRow } from "@/components/viz/Heatmap";
import { renderEquations } from "@/lib/equations";

function loadJSON<T>(relPath: string): T {
  const full = path.join(process.cwd(), "public", "data", relPath);
  return JSON.parse(fs.readFileSync(full, "utf8")) as T;
}

export default function HomePage() {
  const routing = loadJSON<{ rows: RoutingRow[] }>("routing.json");
  const controlB = loadJSON<ControlBRow[]>("control_b.json");
  const separation = loadJSON<SeparationRow[]>("separation.json");
  const singleScore = loadJSON<SingleScoreRow[]>("single_score.json");
  const equations = renderEquations();

  return (
    <>
      <Hero />
      <TwoAxes />
      <Headline />
      <ResultsTabs
        singleScore={singleScore}
        separation={separation}
        controlB={controlB}
        routingRows={routing.rows}
      />
      <Diagnosis />
      <Method equations={equations} />
      <RouterExplorer />
      <Limitations />
      <Reproduce />
      <TeamSection />
    </>
  );
}
