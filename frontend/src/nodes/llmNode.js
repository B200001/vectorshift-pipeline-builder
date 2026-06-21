 // Position gives us the named edges (Left, Right, etc.) for placing connection points.
 import { Position } from 'reactflow';
  // BaseNode is the shared card layout that every node renders inside of.
  import { BaseNode } from './BaseNode';
  // Styling for this node.
  import '../css/llmNode.css';
  // The LLM node takes a system message and a prompt, and produces a response.
  // `id` is the unique node id.
  export const LLMNode = ({ id }) => {
    // Connection points (handles) on the card edges.
    const handles = [
      // Input on the left for the "system" message (placed 1/3 down the left side).
      { type: 'target', position: Position.Left, id: `${id}-system`,
  label: 'system', style: { top: '33%' } },
      // Input on the left for the "prompt" (placed 2/3 down the left side).
      { type: 'target', position: Position.Left, id: `${id}-prompt`,
  label: 'prompt', style: { top: '66%' } },
      // Output on the right that carries the generated "response".
      { type: 'source', position: Position.Right, id:
  `${id}-response`, label: 'response' },
    ];
    return (
      // Render the shared card with a title, category, look (variant), icon, and our handles.
      <BaseNode id={id} title="LLM" category="llm" variant="llm-node" icon="llm"
  handles={handles}>
        {/* Short helper text shown inside the card. */}
        <p className="vs-node__hint">Generates a response from the
  system + prompt inputs.</p>
      </BaseNode>
    );
  };