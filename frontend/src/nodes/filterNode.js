  // "Position" tells React Flow which side a connection dot (handle) sits on
  import { Position } from 'reactflow';
  // BaseNode is the shared shell that draws the box, title, icon, and connection dots
  import { BaseNode } from './BaseNode';
  // Input controls we drop inside the node (dropdown and single-line text box)
  import { SelectField, TextInputField } from './nodeFields';
  // Styles just for this node
  import '../css/filterNode.css';

  // The Filter node. "id" is its unique name, "data" holds its saved field values.
  export const FilterNode = ({ id, data }) => {
    // The connection dots: one "target" in on the left, one "source" out on the right
    const handles = [
      { type: 'target', position: Position.Left, id: `${id}-in`,
  label: 'in' },
      { type: 'source', position: Position.Right, id: `${id}-out`,
  label: 'out' },
    ];
    // Draw the node using the shared BaseNode shell
    return (
      <BaseNode id={id} title="Filter" category="data" variant="filter-node" icon="filter" handles={handles}>
        {/* Dropdown to pick how to compare; defaults to "equals" if nothing saved.
            Each option has a "value" (used by code) and a "label" (shown to the user). */}
        <SelectField
          nodeId={id}
          field="condition"
          label="Condition"
          value={data?.condition || 'equals'}
          options={[
            { value: 'equals', label: '== equals' },
            { value: 'not_equals', label: '!= not equals' },
            { value: 'gt', label: '> greater than' },
            { value: 'lt', label: '< less than' },
            { value: 'contains', label: 'contains' },
          ]}
        />
        {/* Text box for the value to compare against */}
        <TextInputField nodeId={id} field="value" label="Value"
  value={data?.value || ''} />
      </BaseNode>
    );
  };
