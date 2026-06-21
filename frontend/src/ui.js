// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

// React hooks: state, a reference to a DOM element, and a memoized callback.
import { useState, useRef, useCallback } from 'react';
// ReactFlow is the library that draws the node canvas, plus some built-in widgets.
import ReactFlow, { Controls, Background, BackgroundVariant, MiniMap } from 'reactflow';
// Our shared global state (the list of nodes/edges and helpers to change them).
import { useStore } from './store';
// Helper that lets the store only re-render when picked values actually change.
import { shallow } from 'zustand/shallow';
// Map of node "type" -> the React component that draws that node.
import { nodeTypes } from './nodes';

// ReactFlow's own CSS (needed for the canvas to look right).
import 'reactflow/dist/style.css';

// How big each snap-to grid square is, in pixels.
const gridSize = 20;
// Hides the "ReactFlow" branding watermark in the corner.
const proOptions = { hideAttribution: true };

// Picks just the pieces of the global store this component needs.
const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

// The main canvas where users build their pipeline by dragging nodes.
export const PipelineUI = () => {
    // A handle to the wrapper <div> so we can measure where it sits on screen.
    const reactFlowWrapper = useRef(null);
    // Stores the ReactFlow instance once it's ready (used to convert screen coords).
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    // Pull the data and action functions we need out of the global store.
    const {
      nodes,
      edges,
      getNodeID,
      addNode,
      onNodesChange,
      onEdgesChange,
      onConnect
    } = useStore(selector, shallow);

    // Builds the starting data object stored on a brand-new node.
    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      return nodeData;
    }

    // Runs when a dragged toolbar card is dropped onto the canvas.
    const onDrop = useCallback(
        (event) => {
          // Stop the browser's default drop behavior (like opening the data).
          event.preventDefault();

          // Find the canvas's position/size on screen.
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          // Only continue if the drop carried our node data.
          if (event?.dataTransfer?.getData('application/reactflow')) {
            // Read the dragged node info back out (it was stored as JSON text).
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;

            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }

            // Convert the mouse drop point into the canvas's own coordinate system.
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            // Make a unique ID for this node, then build the full node object.
            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };

            // Add the new node into the global store so it shows on the canvas.
            addNode(newNode);
          }
        },
        // Rebuild this function only if one of these dependencies changes.
        [reactFlowInstance, getNodeID, addNode]
    );

    // Runs while something is dragged over the canvas; allows dropping here.
    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        // The canvas wrapper; the ref lets us measure it during drops.
        <div ref={reactFlowWrapper} className="vs-canvas">
            <ReactFlow
                nodes={nodes}                          // current nodes to draw
                edges={edges}                          // current connections between nodes
                onNodesChange={onNodesChange}          // called when nodes move/select/delete
                onEdgesChange={onEdgesChange}          // called when edges change
                onConnect={onConnect}                  // called when user links two nodes
                onDrop={onDrop}                        // our handler for dropping a new node
                onDragOver={onDragOver}                // lets the canvas accept drags
                onInit={setReactFlowInstance}          // saves the instance once ready
                nodeTypes={nodeTypes}                  // tells ReactFlow how to draw each type
                proOptions={proOptions}                // hides the watermark
                snapGrid={[gridSize, gridSize]}        // nodes snap to this grid
                connectionLineType='smoothstep'        // curved style for connection lines
                fitView                                // zoom to fit all nodes on load
                fitViewOptions={{ padding: 0.2 }}      // leave a little space around the edges
            >
                {/* The dotted background pattern behind the nodes. */}
                <Background variant={BackgroundVariant.Dots} gap={gridSize} size={1.4} />
                {/* Zoom in/out and fit-view buttons. */}
                <Controls />
                {/* Small overview map you can pan and zoom. */}
                <MiniMap pannable zoomable />
            </ReactFlow>
        </div>
    )
}
