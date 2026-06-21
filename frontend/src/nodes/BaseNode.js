// BaseNode.js
// The single shared "chrome" for every node: rail accent, header with icon +
// title + delete button, a body slot for fields, and declarative Handles.
// New nodes only describe their handles/fields — the layout lives here once.

// Handle = the connection dot; Position = where it sits (Left/Right/Top/Bottom).
import { Handle, Position } from 'reactflow';
// Global state — we only need the "delete a node" action from it here.
import { useStore } from '../store';
// Renders the right SVG icon given a name like "text" or "llm".
import { NodeIcon } from './icons';
import '../css/nodeBase.css'; // shared card chrome (header, body, fields, handles)

// `variant` is the node's own root class (e.g. "text-node"), letting each node
// be restyled in isolation from its dedicated file in src/css/.
// Each node passes: id, title, category (color theme), variant (extra class),
// icon, handles (the dots to draw), style (e.g. width), and children (its fields).
export const BaseNode = ({ id, title, category, variant, icon, handles = [], style, children }) => {
  // Grab the store's delete action so the ✕ button can remove THIS node.
  const removeNode = useStore((s) => s.removeNode);

  return (
    // Outer card: base class + category theme + optional per-node variant class.
    <div className={`vs-node vs-node--${category}${variant ? ` ${variant}` : ''}`} style={style}>
      {/* Colored accent stripe down the side of the card. */}
      <div className="vs-node__rail" />

      {/* Header row: icon, title, delete button. */}
      <div className="vs-node__header">
        {/* Icon on the left of the header. */}
        <span className="vs-node__icon">
          <NodeIcon name={icon} size={16} />
        </span>
        {/* The node's title text. */}
        <span className="vs-node__title">{title}</span>
        {/* ✕ button — clicking it deletes this node by its id. */}
        <button
          className="vs-node__delete"
          onClick={() => removeNode(id)}
          title="Delete node"       // tooltip on hover
          aria-label="Delete node"  // label for screen readers
        >
          ×
        </button>
      </div>

      {/* Body slot — whatever fields the node passed in show up here. */}
      <div className="vs-node__body">{children}</div>

      {/* Draw one connection dot (and optional label) for every handle requested. */}
      {handles.map((h) => {
        // Where the label sits vertically; default to the middle (50%).
        const top = h.style?.top ?? '50%';
        // Is this dot on the LEFT edge? Decides which side the label hugs.
        const isLeft = h.position === Position.Left;
        return (
          // key = unique id so React can track each item in the list.
          <div key={h.id}>
            {/* The actual connection dot. */}
            <Handle
              type={h.type}          // "target" (input) or "source" (output)
              position={h.position}  // Left / Right / etc.
              id={h.id}              // unique id used when wiring edges
              className="vs-handle"
              style={h.style}        // optional positioning (e.g. top: 30%)
            />
            {/* If the handle has a label, render it next to the dot. */}
            {h.label && (
              <span
                // Class flips left/right so the label sits on the correct side.
                className={`vs-handle__label vs-handle__label--${isLeft ? 'left' : 'right'}`}
                style={{ top }} // line the label up with the dot vertically
              >
                {h.label}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};
