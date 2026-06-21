  // The little card you can drag onto the canvas to make a new node.
  import { DraggableNode } from './draggableNode';
  // The full list of every node type the app knows about.
  import { NODE_CATALOG } from './nodes';

  // The toolbar shown at the top: a row of draggable node cards, organized by group.
  export const PipelineToolbar = () => {
    // Take the flat catalog list and bucket the nodes by their "group" name.
    // Result looks like: { "Inputs": [...nodes], "Logic": [...nodes], ... }
    const groups = NODE_CATALOG.reduce((acc, n) => {
      // If we haven't seen this group yet, start a new empty array, then add the node.
      (acc[n.group] = acc[n.group] || []).push(n);
      return acc;
    }, {});

    return (
      <div className="vs-toolbar">
        {/* Loop over each group and render one section per group. */}
        {Object.entries(groups).map(([group, items]) => (
          <div key={group} className="vs-toolbar__group">
            {/* The group's heading text (e.g. "Inputs"). */}
            <div className="vs-toolbar__group-title">{group}</div>
            <div className="vs-toolbar__items">
              {/* Inside each group, render one draggable card per node. */}
              {items.map((n) => (
                <DraggableNode
                  key={n.type}
                  type={n.type}
                  label={n.label}
                  category={n.category}
                  icon={n.icon}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };