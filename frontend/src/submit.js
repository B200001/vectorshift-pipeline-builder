// submit.js
// Sends the current pipeline (nodes + edges) to the backend's /pipelines/parse
// endpoint and reports the result (node/edge counts + DAG verdict) via alert.

// useState lets a component remember a value between renders (here: are we loading?).
import { useState } from 'react';
// "shallow" compares objects field-by-field so we only re-render when nodes/edges actually change.
import { shallow } from 'zustand/shallow';
// Our shared state store.
import { useStore } from './store';

// The backend address we POST the pipeline to.
const PARSE_URL = 'http://localhost:8000/pipelines/parse';

// Picks just the pieces of state this component cares about (nodes and edges).
const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

export const SubmitButton = () => {
  // Grab the current nodes and edges from the store.
  const { nodes, edges } = useStore(selector, shallow);
  // Tracks whether a request is currently in progress (to show a spinner / disable the button).
  const [isLoading, setIsLoading] = useState(false);

  // Runs when the button is clicked.
  const handleSubmit = async () => {
    setIsLoading(true);   // flip on the loading state
    try {
      // Send the pipeline to the backend as JSON and wait for the reply.
      const response = await fetch(PARSE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),   // turn the data into a JSON string
      });

      // If the server returned an error status (like 500), treat it as a failure.
      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      // Read the JSON reply and pull out the three values we expect.
      const { num_nodes, num_edges, is_dag } = await response.json();
      // Build a friendly message about whether the pipeline is a valid DAG (no loops).
      const verdict = is_dag
        ? '✅ This pipeline is a valid DAG (no cycles).'
        : '⚠️ This pipeline is NOT a DAG — it contains a cycle.';

      // Show the results in a popup.
      alert(
        `Pipeline submitted!\n\n` +
          `• Nodes: ${num_nodes}\n` +
          `• Edges: ${num_edges}\n\n` +
          `${verdict}`
      );
    } catch (err) {
      // We land here if the fetch failed or the server returned an error.
      // Most common cause is the backend not running / unreachable.
      alert(
        `Couldn't reach the pipeline service.\n\n` +
          `${err.message}\n\n` +
          `Make sure the backend is running:\n` +
          `  cd backend && uvicorn main:app --reload`
      );
    } finally {
      // Always runs (success or failure): turn the loading state back off.
      setIsLoading(false);
    }
  };

  // True when there are no nodes yet — we don't allow submitting an empty pipeline.
  const isEmpty = nodes.length === 0;

  return (
    <button
      type="button"
      // Add a loading style class while a request is running.
      className={`vs-submit${isLoading ? ' vs-submit--loading' : ''}`}
      onClick={handleSubmit}
      // Disable the button while loading or when there's nothing to submit.
      disabled={isLoading || isEmpty}
      // Hover tooltip text changes depending on whether the canvas is empty.
      title={isEmpty ? 'Add at least one node to submit' : 'Submit pipeline'}
    >
      {/* Spinner shown via CSS when loading */}
      <span className="vs-submit__spinner" aria-hidden="true" />
      {/* Button text switches while a request is in flight */}
      <span className="vs-submit__label">{isLoading ? 'Running…' : 'Submit Pipeline'}</span>
    </button>
  );
};
