// draggableNode.js

// Small SVG icon component used inside each card.
import { NodeIcon } from './nodes/icons';

// One draggable card in the toolbar. Dragging it onto the canvas creates a node.
// Props: type = node type id, label = text shown, category = style class, icon = which icon.
export const DraggableNode = ({ type, label, category = 'io', icon = 'note' }) => {
  // Runs the moment the user starts dragging this card.
  const onDragStart = (event, nodeType) => {
    // Package up which node type this is, to read back later when it's dropped.
    const appData = { nodeType };
    // Show a "grabbing" cursor while dragging.
    event.target.style.cursor = 'grabbing';
    // Attach the node info to the drag event as JSON text.
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    // Tell the browser this is a "move" style drag.
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      // Base style plus a category-specific style (e.g. vs-node--llm).
      className={`vs-draggable vs-node--${category}`}
      // Start the drag, passing along this card's node type.
      onDragStart={(event) => onDragStart(event, type)}
      // When the drag ends, return the cursor to the normal "grab" hand.
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      // Makes this element actually draggable.
      draggable
    >
      {/* The icon on the left of the card. */}
      <span className="vs-draggable__icon">
        <NodeIcon name={icon} size={18} />
      </span>
      {/* The text label of the card. */}
      <span className="vs-draggable__label">{label}</span>
    </div>
  );
};
