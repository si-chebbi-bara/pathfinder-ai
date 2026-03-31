# 🎯 Pathfinding Visualization

A comprehensive interactive React application that visualizes and compares multiple pathfinding algorithms (BFS, DFS, UCS, and Greedy Best-First Search) in a grid environment. This project demonstrates search algorithms with step-by-step visualization, performance metrics, and an intuitive algorithm selector UI.

## 🚀 Features

### Core Features
- **Interactive Grid**: 10x10 clickable grid for creating pathfinding scenarios
- **Multiple Cell Types**: Start (S), Goal (G), Obstacles (#), Visited, and Path nodes
- **Four Search Algorithms**: BFS, DFS, UCS, Greedy Best-First Search
- **Algorithm Selector**: Dropdown UI to choose different algorithms dynamically
- **Real-time Visualization**: Animated step-by-step algorithm execution
- **Performance Metrics**: Displays execution time, explored nodes, and path length

### Interactive Controls
- 1st Click: Set starting position
- 2nd Click: Set goal position
- 3rd+ Clicks: Toggle obstacle placement
- **Algorithm Selector**: Dropdown to choose between BFS, DFS, UCS, or Greedy
- **Run Algorithm**: Execute the selected pathfinding algorithm
- **Clear Path**: Remove visualization while keeping grid setup
- **Reset Grid**: Clear entire grid for new scenario
- **Animation Speed**: Adjustable visualization speed control

### Performance Indicators
- Path Length: Distance from start to goal
- Explored Nodes: Total cells evaluated during search
- Execution Time: Algorithm runtime in milliseconds
- Efficiency: Ratio of path length to explored nodes

## 🏗️ Project Structure

```
path-finder/
├── src/
│   ├── components/
│   │   ├── Cell.jsx          # Individual grid cell component
│   │   ├── Grid.jsx          # Grid container component
│   │   └── Controls.jsx      # Control panel component
│   ├── algorithms.js         # BFS, DFS, UCS & Greedy implementations
│   ├── App.jsx              # Main application component
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── vite.config.js          # Vite configuration
├── package.json            # Project dependencies
└── README.md               # This file
```

## 💻 Technology Stack

- **Frontend**: React 18+ with Hooks
- **Build Tool**: Vite
- **Styling**: CSS3 (Flexbox, Grid animations)
- **Algorithms**: Pure JavaScript implementations

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd "d:\DevWork\University\AI\Path finder"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser and navigate to**
   ```
   http://localhost:5173
   ```

## 📖 Algorithm Explanations

### Breadth-First Search (BFS)

**How it works:**
- Uses a queue (FIFO) to explore nodes level by level
- Guarantees the shortest path in unweighted graphs
- Explores all nodes at the current depth before moving deeper

**Characteristics:**
- Optimal for unweighted grids
- Explores evenly in all directions
- May explore more nodes than heuristic-based methods
- Guaranteed to find shortest path if one exists

**Implementation:**
```javascript
- Initialize queue with start position
- Mark start as visited
- While queue is not empty:
  - Dequeue node
  - If it's the goal, reconstruct and return path
  - Explore all unvisited neighbors
  - Enqueue valid neighbors
```

### Depth-First Search (DFS)

**How it works:**
- Uses a stack (LIFO) to explore nodes deeply first
- Goes as far as possible along each branch before backtracking
- Does NOT guarantee shortest path

**Characteristics:**
- Useful for maze solving and topological sorting
- Uses less memory than BFS in some cases
- Path found may be longer than optimal
- Fast in narrow corridors
- Slower in wide-open spaces
- Explores deeply along one path before exploring alternatives

**Implementation:**
```javascript
- Initialize stack with start position
- Mark start as not visited
- While stack is not empty:
  - Pop node from stack
  - If already visited, skip
  - Mark as visited
  - If it's the goal, reconstruct and return path
  - Push all unvisited neighbors to stack
```

### Uniform Cost Search (UCS)

**How it works:**
- Uses a priority queue ordered by cost from start
- f(n) = g(n) where g(n) is the cost to reach node n
- Always expands the node with the lowest cumulative cost
- Equivalent to Dijkstra's algorithm

**Characteristics:**
- Guarantees optimal path when all edge costs are non-negative
- More efficient than BFS for weighted graphs
- Explores nodes based on distance, not heuristic
- Same behavior as BFS when all costs are equal (like our grid)
- Useful for real-world applications with varying edge weights

**Implementation:**
```javascript
- Initialize priority queue with start position (cost = 0)
- While priority queue is not empty:
  - Extract node with minimum cost
  - If already visited, skip
  - Mark as visited
  - If it's the goal, reconstruct and return path
  - For each neighbor:
    - Calculate new cost (previous cost + edge weight)
    - If neighbor not visited or new cost is better:
      - Update cost and add to priority queue
```

### Greedy Best-First Search

**How it works:**
- Uses a priority queue ordered by heuristic value only
- f(n) = h(n) where h(n) is Manhattan distance to goal
- Always expands the node closest to goal (by heuristic)
- Fast but not optimal

**Characteristics:**
- Very fast on simple maps
- Does NOT guarantee shortest path
- Can get stuck in local optima
- Uses Manhattan distance heuristic: |x1-x2| + |y1-y2|
- Best for quickly finding any path, not optimal path
- Explores fewer nodes than BFS in many cases
- Path found is often much longer than optimal

**Implementation:**
```javascript
- Initialize priority queue with start position (h = heuristic)
- While priority queue is not empty:
  - Extract node with minimum heuristic value
  - If already visited, skip
  - Mark as visited
  - If it's the goal, reconstruct and return path
  - For each unvisited neighbor:
    - Calculate heuristic value
    - Add to priority queue
```

## 🎮 How to Use

### Step 1: Set Start Position
Click on any grid cell to mark it as the starting position (shown in green with "S").

### Step 2: Set Goal Position
Click on another cell to mark it as the goal position (shown in red with "G").

### Step 3: Add Obstacles (Optional)
Click on additional cells to place obstacles (shown in black with "#"). Click again to remove.

### Step 4: Select Algorithm
Use the dropdown menu to choose:
- **BFS**: Fast, guaranteed shortest path, explores evenly
- **DFS**: Quick exploration, not optimal, good for mazes
- **UCS**: Optimal for weighted graphs, cost-based expansion
- **Greedy**: Very fast, not optimal, heuristic-driven

### Step 5: Run Algorithm
Click **Run Algorithm** to execute the selected search algorithm. Watch as:
- Nodes are explored (blue cells)
- The final path is traced (yellow cells)
- Metrics are calculated and displayed

### Step 6: Analyze Results
Review the performance metrics:
- **Path Length**: Steps needed to reach the goal
- **Explored Nodes**: Number of cells evaluated
- **Execution Time**: How fast the algorithm ran
- **Efficiency**: Ratio showing how many explored nodes led to the path

## 🎨 Color Legend

| Color  | Meaning     | Symbol |
|--------|-------------|--------|
| Green  | Start       | S      |
| Red    | Goal        | G      |
| Black  | Obstacle    | #      |
| Blue   | Visited     | -      |
| Yellow | Path        | -      |
| White  | Empty       | -      |

## ⚙️ Advanced Features

### Animation Speed Control
Adjust the slider to control visualization speed:
- **Left (Fast)**: Algorithms run quickly
- **Right (Slow)**: Step through algorithms slowly for learning

### Clear Path vs Reset Grid
- **Clear Path**: Removes visited nodes and path but keeps obstacles and start/goal
- **Reset Grid**: Completely clears everything for a new scenario

## 🧠 Learning Outcomes

This project demonstrates:

1. **Multiple Graph Traversal Algorithms**: Understanding BFS, DFS, UCS, and Greedy approaches
2. **Algorithm Tradeoffs**: Comparing optimality vs speed vs memory usage
3. **Heuristic Functions**: Applying Manhattan distance to guide search
4. **Algorithm Selection**: Choosing the right algorithm for different scenarios
5. **React State Management**: Managing complex grid and metrics state
6. **Performance Analysis**: Measuring and comparing algorithm efficiency
7. **Data Structures**: Queues, stacks, and priority queues in action
8. **Visualization**: Bringing abstract algorithms to life with animation

## 📊 Example Scenarios

### Scenario 1: Simple Path
- 10x10 grid with minimal obstacles
- Good for understanding basic pathfinding
- BFS, DFS, UCS, and Greedy should all find viable paths

### Scenario 2: Complex Maze
- Multiple obstacles forcing longer routes
- Greedy typically explores fewer nodes than BFS but may not find the shortest path
- Demonstrates heuristic benefits

### Scenario 3: Impossible Path
- Goal surrounded by obstacles
- Algorithm terminates after exploring all reachable cells
- Shows graceful failure handling

## 🎨 Algorithm Comparison

| Feature | BFS | DFS | UCS | Greedy |
|---------|-----|-----|-----|--------|
| **Guarantees Shortest Path** | ✅ Yes | ❌ No | ✅ Yes* | ❌ No |
| **Data Structure** | Queue | Stack | Priority Queue | Priority Queue |
| **Memory Usage** | High | Low | Medium | Medium |
| **Speed (Simple Maps)** | Good | Fast | Moderate | Very Fast |
| **Speed (Complex Maps)** | Moderate | Slow | Good | Very Fast |
| **Explored Nodes** | Many | Variable | Fewer than BFS | Fewest |
| **Use Case** | General purpose | Mazes | Weighted graphs | Fast approx. |
| **Heuristic Required** | No | No | No | Yes |

*UCS only guarantees shortest path if all edge costs are non-negative (they are in our grid)

## 🎯 Example Scenarios & Expected Results

### Scenario 1: Straight Shot (No Obstacles)
- **BFS**: Finds path directly, explores some lateral nodes
- **DFS**: Finds path, may explore deeper first
- **UCS**: Same as BFS (costs are equal)
- **Greedy**: Finds path directly, explores fewest nodes

### Scenario 2: Complex Maze with Multiple Routes
- **BFS**: Finds optimal shortest path
- **DFS**: May find a longer path through deep exploration
- **UCS**: Finds optimal path (same as BFS for equal costs)
- **Greedy**: Finds fast path but may not be optimal

### Scenario 3: Goal Behind Narrow Passage
- **BFS**: Eventually finds the passage
- **DFS**: May find it or get stuck exploring dead ends
- **UCS**: Finds it efficiently
- **Greedy**: Heuristic guides toward goal well

## 🎮 Performance Testing Tips

- Use slower animation speed to understand algorithm behavior
- Try placing obstacles strategically to see different behaviors
- Compare algorithm metrics on identical scenarios
- Notice which algorithms explore fewer nodes
- Pay attention to path optimality vs execution speed
- Experiment with different grid layouts to see algorithm strengths

## 📝 Code Quality

- Modular component architecture
- Clean separation of concerns
- Efficient algorithm implementations
- Responsive and accessible UI
- Cross-browser compatible

## 🎓 Educational Notes

This project is excellent for:
- Learning pathfinding algorithms
- Understanding graph traversal
- Studying heuristic functions
- Comparing algorithm efficiency
- Learning React hooks and state management
- Understanding animation and visualization

## 🚀 Future Enhancements

Possible improvements:
- Side-by-side algorithm comparison (run multiple algorithms simultaneously)
- Larger grid sizes (20x20, 50x50)
- Diagonal movement option
- Additional algorithms (Bidirectional Search, IDA*)
- Random maze generator with different patterns
- Multiple start/goal points
- Different heuristics for comparison
- Step-by-step execution with pause/play controls
- Detailed statistics visualization (nodes over time, cost analysis)
- Dark mode theme
- Mobile optimization
- Algorithm tutorial mode with hints
- Replay feature to watch recorded execution
- Export results as JSON/CSV

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📧 Support

For issues or questions, please open an issue in the repository.

---

**Happy Pathfinding! 🎯**
