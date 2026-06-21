// App.js
// Full-height app shell: header (brand + submit) → palette → canvas.
// Everything lives inside a ReactFlowProvider so any component can use the
// ReactFlow store/hooks (the Submit button and canvas both need it).

// ReactFlowProvider gives every child component access to the ReactFlow data (nodes, edges, etc.)
import { ReactFlowProvider } from 'reactflow';
// The toolbar/palette where you drag nodes from
import { PipelineToolbar } from './toolbar';
// The main canvas where nodes and connections are drawn
import { PipelineUI } from './ui';
// The button that sends the pipeline to the backend
import { SubmitButton } from './submit';

// Inline brand mark — two interlocking "shift" chevrons on a brand gradient.
// This is a small reusable component that just draws the logo as an SVG image.
const BrandMark = () => (
  <svg className="vs-brand__mark" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
    <defs>
      <linearGradient id="vs-brand-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#6366f1" />
        <stop offset="100%" stopColor="#a855f7" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="22" height="22" rx="6" fill="url(#vs-brand-grad)" />
    <path d="M7 8l4 4-4 4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13 8l4 4-4 4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
  </svg>
);

// App is the top-level component that lays out the whole screen.
function App() {
  return (
    // Wrap everything in the provider so child components can read/update the flow data.
    <ReactFlowProvider>
      <div className="vs-app">
        {/* Top bar: logo/brand on the left, submit button on the right */}
        <header className="vs-header">
          <div className="vs-brand">
            <BrandMark />
            <span className="vs-brand__word">VectorShift</span>
            <span className="vs-brand__sub">Pipeline Builder</span>
          </div>
          <SubmitButton />
        </header>

        {/* The palette of draggable nodes */}
        <PipelineToolbar />
        {/* The canvas area where the pipeline is built */}
        <PipelineUI />
      </div>
    </ReactFlowProvider>
  );
}

export default App;
