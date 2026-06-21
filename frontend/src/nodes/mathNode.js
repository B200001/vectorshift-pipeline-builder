  // "Position" tells React Flow which side a connection dot (handle) sits on
  import { Position } from 'reactflow';
  // BaseNode is the shared shell that draws the box, title, icon, and connection dots
  import { BaseNode } from './BaseNode';
  // Dropdown control we drop inside the node
  import { SelectField } from './nodeFields';
  // Styles just for this node
  import '../css/mathNode.css';

  // The Math node. "id" is its unique name, "data" holds its saved field values.
  export const MathNode = ({ id, data }) => {
    // The connection dots:
    // - two "target" inputs on the left: "a" and "b" (the two numbers)
    // - one "source" output on the right: the result
    // The "style" top % stacks the two inputs at different heights
    const handles = [
      { type: 'target', position: Position.Left, id: `${id}-a`, label: 'a', style: { top: '33%' } },
      { type: 'target', position: Position.Left, id: `${id}-b`, label: 'b', style: { top: '66%' } },
      { type: 'source', position: Position.Right, id: `${id}-result`, label: 'result' },
    ];
    // Draw the node using the shared BaseNode shell
    return (
      <BaseNode id={id} title="Math" category="data" variant="math-node" icon="math"
  handles={handles}>
        {/* Dropdown to pick the math operation; defaults to "add" if nothing saved.
            Each option has a "value" (used by code) and a "label" (shown to the user). */}
        <SelectField
          nodeId={id}
          field="operation"
          label="Operation"
          value={data?.operation || 'add'}
          options={[
            { value: 'add', label: 'Add (+)' },
            { value: 'subtract', label: 'Subtract (−)' },
            { value: 'multiply', label: 'Multiply (×)' },
            { value: 'divide', label: 'Divide (÷)' },
          ]}
        />
      </BaseNode>
    );
  };
