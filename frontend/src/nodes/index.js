// Bring in every node component. Each one renders itself by wrapping <BaseNode>.
import { InputNode } from './inputNode';
import { OutputNode } from './outputNode';
import { LLMNode } from './llmNode';
import { TextNode } from './textNode';
import { MathNode } from './mathNode';
import { FilterNode } from './filterNode';
import { ConditionalNode } from './conditionalNode';
import { ApiNode } from './apiNode';
import { NoteNode } from './noteNode';
import { MyNode } from './myNode';


// THE MENU: one entry per node type. The toolbar reads this to draw buttons.
// To add a new node, add ONE object here — nothing else needs to change.
// Each entry's fields:
//   type      - unique key ReactFlow uses to pick the component
//   label     - text shown on the toolbar button
//   category  - color theme group
//   icon      - which icon to show
//   group     - which toolbar section it's filed under
//   component - the actual component to render
export const NODE_CATALOG = [
    {
        type: 'customInput', label: 'Input', category: 'io',
        icon: 'input', group: 'General', component: InputNode
    },
    { type: "myNode", label: "My dummy", category: "data", icon: "api", group: "Data", component: MyNode },
    {
        type: 'customOutput', label: 'Output', category: 'io',
        icon: 'output', group: 'General', component: OutputNode
    },
    {
        type: 'text', label: 'Text', category: 'text',
        icon: 'text', group: 'General', component: TextNode
    },
    {
        type: 'note', label: 'Note', category: 'text',
        icon: 'note', group: 'General', component: NoteNode
    },
    {
        type: 'llm', label: 'LLM', category: 'llm',
        icon: 'llm', group: 'AI', component: LLMNode
    },
    {
        type: 'math', label: 'Math', category: 'data',
        icon: 'math', group: 'Logic', component: MathNode
    },
    {
        type: 'filter', label: 'Filter', category: 'data',
        icon: 'filter', group: 'Logic', component: FilterNode
    },
    {
        type: 'conditional', label: 'Conditional', category: 'data',
        icon: 'branch', group: 'Logic', component:
            ConditionalNode
    },
    {
        type: 'api', label: 'API', category:
            'integration', icon: 'api', group: 'Integration', component:
            ApiNode
    },
];
// Auto-build the { type -> component } map ReactFlow needs, e.g.
// { customInput: InputNode, text: TextNode, ... }. Derived from the catalog
// above so the menu and the render map can never fall out of sync.
export const nodeTypes = Object.fromEntries(NODE_CATALOG.map((n) =>
    [n.type, n.component]));
