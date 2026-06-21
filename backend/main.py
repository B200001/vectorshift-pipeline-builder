"""VectorShift pipeline parser backend.

Exposes POST /pipelines/parse which accepts a pipeline (nodes + edges) and
returns its node/edge counts plus whether it forms a directed acyclic graph.
"""

from collections import deque
from typing import List

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict


# ---------------------------------------------------------------------------
# Request models
# extra="allow" lets the rich ReactFlow node/edge objects (position, data,
# type, etc.) pass through; we only declare the fields we actually need.
# ---------------------------------------------------------------------------
class NodeModel(BaseModel):
    model_config = ConfigDict(extra="allow")
    id: str


class EdgeModel(BaseModel):
    model_config = ConfigDict(extra="allow")
    source: str
    target: str


class PipelineModel(BaseModel):
    nodes: List[NodeModel]
    edges: List[EdgeModel]


app = FastAPI()

# CORS — without this the browser blocks the cross-origin request from the
# CRA dev server (localhost:3000) to this API (localhost:8000).
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def is_dag(nodes: List[NodeModel], edges: List[EdgeModel]) -> bool:
    """Return True if the graph is a directed acyclic graph (Kahn's algorithm).

    An empty pipeline is trivially a DAG. Self-loops (source == target) and
    disconnected cycles are correctly reported as non-DAGs because the nodes
    involved never reach in-degree 0 and so are never visited.
    """
    node_ids = {node.id for node in nodes}
    in_degree = {nid: 0 for nid in node_ids}
    adjacency = {nid: [] for nid in node_ids}

    for edge in edges:
        # Ignore edges that reference nodes not present in the pipeline.
        if edge.source in node_ids and edge.target in node_ids:
            adjacency[edge.source].append(edge.target)
            in_degree[edge.target] += 1

    # Start from every node with no incoming edges.
    queue = deque(nid for nid in node_ids if in_degree[nid] == 0)
    visited = 0

    while queue:
        current = queue.popleft()
        visited += 1
        for neighbor in adjacency[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    # If we couldn't visit every node, a cycle blocked the topological sort.
    return visited == len(node_ids)


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse")
def parse_pipeline(pipeline: PipelineModel):
    return {
        "num_nodes": len(pipeline.nodes),
        "num_edges": len(pipeline.edges),
        "is_dag": is_dag(pipeline.nodes, pipeline.edges),
    }
