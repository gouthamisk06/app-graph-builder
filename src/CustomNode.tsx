import { Handle, Position } from 'reactflow';

export default function CustomNode({ data }: any) {
  return (
    <div
      style={{
        padding: 10,
        border: '2px solid black',
        borderRadius: 6,
        background: 'white',
        minWidth: 120,
        textAlign: 'center',
      }}
    >
      <Handle type="target" position={Position.Top} />
      {data.label}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
