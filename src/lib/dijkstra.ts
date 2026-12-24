export type Edge = { from: string; to: string; cost: number };

export type Route = { path: string[]; cost: number };

/** Shortest route between two nodes of an undirected graph, or null. */
export function shortestRoute(
  edges: Edge[],
  start: string,
  end: string,
): Route | null {
  const neighbours = new Map<string, { id: string; cost: number }[]>();

  for (const { from, to, cost } of edges) {
    neighbours.set(from, [...(neighbours.get(from) ?? []), { id: to, cost }]);
    neighbours.set(to, [...(neighbours.get(to) ?? []), { id: from, cost }]);
  }

  const costs = new Map<string, number>([[start, 0]]);
  const previous = new Map<string, string>();
  const visited = new Set<string>();

  while (true) {
    let current: string | null = null;

    for (const [id, cost] of costs) {
      if (
        !visited.has(id) &&
        (current === null || cost < (costs.get(current) ?? Infinity))
      ) {
        current = id;
      }
    }

    if (current === null) return null;
    if (current === end) break;

    visited.add(current);

    for (const { id, cost } of neighbours.get(current) ?? []) {
      const total = (costs.get(current) ?? 0) + cost;

      if (total < (costs.get(id) ?? Infinity)) {
        costs.set(id, total);
        previous.set(id, current);
      }
    }
  }

  const path = [end];

  while (path[0] !== start) {
    path.unshift(previous.get(path[0])!);
  }

  return { path, cost: costs.get(end)! };
}
