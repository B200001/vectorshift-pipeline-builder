// BaseNode is the shared shell that draws the box, title, icon, and connection dots
import { BaseNode } from './BaseNode';
  // Multi-line text box control we drop inside the node
  import { TextAreaField } from './nodeFields';
  // Styles just for this node
  import '../css/noteNode.css';

  // The Note node. "id" is its unique name, "data" holds its saved text.
  // handles={[]} means it has no connection dots (it's just a sticky note).
  export const NoteNode = ({ id, data }) => (
    <BaseNode id={id} title="Note" category="text" variant="note-node" icon="note"
  handles={[]}>
      {/* Multi-line box for the note text (4 rows tall); shows placeholder if empty */}
      <TextAreaField nodeId={id} field="note" value={data?.note ||
  'Write a note…'} rows={4} />
    </BaseNode>
  );
