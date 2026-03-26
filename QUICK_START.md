# 🎯 Pathfinding Visualization - Quick Start Guide

## Getting Started

### 1. Start the Application
```bash
npm run dev
```
Open browser to: `http://localhost:5173`

### 2. First Run - Simple Scenario
**Goal**: Find your way from Start to Goal

#### Step 1: Click to Set Start
- Click any cell on the grid
- A green cell with "S" appears
- Status says: "Start set! Click to set Goal."

#### Step 2: Click to Set Goal
- Click a different cell
- A red cell with "G" appears
- Status says: "Goal set! Now click to add Obstacles, then Run Algorithm."

#### Step 3: (Optional) Add Obstacles
- Click additional cells to create barriers
- Cells turn black with "#"
- Click same cell again to remove obstacle

#### Step 4: Select an Algorithm
Use the dropdown menu at the top:
- **BFS**: Guaranteed shortest path
- **DFS**: Explores deeply
- **UCS**: Optimal cost-based search
- **Greedy**: Fastest, uses heuristic

#### Step 5: Run Algorithm
- Click "Run Algorithm" button
- Watch blue cells appear as nodes are explored
- Yellow cells show the final path
- Results appear at the bottom

---

## 📖 Algorithm Selection Guide

### Choose BFS When:
- You want the guaranteed shortest path
- The grid is unweighted (all moves cost 1)
- You want to understand basic search
- You have moderate memory available

**Example**: Use for general pathfinding

### Choose DFS When:
- You're solving a maze
- You want to explore deeply first
- Memory efficiency matters more than path optimality
- You enjoy unpredictable behavior

**Example**: Use for maze solving

### Choose UCS When:
- You have weighted paths (different costs)
- You want optimal paths for weighted graphs
- Searching in a real-world scenario
- You need cost-based expansion

**Example**: Use for navigation with terrain costs

### Choose Greedy When:
- You need SPEED over optimality
- You want a quick approximate solution
- Memory efficiency is important
- The heuristic is reliable

**Example**: Use for real-time quick navigation

---

## 🎮 Usage Scenarios

### Scenario 1: "Straight Shot" (Beginner)
**Setup:**
1. Start at top-left corner (0,0)
2. Goal at bottom-right corner (9,9)
3. No obstacles

**What to Observe:**
- All algorithms find identical shortest path
- Blue filled nodes show exploration pattern
- BFS explores evenly in all directions
- DFS goes deep along one path
- Greedy heads straight toward goal
- Path length should be 18 steps

**Results:**
- BFS: Explores ~50+ nodes, finds path
- DFS: Explores ~50+ nodes, finds path
- UCS: Same as BFS (equal costs)
- Greedy: Explores ~20 nodes, finds path directly

---

### Scenario 2: "The Maze" (Intermediate)
**Setup:**
1. Start at top-left
2. Goal at top-right
3. Create horizontal obstacle walls with gaps

**What to Observe:**
- Different algorithms take different routes
- Some find shorter paths than others
- Greedy might pick wrong gap initially
- BFS/UCS find same shortest path
- DFS might explore wrong direction first

**Try This:**
- Create ladder-like pattern of obstacles
- See which algorithm gets confused
- Greedy often performs well here

---

### Scenario 3: "The Trap" (Advanced)
**Setup:**
1. Start at top-left
2. Goal is surrounded by obstacles (leave one gap)
3. Obstacles form a small enclosed area

**What to Observe:**
- Greedy searches wrongly at first
- Then finds the only gap
- BFS explores systematically
- DFS might luck out or search a long time
- Notice the exploration pattern differences

**Expected Behavior:**
- Greedy: Quick once it finds the gap (very efficient)
- BFS: Thorough, systematic exploration
- DFS: Can be very slow approaching from wrong side

---

### Scenario 4: "The Dead Ends" (Expert)
**Setup:**
1. Create multiple roads with dead ends
2. Start at one end
3. Goal at another end
4. Leave only one correct path

**What to Observe:**
- DFS often explores dead ends (bad)
- BFS explores evenly (good but slow)
- Greedy explores wrong directions (bad initially)
- UCS same as BFS here

**Key Insight:**
- Dead ends show why heuristics matter
- Shows BFS limitations in large spaces

---

## 🧪 Performance Comparison Tests

### Test 1: Path Length
**Question**: Which algorithm finds a longer path?
**Setup**: Simple L-shaped obstacle
**Expected**: 
- BFS: Shortest (≤12 steps)
- DFS: Variable (possibly longer)
- Greedy: Near shortest (≤13 steps)
- UCS: Same as BFS

### Test 2: Nodes Explored
**Question**: Which explores fewer nodes?
**Setup**: Open grid with simple path
**Expected Ranking**:
1. Greedy: Fewest (explores toward goal)
2. UCS: Medium (systematic)
3. BFS: More (uniform exploration)
4. DFS: Variable (depends on luck)

### Test 3: Execution Time
**Question**: Which is fastest?
**Expected**:
- Greedy: Fastest (fewest nodes)
- DFS: Fast for simple cases
- UCS: Medium (priority queue overhead)
- BFS: Slowest (explores everything)

### Test 4: Efficiency Ratio
**Formula**: Path Length / Explored Nodes × 100
**What It Means**: % of explored nodes that led to path
**Expected Ranking**:
1. Greedy: Highest (30-40%)
2. UCS: Good (20-30%)
3. BFS: Lower (10-20%)
4. DFS: Variable

---

## 🎛️ Control Tips

### Animation Speed Slider
- **Drag Right (Slow)**: Step-by-step execution
- **Drag Left (Fast)**: Quick overview
- **Recommendation**: Start slow to understand algorithm

### Clear Path Button
- Removes visited and path cells
- Keeps obstacles, start, goal
- Good for running multiple algorithms on same setup

### Reset Grid Button
- Clears everything
- Start fresh with new scenario
- Use between different test cases

---

## 🔍 What to Look For

### Exploration Pattern
- **BFS**: Circular/expanding rings
- **DFS**: Deep lines along one path
- **Greedy**: Mostly toward goal with occasional detours
- **UCS**: Similar to BFS for equal costs

### Path Quality
- **BFS**: Shortest possible ✓
- **DFS**: Often suboptimal ✗
- **Greedy**: Often close to shortest
- **UCS**: Shortest (using cost) ✓

### Speed Feel
- **BFS**: Steady, systematic
- **DFS**: Erratic, deep exploration
- **Greedy**: Targeted, heads toward goal
- **UCS**: Controlled by cost priority

---

## 💡 Learning Insights

### Why BFS for Shortest Paths?
- Explores level by level
- First to reach goal = shortest path
- Like ripples in water expanding uniformly

### Why DFS Fails Sometimes?
- Goes as deep as possible
- Might go wrong direction first
- Gets stuck down dead ends

### Why Greedy is Fast?
- Uses heuristic (Manhattan distance)
- Always picks node closest to goal
- Misses optimal path but finds A path

### Why UCS Works?
- Expands by cost, not distance
- For equal costs = same as BFS
- For different costs = finds optimal

---

## 📊 Reading the Results

### Path Length
- Shorter = Better (less distance)
- All algorithms should find same length on unweighted grid
- DFS might be longer

### Explored Nodes
- Fewer = More Efficient (fewer calculations)
- Greedy explores fewer nodes
- BFS explores most nodes

### Execution Time
- Micro/milliseconds (very fast)
- Difference visible with animation off
- Greedy usually fastest

### Efficiency Percent
- Higher = Better (% of nodes led to path)
- Greedy: 30-40% (very efficient)
- BFS: 10-20% (explores thoroughly)

---

## 🚀 Advanced Experiments

### Experiment 1: Heuristic Effect
- Add obstacles directly between start and goal
- Greedy will waste time exploring around them
- Shows heuristic blindness to obstacles

### Experiment 2: Dead End Valleys
- Create enclosed areas with narrow exit
- See how each algorithm handles dead ends
- DFS often gets trapped longest

### Experiment 3: Multiple Paths
- Create 3-4 different routes to goal
- See how algorithms choose between them
- BFS chooses any shortest path
- Greedy might pick suboptimal one

### Experiment 4: Very Long Path
- Make goal far away with minimal obstacles
- Greedy should absolutely dominate
- Shows heuristic power

---

## ⚡ Keyboard Tips

### Grid Interaction
- Click to add/remove obstacles
- First 2 clicks lock start/goal
- Slider controls animation speed

### Animation
- Slow speed: Understand algorithm step-by-step
- Fast speed: See overall pattern overview
- Medium speed: Balanced view

---

## 🎓 Teaching Applications

### For Students Learning Algorithms
1. Run Scenario 1 with slow animation
2. Explain why BFS finds shortest
3. Explain why Greedy is fast
4. Compare their exploration patterns

### For Understanding Heuristics
1. Show Greedy on Scenario 2
2. Show where heuristic fails
3. Explain Manhattan distance
4. Why it works here but not always

### For Data Structures
1. Show how queue vs stack matters
2. Visualize priority queue behavior
3. See real-world impact on search

---

## 🐛 Troubleshooting

### "No Path Found" Message
- **Cause**: Goal surrounded by obstacles
- **Solution**: Leave a gap in obstacles
- **Learning**: Shows unreachable goals

### Animation Seems Frozen
- **Cause**: Animation speed on maximum (slowest)
- **Solution**: Drag slider left to speed up
- **Tip**: Use slow speed to learn, fast for overview

### Path Looks Wrong
- **Cause**: DFS can find longer paths
- **Solution**: Try BFS to confirm optimality
- **Learning**: DFS doesn't guarantee shortest

### Same Results for All Algorithms
- **Cause**: Open grid with obvious path
- **Solution**: Add obstacles to create complexity
- **Learning**: Algorithms differ more in complex scenarios

---

## 🎯 Summary of Best Use Cases

| Algorithm | Best For | Avoid When |
|-----------|----------|-----------|
| **BFS** | Learning, unweighted graphs, guaranteed shortest | Large graphs, long paths |
| **DFS** | Mazes, memory efficiency | Need optimal path |
| **UCS** | Weighted graphs, optimal paths | All equal costs |
| **Greedy** | Speed matters, approximate OK, good heuristic | Need optimal path |

---

**Happy Pathfinding! 🚀**

For detailed algorithm explanations, see [README.md](README.md)
