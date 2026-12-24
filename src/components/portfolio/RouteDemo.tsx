"use client";

import { useState } from "react";
import { shortestRoute, type Edge } from "@/lib/dijkstra";

const nodes: Record<string, [x: number, y: number]> = {
  depot: [58, 338],
  a: [172, 352],
  b: [160, 232],
  c: [62, 206],
  d: [150, 92],
  e: [300, 338],
  f: [288, 214],
  g: [306, 82],
  h: [436, 356],
  i: [424, 228],
  j: [440, 100],
  k: [566, 322],
  l: [574, 196],
  m: [562, 70],
};

const roads: [string, string][] = [
  ["depot", "a"],
  ["depot", "c"],
  ["a", "b"],
  ["c", "b"],
  ["c", "d"],
  ["b", "d"],
  ["a", "e"],
  ["b", "f"],
  ["e", "f"],
  ["d", "g"],
  ["f", "g"],
  ["e", "h"],
  ["f", "i"],
  ["h", "i"],
  ["g", "j"],
  ["i", "j"],
  ["h", "k"],
  ["i", "l"],
  ["k", "l"],
  ["l", "m"],
  ["j", "m"],
];

const points = [
  { node: "m", label: "Farm" },
  { node: "g", label: "Market" },
  { node: "k", label: "Olive press" },
  { node: "i", label: "Canteen" },
];

const edges: Edge[] = roads.map(([from, to]) => ({
  from,
  to,
  cost:
    Math.hypot(nodes[from][0] - nodes[to][0], nodes[from][1] - nodes[to][1]) /
    50,
}));

const isRoad = (edge: Edge, a: string, b: string) =>
  (edge.from === a && edge.to === b) || (edge.from === b && edge.to === a);

export default function RouteDemo() {
  const [target, setTarget] = useState(points[0].node);
  const [closed, setClosed] = useState(false);

  const direct = shortestRoute(edges, "depot", target)!;
  const middle = Math.floor((direct.path.length - 1) / 2);
  const closedRoad = closed
    ? [direct.path[middle], direct.path[middle + 1]]
    : null;
  const route = closedRoad
    ? shortestRoute(
        edges.filter((edge) => !isRoad(edge, closedRoad[0], closedRoad[1])),
        "depot",
        target,
      )!
    : direct;

  const label = points.find((point) => point.node === target)!.label;
  const line = route.path.map((id) => nodes[id].join(",")).join(" ");

  return (
    <figure className="overflow-hidden rounded-2xl bg-map">
      <svg
        viewBox="0 0 640 420"
        className="block w-full"
        role="img"
        aria-label={`Sample road map. The route from the depot to the ${label.toLowerCase()} is highlighted.`}
      >
        {roads.map(([from, to]) => (
          <line
            key={from + to}
            x1={nodes[from][0]}
            y1={nodes[from][1]}
            x2={nodes[to][0]}
            y2={nodes[to][1]}
            stroke="var(--road)"
            strokeWidth="13"
            strokeLinecap="round"
          />
        ))}

        <polyline
          key={line}
          points={line}
          pathLength={1}
          fill="none"
          stroke="var(--teal)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="route-line"
        />

        {closedRoad && (
          <g
            transform={`translate(${(nodes[closedRoad[0]][0] + nodes[closedRoad[1]][0]) / 2} ${(nodes[closedRoad[0]][1] + nodes[closedRoad[1]][1]) / 2})`}
          >
            <circle r="14" fill="#b3261e" />
            <rect x="-8" y="-2.5" width="16" height="5" rx="1" fill="#fff" />
          </g>
        )}

        <rect
          x={nodes.depot[0] - 13}
          y={nodes.depot[1] - 13}
          width="26"
          height="26"
          rx="6"
          fill="var(--ink)"
        />
        <text
          x={nodes.depot[0]}
          y={nodes.depot[1] + 44}
          textAnchor="middle"
          className="map-label"
        >
          Depot
        </text>

        {points.map((point) => {
          const [x, y] = nodes[point.node];
          const active = point.node === target;

          return (
            <g key={point.node}>
              <circle
                cx={x}
                cy={y}
                r={active ? 14 : 10}
                fill={active ? "var(--teal)" : "var(--surface)"}
                stroke="var(--teal)"
                strokeWidth="4"
              />
              <text x={x} y={y - 27} textAnchor="middle" className="map-label">
                {point.label}
              </text>
            </g>
          );
        })}
      </svg>

      <figcaption className="space-y-4 bg-surface p-5 sm:p-6">
        <div
          role="group"
          aria-label="Choose a collection point"
          className="flex flex-wrap gap-2"
        >
          {points.map((point) => (
            <button
              key={point.node}
              type="button"
              aria-pressed={point.node === target}
              onClick={() => {
                setTarget(point.node);
                setClosed(false);
              }}
              className="min-h-11 rounded-lg border border-line px-4 text-[0.95rem] font-medium text-ink transition-colors hover:border-teal aria-pressed:border-teal aria-pressed:bg-teal aria-pressed:text-on-teal"
            >
              {point.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p aria-live="polite" className="text-ink">
            Shortest route: <strong>{route.cost.toFixed(1)} km</strong>
            {closed &&
              `, ${(route.cost - direct.cost).toFixed(1)} km longer around the closed road`}
          </p>
          <button
            type="button"
            onClick={() => setClosed((value) => !value)}
            className="text-link"
          >
            {closed ? "Reopen the road" : "Close a road on this route"}
          </button>
        </div>

        <p className="text-sm text-muted">
          A small example made for this page, with sample data. It is not a
          screenshot of the <span className="whitespace-nowrap">Run-IT</span>{" "}
          system.
        </p>
      </figcaption>
    </figure>
  );
}
