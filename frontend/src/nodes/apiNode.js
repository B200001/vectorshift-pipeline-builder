  // "Position" tells React Flow which side a connection dot (handle) sits on (Left, Right, etc.)
  import { Position } from 'reactflow';
  // BaseNode is the shared shell that draws the box, title, icon, and connection dots
  import { BaseNode } from './BaseNode';
  // Ready-made input controls we drop inside the node (dropdown, single-line, multi-line)
  import { SelectField, TextInputField, TextAreaField } from
  './nodeFields';
  // Styles just for this node
  import '../css/apiNode.css';

  // The API Request node. "id" is its unique name, "data" holds its saved field values.
  export const ApiNode = ({ id, data }) => {
    // The connection dots on the node:
    // - a "target" on the left to receive the request body
    // - a "source" on the right to send out the response
    const handles = [
      { type: 'target', position: Position.Left, id: `${id}-body`, label: 'body' },
      { type: 'source', position: Position.Right, id: `${id}-response`, label: 'response' },
    ];
    // Draw the node using the shared BaseNode shell
    return (
      <BaseNode id={id} title="API Request" category="integration" variant="api-node"
  icon="api" handles={handles}>
        {/* Dropdown to pick the HTTP method; defaults to GET if none saved yet */}
        <SelectField
          nodeId={id}
          field="method"
          label="Method"
          value={data?.method || 'GET'}
          options={['GET', 'POST', 'PUT', 'DELETE']}
        />
        {/* Text box for the request URL; starts with "https://" as a hint */}
        <TextInputField nodeId={id} field="url" label="URL"
  value={data?.url || 'https://'} />
        {/* Multi-line box for request headers (3 rows tall) */}
        <TextAreaField nodeId={id} field="headers" label="Headers"
  value={data?.headers || ''} rows={3} />
      </BaseNode>
    );
  };
