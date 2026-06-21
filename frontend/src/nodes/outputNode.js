
  // Position gives us the named edges (Left, Right, etc.) for placing connection points.
  import { Position } from 'reactflow';
  // BaseNode is the shared card layout that every node renders inside of.
  import { BaseNode } from './BaseNode';
  // Ready-made form controls: a text box and a dropdown.
  import { TextInputField, SelectField } from './nodeFields';
  // Styling for this node.
  import '../css/outputNode.css';

  // The Output node receives a value from the pipeline and shows it as a result.
  // `id` is the unique node id; `data` holds the saved field values.
  export const OutputNode = ({ id, data }) => {
    // One "target" handle on the left side, because an output node takes a value in.
    const handles = [{ type: 'target', position: Position.Left, id:
  `${id}-value` }];
    return (
      // Render the shared card with a title, category, look (variant), icon, and our handles.
      <BaseNode id={id} title="Output" category="io" variant="output-node" icon="output" handles={handles}>
        {/* Text box for naming this output. Falls back to a default name built from the id. */}
        <TextInputField
          nodeId={id}
          field="outputName"
          label="Name"
          value={data?.outputName || id.replace('customOutput-',
  'output_')}
        />
        {/* Dropdown to pick the output type. Defaults to 'Text'. */}
        <SelectField
          nodeId={id}
          field="outputType"
          label="Type"
          value={data?.outputType || 'Text'}
          options={['Text', 'Image']}
        />
      </BaseNode>
    );
  };
