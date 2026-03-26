# Pathfinding Visualization Project - Development Instructions

## Project Overview
This is a React-based interactive pathfinding visualization application that demonstrates and compares four search algorithms: BFS, DFS, UCS, and Greedy Best-First Search.

## Technology Stack
- Frontend: React 18+ with Hooks
- Build Tool: Vite
- Styling: CSS3 (no external libraries)
- Algorithms: Pure JavaScript implementations

## Project Structure
```
src/
├── components/
│   ├── Cell.jsx          # Individual grid cell component
│   ├── Grid.jsx          # Grid container component  
│   └── Controls.jsx      # Control panel with algorithm selector
├── algorithms.js         # BFS, DFS, UCS, Greedy implementations
├── App.jsx              # Main application component
├── main.jsx             # React entry point
└── index.css            # Global styles and animations
```

## Key Implementation Details

### Algorithms Implemented
1. **BFS (Breadth-First Search)** - Queue-based, guarantees shortest path
2. **DFS (Depth-First Search)** - Stack-based, does not guarantee shortest path
3. **UCS (Uniform Cost Search)** - Priority queue by cost, optimal for weighted graphs
4. **Greedy Best-First** - Priority queue by heuristic, fast but not optimal

### State Management
- `gridData` - 2D array storing cell types (empty, obstacle)
- `start` / `goal` - User-selected start and goal positions
- `selectedAlgorithm` - Currently selected algorithm (bfs, dfs, ucs, greedy)
- `metrics` - Performance data from last algorithm execution
- `isRunning` - Prevents user interaction during algorithm execution

### User Interaction Flow
1. Click 1: Set start position (green)
2. Click 2: Set goal position (red)
3. Click 3+: Toggle obstacles (black)
4. Select algorithm from dropdown
5. Click "Run Algorithm" to execute
6. View results and metrics

## Development Guidelines

### Adding New Features
- Keep algorithms in `algorithms.js` for modularity
- Add UI controls in `Controls.jsx`
- Update app state in `App.jsx` via callbacks
- Style with CSS in `index.css` (no Tailwind/CSS-in-JS)

### Algorithm Implementation Pattern
Each algorithm should:
- Accept: `(grid, start, goal, rows, cols, onStepCallback)`
- Return: `{ success, path, visited, exploredNodes, steps }`
- Use Manhattan distance heuristic: `|x1-x2| + |y1-y2|`
- Track visited nodes in order for animation

### Testing
- Test with small grids (10x10)
- Verify all four algorithms find paths when possible
- Verify path optimality for BFS and UCS
- Check performance metrics are calculated correctly
- Ensure animations run smoothly

## Running the Project
```bash
npm install     # Install dependencies
npm run dev     # Start development server (http://localhost:5173)
npm run build   # Build for production
npm run lint    # Run ESLint checks
```

## Known Limitations
- Fixed 10x10 grid (easily configurable in constants)
- No diagonal movement
- Animation uses setTimeout (not requestAnimationFrame)
- Priority queue implementations use array (not binary heap)

## Future Enhancements
- Larger configurable grid sizes
- Bidirectional search algorithm
- A* algorithm (has Manhattan heuristic already)
- Random maze generator
- Dark mode theme
- Step-by-step execution mode

## Performance Considerations
- Algorithms run synchronously but animation is async
- State updates trigger re-renders for each animation frame
- Consider useMemo/useCallback for optimization if gridsize increases
- Priority queues are O(n) due to array implementation

## Color Scheme
- Green: Start (S)
- Red: Goal (G)
- Black: Obstacle (#)
- Blue: Visited nodes
- Yellow: Final path
- White: Empty cells

## Browser Support
- Modern browsers with ES6 support
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile responsive design included

## Code Style
- Use React hooks (no class components)
- Functional components with callbacks
- Clear variable naming (avoid abbreviations)
- Comments for algorithm explanations
- Keep functions focused and testable
