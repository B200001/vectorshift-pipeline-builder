// textNode.js
// A Text node built on top of BaseNode that (1) auto-resizes to its content
// and (2) exposes a left-side input Handle for every {{ variable }} it mentions.

import { useEffect, useMemo, useRef } from 'react';
import { Position, useUpdateNodeInternals } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useNodeField } from './nodeFields';
import '../css/textNode.css';

// {{ name }} where `name` is a valid JS identifier; surrounding whitespace ok.
const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

// Unique variable names, in first-seen order.
const parseVariables = (text) => {
  const found = new Set();
  let match;
  VARIABLE_REGEX.lastIndex = 0; // module-scoped /g regex — reset before reuse
  while ((match = VARIABLE_REGEX.exec(text)) !== null) {
    found.add(match[1]);
  }
  return [...found];
};

// Card width heuristic (px), clamped so the node never gets too narrow/wide.
const CHAR_WIDTH = 7.2; // approx px per character at our 12px mono font
const H_CHROME = 44;    // rail + horizontal padding around the textarea
const MIN_WIDTH = 220;
const MAX_WIDTH = 460;

export const TextNode = ({ id, data }) => {
  // useNodeField keeps snappy local state AND persists to the store, so the
  // submitted pipeline payload carries the real text value.
  const [text, onChange] = useNodeField(id, 'text', data?.text ?? '{{ input }}');

  const textareaRef = useRef(null);
  const updateNodeInternals = useUpdateNodeInternals();

  const variables = useMemo(() => parseVariables(text), [text]);
  // Stable primitive key so the re-measure effect runs only when the set changes.
  const variableKey = variables.join('|');

  // 1a. Auto-grow height: reset to 'auto' so it can shrink, then match content.
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  // 1b. Width derived from the longest line, clamped between MIN/MAX.
  const width = useMemo(() => {
    const longest = text.split('\n').reduce((max, line) => Math.max(max, line.length), 0);
    return Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, longest * CHAR_WIDTH + H_CHROME));
  }, [text]);

  // 3. Critical: tell ReactFlow to re-measure handle positions whenever the
  // variable set (and thus the handle layout) changes.
  useEffect(() => {
    updateNodeInternals(id);
  }, [id, variableKey, updateNodeInternals]);

  // 2. One labelled target handle per variable (evenly stacked down the left
  // edge) plus the single output handle on the right.
  const handles = [
    ...variables.map((name, i) => ({
      type: 'target',
      position: Position.Left,
      id: `${id}-${name}`,
      label: name,
      style: { top: `${((i + 1) * 100) / (variables.length + 1)}%` },
    })),
    { type: 'source', position: Position.Right, id: `${id}-output` },
  ];

  return (
    <BaseNode id={id} title="Text" category="text" variant="text-node" icon="text" handles={handles} style={{ width }}>
      <label className="vs-field">
        <span className="vs-field__label">Text</span>
        <textarea
          ref={textareaRef}
          className="vs-field__control text-node__input"
          value={text}
          onChange={onChange}
          placeholder="Type text, use {{ variable }} for inputs…"
        />
      </label>

      {/* Detected variables, mirrored by the input handles on the left edge. */}
      {variables.length > 0 && (
        <div className="text-node__chips" aria-label="Detected input variables">
          {variables.map((name) => (
            <span key={name} className="text-node__chip">{name}</span>
          ))}
        </div>
      )}
    </BaseNode>
  );
};
