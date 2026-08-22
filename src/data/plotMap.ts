// Clickable hotspots mapped onto the approved layout image (1501 x 1047 px).
// Coordinates are stored in image pixels and rendered as percentages so the
// overlay stays aligned at every screen size.

export const MAP_W = 1501;
export const MAP_H = 1047;

export type Hotspot = {
  id: string;
  label: string;
  phase: 1 | 2;
  facing: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: "plot" | "commercial";
};

type Group = {
  plots: string[];
  phase: 1 | 2;
  facing: string;
  dir: "row" | "col";
  box: [number, number, number, number]; // x1, y1, x2, y2
  kind?: "plot" | "commercial";
};

const groups: Group[] = [
  // --- Phase 1 (green) ---
  { plots: ["COMMERCIAL-1", "COMMERCIAL-2", "COMMERCIAL-3"], phase: 1, facing: "West", dir: "col", box: [186, 298, 337, 652], kind: "commercial" },
  { plots: ["29","30","31","32","33","34","35","36","37","38","39","40","41"], phase: 1, facing: "South", dir: "row", box: [345, 300, 910, 390] },
  { plots: ["28","27","26","1"], phase: 1, facing: "West", dir: "col", box: [410, 462, 478, 655] },
  { plots: ["25","24","23","22","21","20","19","18","17","16"], phase: 1, facing: "North", dir: "row", box: [505, 460, 903, 556] },
  { plots: ["2","3","4","5","6","7","8","9","10","11"], phase: 1, facing: "South", dir: "row", box: [505, 556, 903, 655] },
  { plots: ["15","14","13","12"], phase: 1, facing: "East", dir: "col", box: [903, 460, 950, 655] },
  { plots: ["13","14","15","16","17","18","42","43","44","45","46","47","48"], phase: 1, facing: "West", dir: "col", box: [1030, 196, 1120, 655] },
  { plots: ["12","11","10","9","8","7","6","5","4","3","2","1"], phase: 1, facing: "East", dir: "col", box: [1122, 196, 1215, 655] },

  // --- Phase 2 (yellow) ---
  { plots: ["24","25","26","27","28","29"], phase: 2, facing: "South", dir: "row", box: [1023, 78, 1416, 142] },
  { plots: ["30","31","33","34","35","36","37","38","39","40","41","42"], phase: 2, facing: "East", dir: "col", box: [1297, 200, 1385, 655] },
  { plots: ["42","43","44","45","46","47"], phase: 2, facing: "North", dir: "row", box: [1088, 730, 1416, 782] },
  { plots: ["67","66","65","64","63","62","61"], phase: 2, facing: "West", dir: "col", box: [950, 728, 1030, 1012] },
  { plots: ["53","52","51","50","49","48"], phase: 2, facing: "North", dir: "row", box: [1088, 838, 1416, 888] },
  { plots: ["54","55","56","57","58","59"], phase: 2, facing: "South", dir: "row", box: [1088, 888, 1416, 938] },
  { plots: ["60","68","69","70"], phase: 2, facing: "North", dir: "row", box: [1088, 990, 1350, 1038] },
];

export const hotspots: Hotspot[] = groups.flatMap((g, gi) => {
  const [x1, y1, x2, y2] = g.box;
  const n = g.plots.length;
  return g.plots.map((plot, i) => {
    const isRow = g.dir === "row";
    const step = isRow ? (x2 - x1) / n : (y2 - y1) / n;
    return {
      id: `g${gi}-${i}`,
      label: plot,
      phase: g.phase,
      facing: g.facing,
      kind: g.kind ?? "plot",
      x: isRow ? x1 + i * step : x1,
      y: isRow ? y1 : y1 + i * step,
      w: isRow ? step : x2 - x1,
      h: isRow ? y2 - y1 : step,
    } satisfies Hotspot;
  });
});
