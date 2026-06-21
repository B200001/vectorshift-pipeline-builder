// Position gives us the named edges (Left, Right, etc.) for placing connection points.
import { Position } from 'reactflow';
// BaseNode is the shared card layout that every node renders inside of.
import { BaseNode } from './BaseNode';
// Ready-made form controls: a text box and a dropdown.
import { TextInputField, SelectField } from './nodeFields';
// Styling for this node.
import '../css/inputNode.css';

// The Input node lets the user feed a value into the pipeline.
// `id` is the unique node id; `data` holds the saved field values.
export const InputNode = ({ id, data }) => {
  // Connection points (handles). One "source" handle on the right side,
  // because an input node sends a value out to other nodes.
  const handles = [{
    type: 'source', position: Position.Right, id:
      `${id}-value`
  }];
  return (
      // Render the shared card with a title, category, look (variant), icon, and our handles.
      <BaseNode id={id} title="Input" category="io" variant="input-node" icon="input" handles={handles}>
        {/* Text box for naming this input. Falls back to a default name built from the id. */}
        <TextInputField
          nodeId={id}
          field="inputName"
          label="Name"
          value={data?.inputName || id.replace('customInput-', 'input_')} />
        {/* Dropdown to pick the input type. Defaults to 'Text'. */}
        <SelectField
          nodeId={id}
          field="inputType"
          label="Type"
          value={data?.inputType || 'Text'}
          options={['Text', 'File']}
        />
      </BaseNode >
    );
  };