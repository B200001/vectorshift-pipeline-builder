# VectorShift Pipeline Builder

A visual pipeline editor built for the VectorShift Frontend Technical Assessment. Drag nodes onto a canvas, wire them together, and submit the graph to a FastAPI backend that validates structure and checks for cycles.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![React Flow](https://img.shields.io/badge/React_Flow-11-1a192b?logo=react&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-Python-009688?logo=fastapi&logoColor=white)

## Demo

1. Start the backend and frontend (see [Getting Started](#getting-started)).
2. Drag nodes from the toolbar onto the canvas.
3. Connect nodes by dragging from output handles to input handles.
4. Click **Submit Pipeline** to send the graph to the API and view node/edge counts plus a DAG verdict.

## Features

### Part 1 — Node Abstraction

All nodes share a single `BaseNode` shell (accent rail, header, delete button, declarative handles, body slot). New node types only define their fields and connection points — layout and chrome live in one place.

### Part 2 — Styling

Polished VectorShift-inspired UI with category-based color themes, grouped toolbar, custom node cards, and consistent spacing/typography across the canvas.

### Part 3 — Text Node Logic

The **Text** node:

- Auto-resizes width and height to fit content.
- Parses `{{ variable }}` placeholders from the text.
- Dynamically creates a labeled input handle on the left for each detected variable.
- Shows variable chips below the textarea for quick reference.

### Part 4 — Backend Integration

The **Submit Pipeline** button POSTs the current `nodes` and `edges` to `POST /pipelines/parse`. The backend returns:

| Field        | Description                          |
| ------------ | ------------------------------------ |
| `num_nodes`  | Number of nodes in the pipeline      |
| `num_edges`  | Number of edges in the pipeline      |
| `is_dag`     | Whether the graph is acyclic (no cycles) |

DAG detection uses Kahn's topological sort algorithm.

## Tech Stack

| Layer    | Technology                                      |
| -------- | ----------------------------------------------- |
| Frontend | React 18, Create React App, React Flow, Zustand |
| Backend  | Python 3, FastAPI, Pydantic, Uvicorn            |

## Project Structure

```
frontend_technical_assessment/
├── frontend/
│   ├── src/
│   │   ├── nodes/          # Node components + NODE_CATALOG registry
│   │   ├── css/            # Per-node and shared stylesheets
│   │   ├── App.js          # App shell (header, toolbar, canvas)
│   │   ├── ui.js           # React Flow canvas
│   │   ├── toolbar.js      # Draggable node palette
│   │   ├── submit.js       # Pipeline submission to backend
│   │   └── store.js        # Zustand state (nodes, edges, actions)
│   └── package.json
├── backend/
│   ├── main.py             # FastAPI app + DAG validation
│   └── requirements.txt
└── README.md
```

## Getting Started

### Prerequisites

- **Node.js** 16+ and npm
- **Python** 3.10+

### 1. Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

The API runs at [http://localhost:8000](http://localhost:8000).

- Health check: `GET /` → `{ "Ping": "Pong" }`
- Parse pipeline: `POST /pipelines/parse`

### 2. Frontend

In a separate terminal:

```bash
cd frontend
npm install
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000).

> Both servers must be running for pipeline submission to work. CORS is configured for `http://localhost:3000`.

## API Reference

### `POST /pipelines/parse`

**Request body:**

```json
{
  "nodes": [{ "id": "node-1", "type": "text", "position": { "x": 0, "y": 0 }, "data": {} }],
  "edges": [{ "id": "edge-1", "source": "node-1", "target": "node-2" }]
}
```

Extra fields on nodes and edges (React Flow metadata) are accepted via Pydantic `extra="allow"`.

**Response:**

```json
{
  "num_nodes": 2,
  "num_edges": 1,
  "is_dag": true
}
```

## Node Types

| Node         | Group        | Description                              |
| ------------ | ------------ | ---------------------------------------- |
| Input        | General      | Pipeline entry point                     |
| Output       | General      | Pipeline exit point                      |
| Text         | General      | Template text with `{{ variable }}` inputs |
| Note         | General      | Free-form annotation                   |
| LLM          | AI           | Large language model step                |
| Math         | Logic        | Arithmetic operation                     |
| Filter       | Logic        | Data filtering step                      |
| Conditional  | Logic        | Branching logic                          |
| API          | Integration  | External HTTP call                       |
| My Node      | Data         | Example custom node (assessment Part 1)  |

Add a new node by creating a component and registering one entry in `NODE_CATALOG` (`frontend/src/nodes/index.js`). The toolbar and React Flow `nodeTypes` map update automatically.

## Architecture Notes

- **`BaseNode`** — Shared visual shell and handle rendering for every node type.
- **`NODE_CATALOG`** — Single source of truth for toolbar entries and React Flow type mapping.
- **`useNodeField`** — Keeps field state in sync with the Zustand store so submitted payloads include live values.
- **`is_dag()`** — Kahn's algorithm; self-loops and disconnected cycles are correctly flagged as non-DAGs.

## Author

Bhuwan Jain — [GitHub](https://github.com/B200001)