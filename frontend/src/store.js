// store.js
// This is the app's shared "memory" (state). Any component can read these values
// or call these functions to change them, and the screen updates automatically.

// "create" builds a Zustand store — a simple central place to keep shared state.
import { create } from "zustand";
import {
  addEdge,            // helper that adds a new connection between two nodes
  applyNodeChanges,   // helper that applies node updates (move, select, delete...)
  applyEdgeChanges,   // helper that applies edge updates
  MarkerType,         // lets us pick the arrowhead style on a connection
} from 'reactflow';

// useStore is a hook. Components call it to get the current state and the functions below.
// "set" updates the state; "get" reads the latest state.
export const useStore = create((set, get) => ({
  nodes: [],     // all the nodes (boxes) on the canvas
  edges: [],     // all the edges (lines connecting nodes)
  nodeIDs: {},   // remembers how many of each node type we've made, to build unique IDs

  // Build a unique ID for a new node, like "text-1", "text-2", etc.
  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };   // copy the counters so we don't mutate state directly
    if (newIDs[type] === undefined) {      // first time we've seen this type?
      newIDs[type] = 0;
    }
    newIDs[type] += 1;                     // bump the count for this type
    set({ nodeIDs: newIDs });              // save the updated counters
    return `${type}-${newIDs[type]}`;      // return the new unique ID
  },

  // Add one new node to the canvas (keep the old ones, append the new one).
  addNode: (node) => {
    set({
      nodes: [...get().nodes, node]
    });
  },

  // Called by ReactFlow whenever nodes change (dragged, selected, removed...).
  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  // Called by ReactFlow whenever edges change.
  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  // Called when the user draws a new connection between two node handles.
  onConnect: (connection) => {
    set({
      // Add the connection with a curved style, animation, and an arrowhead at the end.
      edges: addEdge({ ...connection, type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' } }, get().edges),
    });
  },

  // Update a single field inside one node's data (e.g. the text typed in a node).
  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      // Go through every node; only change the matching one, leave the rest as-is.
      nodes: get().nodes.map((node) =>
        node.id === nodeId
          ? {
            ...node, data: {                 // copy the node and its data...
              ...node.data, [fieldName]:      // ...then overwrite just this one field
                fieldValue
            }
          }
          : node
      ),
    });
  },

  // Delete a node and also remove any edges that were connected to it.
  removeNode: (nodeId) => {
    set({
      nodes: get().nodes.filter((node) => node.id !== nodeId),   // keep all nodes except this one
      edges: get().edges.filter(
        (edge) => edge.source !== nodeId && edge.target !== nodeId  // drop edges touching this node
      ),
    });
  },
}));
