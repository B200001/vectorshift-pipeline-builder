import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";
import { TextInputField } from "./nodeFields";

export const MyNode = ({ id }) => {
  const handles = [
    { type: "target", position: Position.Left, id: `${id}-in`, label: "in" },
    { type: "source", position: Position.Right, id: `${id}-out`, label: "out" },
  ];

  return (
    <BaseNode id={id} title="My Node" category="data" icon="api" handles={handles}>
      <TextInputField nodeId={id} fieldName="value" label="Value" />
    </BaseNode>
  );
};