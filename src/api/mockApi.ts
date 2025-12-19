import type { Node, Edge } from "reactflow";

export type AppItem = {
  id: string;
  name: string;
};

const apps: AppItem[] = [
  { id: "app-1", name: "supertokens-golang" },
  { id: "app-2", name: "supertokens-java" },
  { id: "app-3", name: "supertokens-python" },
];

const graphs: Record<
  string,
  { nodes: Node[]; edges: Edge[] }
> = {
  "app-1": {
    nodes: [
      { id: "1", position: { x: 100, y: 100 }, data: { label: "API", load: 40 } },
      { id: "2", position: { x: 400, y: 100 }, data: { label: "Auth", load: 60 } },
    ],
    edges: [{ id: "e1-2", source: "1", target: "2" }],
  },
  "app-2": {
    nodes: [
      { id: "3", position: { x: 200, y: 150 }, data: { label: "Gateway", load: 30 } },
    ],
    edges: [],
  },
  "app-3": {
    nodes: [
      { id: "4", position: { x: 150, y: 200 }, data: { label: "Worker", load: 50 } },
    ],
    edges: [],
  },
};

const delay = (ms: number) =>
  new Promise((res) => setTimeout(res, ms));

export async function fetchApps() {
  await delay(600);
  return apps;
}

export async function fetchGraph(appId: string) {
  await delay(800);

  if (Math.random() < 0.1) {
    throw new Error("Failed to load graph");
  }

  return graphs[appId];
}
