import { useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
} from "reactflow";
import type { Node, Edge } from "reactflow";
import "reactflow/dist/style.css";

const initialNodes: Node[] = [
  {
    id: "1",
    position: { x: 100, y: 100 },
    data: { label: "API Service" },
  },
  {
    id: "2",
    position: { x: 400, y: 100 },
    data: { label: "Auth Service" },
  },
  {
    id: "3",
    position: { x: 250, y: 300 },
    data: { label: "Postgres DB" },
  },
];

const initialEdges: Edge[] = [
  { id: "e1-2", source: "1", target: "2" },
  { id: "e2-3", source: "2", target: "3" },
];

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* CANVAS */}
      <div style={{ flex: 1 }}>
        <h2 style={{ padding: 12 }}>App Graph Builder</h2>

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={(_, node) => setSelectedNode(node)}
          onPaneClick={() => setSelectedNode(null)}
          fitView
        >
          <Background variant={BackgroundVariant.Dots} gap={16} size={1} />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>

      {/* RIGHT PANEL */}
      <div
        style={{
          width: 280,
          padding: 16,
          borderLeft: "1px solid #ddd",
        }}
      >
        {selectedNode ? (
          <>
            <h3>Service Node Inspector</h3>
            <p>
              <strong>Name:</strong> {String(selectedNode.data.label)}
            </p>
          </>
        ) : (
          <>
            <h3>Application</h3>
            <p>supertokens-golang</p>
            <p>supertokens-java</p>
            <p>supertokens-python</p>
          </>
        )}
      </div>
    </div>
  );
}
