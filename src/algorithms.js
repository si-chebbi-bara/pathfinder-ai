// Manhattan Distance Heuristic
export const heuristic = (pos, goal) => {
  return Math.abs(pos.row - goal.row) + Math.abs(pos.col - goal.col);
};

// Check if position is valid and not an obstacle
const isValid = (row, col, grid, rows, cols) => {
  return row >= 0 && row < rows && col >= 0 && col < cols && grid[row][col] !== 1;
};

// Get valid neighbors (up, down, left, right)
const getNeighbors = (row, col, grid, rows, cols) => {
  const neighbors = [];
  const directions = [
    [-1, 0], // up
    [1, 0],  // down
    [0, -1], // left
    [0, 1],  // right
  ];

  for (const [dr, dc] of directions) {
    const newRow = row + dr;
    const newCol = col + dc;
    if (isValid(newRow, newCol, grid, rows, cols)) {
      neighbors.push({ row: newRow, col: newCol });
    }
  }

  return neighbors;
};

// Reconstruct path from parent map
const reconstructPath = (start, goal, parent) => {
  const path = [];
  let current = `${goal.row},${goal.col}`;

  while (current && current !== `${start.row},${start.col}`) {
    const [row, col] = current.split(',').map(Number);
    path.unshift({ row, col });
    current = parent[current];
  }

  if (current === `${start.row},${start.col}`) {
    path.unshift(start);
  }

  return path;
};

// Breadth-First Search Algorithm
export const bfs = (grid, start, goal, rows, cols, onStepCallback) => {
  const visited = new Set();
  const parent = {};
  const queue = [start];
  visited.add(`${start.row},${start.col}`);
  const visitedOrder = [];
  let steps = 0;

  while (queue.length > 0) {
    const current = queue.shift();
    steps++;

    // Call callback for visualization
    if (onStepCallback) {
      onStepCallback(current, 'visited');
    }

    visitedOrder.push({ ...current });

    // Check if reached goal
    if (current.row === goal.row && current.col === goal.col) {
      const path = reconstructPath(start, goal, parent);
      return {
        success: true,
        path,
        visited: visitedOrder,
        exploredNodes: visited.size,
        steps,
      };
    }

    // Explore neighbors
    const neighbors = getNeighbors(current.row, current.col, grid, rows, cols);

    for (const neighbor of neighbors) {
      const key = `${neighbor.row},${neighbor.col}`;
      if (!visited.has(key)) {
        visited.add(key);
        parent[key] = `${current.row},${current.col}`;
        queue.push(neighbor);
      }
    }
  }

  return {
    success: false,
    path: [],
    visited: visitedOrder,
    exploredNodes: visited.size,
    steps,
  };
};

// A* Search Algorithm
export const aStar = (grid, start, goal, rows, cols, onStepCallback) => {
  const openSet = new Set();
  const closedSet = new Set();
  const parent = {};
  const gScore = {};; // Cost from start to current node
  const fScore = {}; // gScore + heuristic

  const startKey = `${start.row},${start.col}`;
  const goalKey = `${goal.row},${goal.col}`;

  openSet.add(startKey);
  gScore[startKey] = 0;
  fScore[startKey] = heuristic(start, goal);

  const visitedOrder = [];
  let steps = 0;

  while (openSet.size > 0) {
    // Find node with lowest fScore in openSet
    let current = null;
    let lowestF = Infinity;

    for (const nodeKey of openSet) {
      if (fScore[nodeKey] < lowestF) {
        lowestF = fScore[nodeKey];
        current = nodeKey;
      }
    }

    if (current === null) break;

    const [currentRow, currentCol] = current.split(',').map(Number);
    const currentPos = { row: currentRow, col: currentCol };

    steps++;

    // Call callback for visualization
    if (onStepCallback) {
      onStepCallback(currentPos, 'visited');
    }

    visitedOrder.push({ ...currentPos });

    if (current === goalKey) {
      const [goalRow, goalCol] = goalKey.split(',').map(Number);
      const path = reconstructPath(start, { row: goalRow, col: goalCol }, parent);
      return {
        success: true,
        path,
        visited: visitedOrder,
        exploredNodes: closedSet.size,
        steps,
      };
    }

    openSet.delete(current);
    closedSet.add(current);

    const neighbors = getNeighbors(currentRow, currentCol, grid, rows, cols);

    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.row},${neighbor.col}`;

      if (closedSet.has(neighborKey)) continue;

      const tentativeGScore = gScore[current] + 1; // Each move costs 1

      if (!openSet.has(neighborKey)) {
        openSet.add(neighborKey);
      } else if (tentativeGScore >= gScore[neighborKey]) {
        continue;
      }

      // This is the best path so far
      parent[neighborKey] = current;
      gScore[neighborKey] = tentativeGScore;
      fScore[neighborKey] = tentativeGScore + heuristic(neighbor, goal);
    }
  }

  return {
    success: false,
    path: [],
    visited: visitedOrder,
    exploredNodes: closedSet.size,
    steps,
  };
};

// Depth-First Search (DFS) Algorithm
export const dfs = (grid, start, goal, rows, cols, onStepCallback) => {
  const visited = new Set();
  const parent = {};
  const stack = [start];
  const visitedOrder = [];
  let steps = 0;

  while (stack.length > 0) {
    const current = stack.pop();
    const key = `${current.row},${current.col}`;

    if (visited.has(key)) continue;

    visited.add(key);
    steps++;

    // Call callback for visualization
    if (onStepCallback) {
      onStepCallback(current, 'visited');
    }

    visitedOrder.push({ ...current });

    // Check if reached goal
    if (current.row === goal.row && current.col === goal.col) {
      const path = reconstructPath(start, goal, parent);
      return {
        success: true,
        path,
        visited: visitedOrder,
        exploredNodes: visited.size,
        steps,
      };
    }

    // Explore neighbors (add to stack)
    const neighbors = getNeighbors(current.row, current.col, grid, rows, cols);

    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.row},${neighbor.col}`;
      if (!visited.has(neighborKey)) {
        parent[neighborKey] = key;
        stack.push(neighbor);
      }
    }
  }

  return {
    success: false,
    path: [],
    visited: visitedOrder,
    exploredNodes: visited.size,
    steps,
  };
};

// Uniform Cost Search (UCS) Algorithm - similar to Dijkstra
export const ucs = (grid, start, goal, rows, cols, onStepCallback) => {
  const visited = new Set();
  const parent = {};
  const cost = {}; // Cost to reach each node
  const pq = [[0, `${start.row},${start.col}`, start]]; // [cost, key, node]
  const visitedOrder = [];
  let steps = 0;

  cost[`${start.row},${start.col}`] = 0;

  while (pq.length > 0) {
    // Extract minimum cost element
    let minIndex = 0;
    for (let i = 1; i < pq.length; i++) {
      if (pq[i][0] < pq[minIndex][0]) {
        minIndex = i;
      }
    }
    const [currentCost, currentKey, current] = pq.splice(minIndex, 1)[0];

    if (visited.has(currentKey)) continue;

    visited.add(currentKey);
    steps++;

    // Call callback for visualization
    if (onStepCallback) {
      onStepCallback(current, 'visited');
    }

    visitedOrder.push({ ...current });

    // Check if reached goal
    if (current.row === goal.row && current.col === goal.col) {
      const path = reconstructPath(start, goal, parent);
      return {
        success: true,
        path,
        visited: visitedOrder,
        exploredNodes: visited.size,
        steps,
      };
    }

    // Explore neighbors
    const neighbors = getNeighbors(current.row, current.col, grid, rows, cols);

    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.row},${neighbor.col}`;
      const newCost = currentCost + 1; // Each move costs 1

      if (!visited.has(neighborKey) && (!cost[neighborKey] || newCost < cost[neighborKey])) {
        cost[neighborKey] = newCost;
        parent[neighborKey] = currentKey;
        pq.push([newCost, neighborKey, neighbor]);
      }
    }
  }

  return {
    success: false,
    path: [],
    visited: visitedOrder,
    exploredNodes: visited.size,
    steps,
  };
};

// Greedy Best-First Search Algorithm
export const greedyBestFirst = (grid, start, goal, rows, cols, onStepCallback) => {
  const visited = new Set();
  const parent = {};
  const pq = [[heuristic(start, goal), `${start.row},${start.col}`, start]]; // [heuristic, key, node]
  const visitedOrder = [];
  let steps = 0;

  while (pq.length > 0) {
    // Extract minimum heuristic element
    let minIndex = 0;
    for (let i = 1; i < pq.length; i++) {
      if (pq[i][0] < pq[minIndex][0]) {
        minIndex = i;
      }
    }
    const [_, currentKey, current] = pq.splice(minIndex, 1)[0];

    if (visited.has(currentKey)) continue;

    visited.add(currentKey);
    steps++;

    // Call callback for visualization
    if (onStepCallback) {
      onStepCallback(current, 'visited');
    }

    visitedOrder.push({ ...current });

    // Check if reached goal
    if (current.row === goal.row && current.col === goal.col) {
      const path = reconstructPath(start, goal, parent);
      return {
        success: true,
        path,
        visited: visitedOrder,
        exploredNodes: visited.size,
        steps,
      };
    }

    // Explore neighbors
    const neighbors = getNeighbors(current.row, current.col, grid, rows, cols);

    for (const neighbor of neighbors) {
      const neighborKey = `${neighbor.row},${neighbor.col}`;
      if (!visited.has(neighborKey)) {
        parent[neighborKey] = currentKey;
        const h = heuristic(neighbor, goal);
        pq.push([h, neighborKey, neighbor]);
      }
    }
  }

  return {
    success: false,
    path: [],
    visited: visitedOrder,
    exploredNodes: visited.size,
    steps,
  };
};
