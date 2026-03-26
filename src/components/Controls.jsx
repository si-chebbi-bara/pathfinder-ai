import React from 'react';

const Controls = ({
  onRunAlgorithm,
  onReset,
  onAutoObstacles,
  isRunning,
  startSet,
  goalSet,
  animationSpeed,
  onAnimationSpeedChange,
  selectedAlgorithm,
  onAlgorithmChange,
  metrics,
  statusMessage,
}) => {
  const algorithms = [
    { value: 'bfs', label: 'BFS (Breadth-First Search)', description: 'Guarantees shortest path' },
    { value: 'dfs', label: 'DFS (Depth-First Search)', description: 'Uses stack-based exploration' },
    { value: 'ucs', label: 'UCS (Uniform Cost Search)', description: 'Expands lowest-cost nodes' },
    { value: 'greedy', label: 'Greedy Best-First', description: 'Heuristic-driven search' },
  ];

  return (
    <div className="controls-container">
      <div className="controls">
        {/* Algorithm Selection */}
        <div className="control-section">
          <div className="section-title">🔍 Select Algorithm</div>
          <select
            value={selectedAlgorithm}
            onChange={(e) => onAlgorithmChange(e.target.value)}
            disabled={isRunning}
            className="algorithm-select"
          >
            {algorithms.map((algo) => (
              <option key={algo.value} value={algo.value}>
                {algo.label}
              </option>
            ))}
          </select>
          <div className="algorithm-description">
            {algorithms.find((a) => a.value === selectedAlgorithm)?.description}
          </div>
        </div>

        {/* Run Algorithm Button */}
        <div className="control-section">
          <div className="section-title">⚡ Execute</div>
          <div className="button-group">
            <button
              className="btn-primary"
              onClick={onRunAlgorithm}
              disabled={!startSet || !goalSet || isRunning}
            >
              Run Algorithm
            </button>
          </div>
        </div>

        {/* Grid Controls */}
        <div className="control-section">
          <div className="section-title">🎮 Grid Controls</div>
          <div className="button-group">
            <button className="btn-secondary" onClick={onAutoObstacles} disabled={isRunning}>
              Auto Obstacles
            </button>
            <button className="btn-danger" onClick={onReset} disabled={isRunning}>
              Reset Grid
            </button>
          </div>
        </div>

        {/* Animation Speed */}
        <div className="speed-control">
          <label className="speed-label">⏱️ Animation Speed</label>
          <input
            type="range"
            min="50"
            max="500"
            step="50"
            value={500 - animationSpeed}
            onChange={(e) => onAnimationSpeedChange(500 - parseInt(e.target.value))}
          />
          <div className="speed-values">
            <span>Slow</span>
            <span>Fast</span>
          </div>
        </div>

        {/* Legend */}
        <div className="legend">
          <div className="section-title">📌 Legend</div>
          <div className="legend-item">
            <div className="legend-color legend-green"></div>
            <span>Start</span>
          </div>
          <div className="legend-item">
            <div className="legend-color legend-red"></div>
            <span>Goal</span>
          </div>
          <div className="legend-item">
            <div className="legend-color legend-black"></div>
            <span>Obstacle</span>
          </div>
          <div className="legend-item">
            <div className="legend-color legend-blue"></div>
            <span>Visited</span>
          </div>
          <div className="legend-item">
            <div className="legend-color legend-yellow"></div>
            <span>Path</span>
          </div>
        </div>

        {/* Instructions */}
        <div className="info-section">
          <div className="info-title">📋 How to Use</div>
          <div className="info-text">
            <strong>1st Click:</strong> Set Start (S)<br />
            <strong>2nd Click:</strong> Set Goal (G)<br />
            <strong>3rd+ Clicks:</strong> Toggle Obstacles (#)<br />
            <strong>Then:</strong> Select Algorithm & Run
          </div>
        </div>

        {/* Status Message */}
        {statusMessage && (
          <div
            className={`status-message ${
              statusMessage.includes('No path') ? 'status-error' : 'status-success'
            }`}
          >
            {statusMessage}
          </div>
        )}

        {/* Metrics Display */}
        {metrics && (
          <div className="metrics-display">
            <div className="section-title">📊 Results</div>
            <div className="metric-item">
              <span className="metric-label">Algorithm:</span>
              <span className="metric-value">{metrics.algorithm}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Path Length:</span>
              <span className="metric-value">{metrics.pathLength}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Explored Nodes:</span>
              <span className="metric-value">{metrics.exploredNodes}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Execution Time:</span>
              <span className="metric-value">{metrics.executionTime}ms</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Efficiency:</span>
              <span className="metric-value">
                {(
                  (metrics.pathLength / (metrics.exploredNodes || 1)) *
                  100
                ).toFixed(1)}
                %
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Controls;
