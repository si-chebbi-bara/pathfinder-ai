import React, { useState, useCallback } from 'react';
import Grid from './components/Grid';
import Controls from './components/Controls';
import { bfs, dfs, ucs, greedyBestFirst } from './algorithms';

const ROWS = 10;
const COLS = 10;

const App = () => {
  // Initialize grid with all empty cells
  const initializeGrid = () => {
    return Array(ROWS).fill(null).map(() => Array(COLS).fill('empty'));
  };

  const [gridData, setGridData] = useState(initializeGrid());
  const [start, setStart] = useState(null);
  const [goal, setGoal] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [metrics, setMetrics] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [animationSpeed, setAnimationSpeed] = useState(100);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bfs');

  // Get the type of a cell
  const getCellType = useCallback(
    (row, col) => {
      if (start && start.row === row && start.col === col) return 'start';
      if (goal && goal.row === row && goal.col === col) return 'goal';
      return gridData[row][col];
    },
    [gridData, start, goal]
  );

  // Build the grid data structure for algorithms
  const buildAlgorithmGrid = useCallback(() => {
    const grid = [];
    for (let r = 0; r < ROWS; r++) {
      const row = [];
      for (let c = 0; c < COLS; c++) {
        const cellType = gridData[r][c];
        row.push(cellType === 'obstacle' ? 1 : 0);
      }
      grid.push(row);
    }
    return grid;
  }, [gridData]);

  // Handle cell clicks
  const handleCellClick = useCallback(
    (row, col) => {
      if (isRunning) return;

      // First click -> set start
      if (!start) {
        setStart({ row, col });
        setStatusMessage('Start set! Click to set Goal.');
        return;
      }

      // Second click -> set goal
      if (!goal) {
        if (start.row === row && start.col === col) {
          setStatusMessage('Goal must be different from Start!');
          return;
        }
        setGoal({ row, col });
        setStatusMessage('Goal set! Now click to add Obstacles, then Run Algorithm.');
        return;
      }

      // Additional clicks -> toggle obstacles
      if ((start.row === row && start.col === col) || (goal.row === row && goal.col === col)) {
        return;
      }

      const newGridData = gridData.map((r) => [...r]);
      newGridData[row][col] = newGridData[row][col] === 'obstacle' ? 'empty' : 'obstacle';
      setGridData(newGridData);
    },
    [start, goal, isRunning, gridData]
  );

  // Animate the visualization
  const animatePath = useCallback(
    async (visited, path) => {
      const newGridData = gridData.map((r) => [...r]);

      // Mark visited nodes
      for (const node of visited) {
        if (
          (start && node.row === start.row && node.col === start.col) ||
          (goal && node.row === goal.row && node.col === goal.col)
        ) {
          continue;
        }
        newGridData[node.row][node.col] = 'visited';
        setGridData([...newGridData]);
        await new Promise((resolve) => setTimeout(resolve, animationSpeed));
      }

      // Mark path
      for (const node of path) {
        if (
          (start && node.row === start.row && node.col === start.col) ||
          (goal && node.row === goal.row && node.col === goal.col)
        ) {
          continue;
        }
        newGridData[node.row][node.col] = 'path';
        setGridData([...newGridData]);
        await new Promise((resolve) => setTimeout(resolve, animationSpeed));
      }
    },
    [gridData, start, goal, animationSpeed]
  );

  // Run selected algorithm
  const runAlgorithm = useCallback(async () => {
    if (!start || !goal || isRunning) return;

    setIsRunning(true);
    setMetrics(null);
    setStatusMessage(`Running ${selectedAlgorithm.toUpperCase()}...`);

    const algorithmGrid = buildAlgorithmGrid();
    const startTime = performance.now();

    let result;
    const algorithmName = {
      bfs: 'BFS (Breadth-First Search)',
      dfs: 'DFS (Depth-First Search)',
      ucs: 'UCS (Uniform Cost Search)',
      greedy: 'Greedy Best-First Search',
    }[selectedAlgorithm];

    switch (selectedAlgorithm) {
      case 'bfs':
        result = bfs(algorithmGrid, start, goal, ROWS, COLS);
        break;
      case 'dfs':
        result = dfs(algorithmGrid, start, goal, ROWS, COLS);
        break;
      case 'ucs':
        result = ucs(algorithmGrid, start, goal, ROWS, COLS);
        break;
      case 'greedy':
        result = greedyBestFirst(algorithmGrid, start, goal, ROWS, COLS);
        break;
      default:
        result = bfs(algorithmGrid, start, goal, ROWS, COLS);
    }

    const endTime = performance.now();
    const executionTime = endTime - startTime;

    await animatePath(result.visited, result.path);

    if (result.success) {
      setMetrics({
        algorithm: algorithmName,
        pathLength: result.path.length,
        exploredNodes: result.exploredNodes,
        executionTime: executionTime.toFixed(2),
      });
      setStatusMessage(`✅ Path found! Length: ${result.path.length}`);
    } else {
      setStatusMessage('❌ No path found!');
    }

    setIsRunning(false);
  }, [start, goal, isRunning, buildAlgorithmGrid, animatePath, selectedAlgorithm]);

  // Randomly place obstacles while keeping start and goal cells untouched
  const autoGenerateObstacles = useCallback(() => {
    const obstacleChance = 0.28;
    const newGridData = Array(ROWS)
      .fill(null)
      .map((_, rowIndex) =>
        Array(COLS)
          .fill(null)
          .map((_, colIndex) => {
            const isStart = start && start.row === rowIndex && start.col === colIndex;
            const isGoal = goal && goal.row === rowIndex && goal.col === colIndex;

            if (isStart || isGoal) {
              return 'empty';
            }

            return Math.random() < obstacleChance ? 'obstacle' : 'empty';
          })
      );

    setGridData(newGridData);
    setMetrics(null);
    setStatusMessage('Random obstacles generated. Run an algorithm to test the map.');
  }, [start, goal]);

  // Reset entire grid
  const resetGrid = useCallback(() => {
    setGridData(initializeGrid());
    setStart(null);
    setGoal(null);
    setMetrics(null);
    setStatusMessage('Grid reset! Click to set Start.');
  }, []);

  // Build display grid
  const displayGrid = gridData.map((row, r) =>
    row.map((_, c) => getCellType(r, c))
  );

  return (
    <div className="app-container">
      <h1 className="title">🎯 Pathfinding Visualization</h1>
      <p className="subtitle">Compare BFS, DFS, UCS & Greedy Search Algorithms</p>

      <div className="content">
        <Grid gridData={displayGrid} rows={ROWS} cols={COLS} onCellClick={handleCellClick} />

        <Controls
          onRunAlgorithm={runAlgorithm}
          onReset={resetGrid}
          onAutoObstacles={autoGenerateObstacles}
          isRunning={isRunning}
          startSet={!!start}
          goalSet={!!goal}
          animationSpeed={animationSpeed}
          onAnimationSpeedChange={setAnimationSpeed}
          selectedAlgorithm={selectedAlgorithm}
          onAlgorithmChange={setSelectedAlgorithm}
          metrics={metrics}
          statusMessage={statusMessage}
        />
      </div>
    </div>
  );
};

export default App;
