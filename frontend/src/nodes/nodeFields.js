// React hooks: local state, and a stable (memoized) callback.
import { useState, useCallback } from 'react';
  // Global store so field edits are saved back into the node's data.
  import { useStore } from '../store';

  // Shared hook: snappy local state + persistence to the store on every change.
  // Returns [current value, onChange handler] so any field can reuse it.
  export const useNodeField = (nodeId, field, initialValue) => {
    // Grab the store action that writes a field's value onto a node.
    const updateNodeField = useStore((s) => s.updateNodeField);
    // Keep the value locally so typing feels instant.
    const [value, setValue] = useState(initialValue);

    // Called whenever the user changes the field.
    const onChange = useCallback(
      (e) => {
        // Accept either a DOM event (use e.target.value) or a raw value.
        const next = e && e.target ? e.target.value : e;
        // Update the on-screen value...
        setValue(next);
        // ...and save it into the global store for this node + field.
        updateNodeField(nodeId, field, next);
      },
      // Recreate only when the target node, field name, or store action changes.
      [nodeId, field, updateNodeField]
    );

    return [value, onChange];
  };

  // A single-line text input bound to a node field.
  export const TextInputField = ({ nodeId, field, label, value }) =>
  {
    // Wire this input up to the node's stored value (default to empty string).
    const [val, onChange] = useNodeField(nodeId, field, value ?? '');
    return (
      <label className="vs-field">
        {/* Show the label text only if one was provided. */}
        {label && <span className="vs-field__label">{label}</span>}
        <input className="vs-field__control" type="text" value={val}
  onChange={onChange} />
      </label>
    );
  };

  // A dropdown menu bound to a node field. `options` lists the choices.
  export const SelectField = ({ nodeId, field, label, value, options
  = [] }) => {
    // Figure out the first option's value, to use as a default selection.
    // Options can be plain strings or { value, label } objects.
    const first = typeof options[0] === 'string' ? options[0] :
  options[0]?.value;
    // Default to the passed value, else the first option, else empty.
    const [val, onChange] = useNodeField(nodeId, field, value ??
  first ?? '');
    return (
      <label className="vs-field">
        {label && <span className="vs-field__label">{label}</span>}
        <select className="vs-field__control" value={val}
  onChange={onChange}>
          {/* Render one <option> per choice. */}
          {options.map((opt) => {
            // Normalize a string option into a { value, label } object.
            const o = typeof opt === 'string' ? { value: opt, label:
  opt } : opt;
            return (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            );
          })}
        </select>
      </label>
    );
  };

  // A multi-line text box bound to a node field. `rows` sets its height.
  export const TextAreaField = ({ nodeId, field, label, value, rows =
  3 }) => {
    // Wire this textarea to the node's stored value (default to empty string).
    const [val, onChange] = useNodeField(nodeId, field, value ?? '');
    return (
      <label className="vs-field">
        {label && <span className="vs-field__label">{label}</span>}
        <textarea className="vs-field__control" rows={rows}
  value={val} onChange={onChange} />
      </label>
    );
  };