  // "Position" tells React Flow which side a connection dot (handle) sits on
  import { Position } from 'reactflow';
  // BaseNode is the shared shell that draws the box, title, icon, and connection dots
  import { BaseNode } from './BaseNode';
  // Styles just for this node
  import '../css/conditionalNode.css';
  // The Conditional node. "id" is its unique name. It splits the flow in two directions.
  export const ConditionalNode = ({ id }) => {
    // The connection dots on the node:
    // - one "target" on the left to take the input
    // - two "source" dots on the right: one for "true", one for "false"
    // The "style" top % positions the true/false dots lower down the side
    const handles = [
      { type: 'target', position: Position.Left, id: `${id}-in`,
  label: 'in' },
      { type: 'source', position: Position.Right, id: `${id}-true`,
  label: 'true', style: { top: '33%' } },
      { type: 'source', position: Position.Right, id: `${id}-false`,
  label: 'false', style: { top: '66%' } },
    ];
    // Draw the node using the shared BaseNode shell
    return (
      <BaseNode id={id} title="Conditional" category="data" variant="conditional-node"
  icon="branch" handles={handles}>
        {/* Small helper text shown inside the node explaining what it does */}
        <p className="vs-node__hint">Routes the input to the true /
  false branch.</p>
      </BaseNode>
    );
  };
