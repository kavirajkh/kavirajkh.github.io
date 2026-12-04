import type { InterviewGuide } from './types';

/** Spoken answers and the level bar, keyed by question id. `say` uses the explain format. */
export const patternsInterview: Record<string, InterviewGuide> = {
  'two-sum': {
    say: `"Before I start: can I assume exactly one solution, do you want indices or values, and can I use an element twice?"
"The brute force checks every pair, which is O(n²). The repeated work is searching for the partner, so I'll remember what I've seen in a hash map from value to index."
"For each number I look up target minus that number. I check before inserting, so an element never pairs with itself."
"That is O(n) expected time and O(n) space. I'll trace [3, 3] with target 6 to confirm duplicates work."`,
    signal: 'Problem decomposition and the time-for-space trade-off.',
    average: 'Writes nested loops, or jumps to a map without saying why.',
    good: 'Names O(n²), moves to a one-pass hash map and states both complexities.',
    l5: 'Clarifies the contract first, explains why lookup comes before insert, and tests duplicates unprompted.',
    l6: 'Also compares sorting plus two pointers (O(1) extra space beyond the sort, but indices are lost unless kept), and discusses what changes if the data is streamed or too big for memory.',
  },
  'number-of-islands': {
    say: `"Do diagonals connect cells, and am I allowed to modify the grid?"
"This is counting connected components. Each land cell is a node and its four neighbours are edges."
"I scan the grid. On unvisited land I add one to the count and flood the whole island, marking cells as I reach them so none is queued twice."
"Every cell is handled a constant number of times, so O(m · n) time. Space is O(m · n) in the worst case for the stack or queue."
"I'd use an explicit queue, because recursive DFS can overflow the stack on a large all-land grid."`,
    signal: 'Recognizing a graph hidden in a grid.',
    average: 'Starts coding DFS without naming components, and misses bounds or visited checks.',
    good: 'Writes a correct flood fill and gives O(m · n).',
    l5: 'Frames it as connected components, asks before mutating the input, and weighs recursion depth against BFS.',
    l6: 'Extends it: Union-Find when land is added over time, and tiling with boundary merging when the grid does not fit on one machine.',
  },
  'valid-parentheses': {
    say: `"Can the string contain anything other than the six bracket characters?"
"The most recently opened bracket must close first, which is last in, first out, so I'll use a stack."
"I push openers. On a closer, the stack must be non-empty and its top must match. At the end the stack must be empty."
"O(n) time and O(n) space. My test cases: a lone closer, a lone opener, and ([)]."`,
    signal: 'Choosing a data structure from its ordering property, and edge-case care.',
    average: 'Counts brackets, which accepts ([)].',
    good: 'Uses a stack correctly after some prompting on edge cases.',
    l5: 'Justifies the stack from LIFO order and covers empty pop and leftover openers unprompted. Uses ArrayDeque.',
    l6: 'Generalizes to a configurable pair table, reports the position of the first error, and handles input read as a stream.',
  },
  'coin-change': {
    say: `"Is the supply of each coin unlimited, can the amount be zero, and what should I return if it can't be made?"
"Greedy is tempting but wrong: with coins 1, 3, 4 and amount 6 it gives 4+1+1, while 3+3 is better."
"So I define dp[a] as the fewest coins that make a. dp[0] is 0, and dp[a] is 1 plus the smallest dp[a - coin] over usable coins."
"I fill amounts upward, using amount + 1 as the unreachable value to avoid overflow."
"O(amount × coins) time and O(amount) space."`,
    signal: 'Disproving greedy and defining a DP state precisely.',
    average: 'Goes greedy, or recurses without memoization.',
    good: 'Writes the DP table with correct base case and return value.',
    l5: 'Gives a greedy counterexample first, states the state and transition in words before coding, and avoids Integer.MAX_VALUE + 1.',
    l6: 'Notes the running time is pseudo-polynomial (it grows with the amount, not its number of digits), offers BFS as an alternative view, and shows how to recover the coins used.',
  },
  'merge-intervals': {
    say: `"Do intervals that only touch, like [1,4] and [4,5], count as overlapping? Is the input sorted?"
"If I sort by start, anything that overlaps the current block must come next, so one sweep is enough."
"I extend the last merged interval when the next start is at most its end, taking the larger end. Otherwise I start a new one."
"O(n log n) for the sort, O(n) for the output. I'll test an interval fully inside another."`,
    signal: 'Using sorting to turn a pairwise problem into a single pass.',
    average: 'Compares every pair and merges repeatedly.',
    good: 'Sorts and sweeps, with the correct overlap condition.',
    l5: 'Settles the touching-endpoints rule, explains why sorting by start is sufficient, and handles containment.',
    l6: 'Discusses intervals arriving online (an ordered map such as TreeMap), and the follow-ups: insert interval and meeting rooms.',
  },
  'longest-substring-norepeat': {
    say: `"What is the character set: ASCII or full Unicode? Do you want the length or the substring?"
"Brute force checks every substring. But once a window has a repeat, extending it never fixes that, so I can slide a window."
"I store the last index of each character. When I meet one again inside the window, left jumps just past its old position, and never moves backward."
"O(n) time, and space proportional to the distinct characters. I'll trace abba, which catches the backward-jump bug."`,
    signal: 'Spotting a window invariant and maintaining it.',
    average: 'Checks all substrings with a set.',
    good: 'Writes a sliding window that shrinks with a set, O(n).',
    l5: 'States the invariant, jumps left with max, and picks abba as the test.',
    l6: 'Separates char from code point for Unicode, and shows the same template solving "at most K distinct" variants.',
  },
  'course-schedule': {
    say: `"Can there be duplicate pairs or a course that requires itself?"
"Courses are nodes and each prerequisite is a directed edge. Everything can be finished exactly when there is no cycle."
"I'll use Kahn's algorithm: count incoming edges, queue the courses with none, and remove them one by one."
"If I process all courses there is no cycle. Otherwise the remaining ones are in a cycle or depend on one."
"O(V + E) time and space."`,
    signal: 'Modelling dependencies as a graph and detecting cycles.',
    average: 'Uses a plain visited set in DFS and reports false cycles.',
    good: 'Implements Kahn or three-color DFS correctly.',
    l5: 'Models the graph aloud with edge direction, explains why unprocessed nodes prove a cycle, and returns the order if asked.',
    l6: 'Relates it to build systems: reporting the actual cycle, running each zero-in-degree layer in parallel, and handling dependencies that change.',
  },
  'top-k-frequent': {
    say: `"Is k always valid, how should ties be broken, and does output order matter?"
"First I count with a hash map. Sorting the counts would be O(m log m) for m distinct values."
"I only need k of them, so I keep a min-heap of size k and evict the smallest count: O(n + m log k)."
"If you want linear time, I can bucket values by frequency, since no count exceeds n."`,
    signal: 'Comparing several correct solutions and choosing by constraints.',
    average: 'Counts, then sorts everything.',
    good: 'Uses a size-k min-heap and gives the complexity.',
    l5: 'Offers heap and bucket sort, and picks one with a reason based on n and k.',
    l6: 'Takes it to streams and scale: count-min sketch with a heap for approximate answers, and partitioning by key so per-node results merge correctly.',
  },
  'best-time-stock': {
    say: `"Only one buy and one sell, with the sell later? If prices only fall, do I return 0?"
"For each day as the selling day, the best purchase is the cheapest earlier price."
"So I keep the minimum so far and the best profit, updating both in one pass."
"O(n) time and O(1) space. I'll check a falling array and a single price."`,
    signal: 'Reducing O(n²) pairs to a running aggregate.',
    average: 'Tries all pairs, or takes the maximum minus the minimum regardless of order.',
    good: 'Writes the one-pass solution.',
    l5: 'Explains the invariant (cheapest price before today) and covers the no-profit case.',
    l6: 'Handles the variations: unlimited trades, at most k trades, fees or cooldown, as a small state machine DP.',
  },
  'search-rotated': {
    say: `"Are the values distinct? What do I return if the target is missing?"
"O(log n) means binary search, even though the array is rotated."
"At any mid, at least one half is sorted. I compare nums[lo] with nums[mid] to find which."
"If the target lies within that half's range I search it, otherwise the other half."
"O(log n) time, O(1) space. I'll test no rotation, two elements, and a missing target."`,
    signal: 'Adapting binary search while keeping a correct invariant.',
    average: 'Scans linearly, or patches index errors by trial and error.',
    good: 'Finds the sorted half and gets a working solution.',
    l5: 'States the invariant, gets the inclusive comparisons right first time, and tests small arrays.',
    l6: 'Explains why duplicates force O(n) in the worst case, and generalizes to searching on any monotonic condition.',
  },
  'three-sum': {
    say: `"Should triplets be unique by value, and may I reorder the array?"
"Checking all triples is O(n³). If I sort, I can fix one number and find the other two with pointers from both ends."
"I skip repeated values for the fixed number and after each match, so duplicates are never generated."
"O(n²) time. Extra space depends on the sort, apart from the output."`,
    signal: 'Reducing a harder problem to a known one and handling duplicates.',
    average: 'Writes three loops and removes duplicates with a set at the end.',
    good: 'Sorts and uses two pointers, fixing duplicate bugs when shown.',
    l5: 'Explains why each pointer move is safe and builds duplicate skipping in from the start.',
    l6: 'Generalizes to kSum by recursion and weighs sorting against a hash approach when the input cannot be modified.',
  },
  'climbing-stairs': {
    say: `"Is the step size always 1 or 2, and how large can n be?"
"The last move was either one step or two, so ways(n) is ways(n-1) plus ways(n-2)."
"Plain recursion repeats work exponentially. I only need the last two values, so I loop with two variables."
"O(n) time, O(1) space. The count overflows int beyond n = 45."`,
    signal: 'Deriving a recurrence and optimizing it.',
    average: 'Writes exponential recursion.',
    good: 'Memoizes or builds a DP array.',
    l5: 'Derives the recurrence from the last move, uses O(1) space and raises overflow.',
    l6: 'Handles any set of step sizes, and mentions matrix exponentiation for O(log n) arithmetic steps.',
  },
  'house-robber': {
    say: `"Are all amounts non-negative, and are the houses in a line, not a circle?"
"Taking the biggest values greedily fails, for example 2, 3, 2: the middle gives 3 but the ends give 4."
"At each house I either skip it, keeping the previous best, or rob it and add the best from two back."
"O(n) time and O(1) space with two variables."`,
    signal: 'Defining a take-or-skip DP.',
    average: 'Sums odd and even positions.',
    good: 'Writes the correct DP array.',
    l5: 'Disproves greedy, states what each variable means and compresses the space.',
    l6: 'Covers the circular version (run twice, excluding one end each time) and the tree version (return both choices per node).',
  },
  'level-order': {
    say: `"Should the result be a list per level, and what do I return for an empty tree?"
"Grouping by depth suggests breadth-first search with a queue."
"At the start of each round the queue holds exactly one level, so I record its size and process that many nodes."
"O(n) time. The queue holds at most one level plus the next, so O(n) space."`,
    signal: 'Clean traversal using a queue invariant.',
    average: 'Prints nodes in BFS order without separating levels.',
    good: 'Separates levels correctly using the size.',
    l5: 'States the invariant, handles a null root and uses ArrayDeque.',
    l6: 'Adapts it to zigzag and right side view, and compares a DFS-by-depth version for memory use on wide versus deep trees.',
  },
  'reverse-linked-list': {
    say: `"Singly linked, and may I change the nodes in place?"
"I walk the list with prev and cur. I save cur.next before overwriting it, point cur back to prev, then advance."
"When cur is null, prev is the new head."
"O(n) time, O(1) space. I'll check an empty list and a single node."`,
    signal: 'Careful pointer manipulation.',
    average: 'Copies values into an array and rebuilds.',
    good: 'Reverses in place after fixing a lost-pointer bug.',
    l5: 'Narrates the pointer order, writes it correctly first time and can give the recursive version with its O(n) stack cost.',
    l6: 'Extends to reversing a range or groups of k, and discusses what concurrent readers would see during in-place mutation.',
  },
  'linked-list-cycle': {
    say: `"Do you only need yes or no, and is O(1) extra space required?"
"A set of visited nodes works with O(n) space. For O(1), I use a slow and a fast pointer."
"If there is a cycle, the gap between them shrinks by one each step inside it, so they must meet."
"If fast reaches null, there is no cycle. O(n) time."`,
    signal: 'Knowing and justifying the two-pointer technique.',
    average: 'Uses a set only.',
    good: "Writes Floyd's algorithm with correct null checks.",
    l5: 'Proves why the pointers must meet and compares node references, not values.',
    l6: 'Finds where the cycle starts and explains the distance argument, then applies it to Find the Duplicate Number.',
  },
  'validate-bst': {
    say: `"Are duplicate values allowed? Can values reach the integer limits?"
"Checking each node against only its children is not enough, because the rule covers whole subtrees."
"So I pass down an open range: going left tightens the upper bound, going right the lower bound."
"I use null or long bounds so Integer.MIN_VALUE and MAX_VALUE still work. O(n) time, O(h) space."`,
    signal: 'Understanding a global invariant, not a local one.',
    average: 'Compares each node with its immediate children.',
    good: 'Uses bounds or inorder traversal correctly.',
    l5: 'Shows the counterexample for the local check and handles extreme values and duplicates.',
    l6: 'Compares both methods, offers an iterative inorder for deep trees and discusses repairing a BST with two swapped nodes.',
  },
  subsets: {
    say: `"Are the numbers distinct, and does the output order matter?"
"Each element is either in or out, giving 2^n subsets, so any solution is at least that big."
"I backtrack: record a copy of the path, then for each later index add it, recurse and remove it."
"O(n · 2^n) time including the copies, O(n) recursion space besides the output."`,
    signal: 'Systematic enumeration with backtracking.',
    average: 'Adds the live path to the result and gets empty lists.',
    good: 'Writes correct backtracking.',
    l5: 'Explains the choose, explore, undo cycle and counts copy cost in the complexity.',
    l6: 'Offers the iterative and bitmask forms, handles duplicates, and suggests a lazy iterator when 2^n results should not be held in memory.',
  },
  'kth-largest-array': {
    say: `"Is it the kth largest counting duplicates, not the kth distinct value? May I modify the array?"
"Sorting is O(n log n). I only need the top k, so a min-heap of size k gives O(n log k)."
"The smallest of those k sits on top, and that is the answer."
"Quickselect is O(n) on average with a random pivot, but O(n²) in the worst case."`,
    signal: 'Selecting an algorithm by its trade-offs.',
    average: 'Sorts and indexes.',
    good: 'Uses a size-k heap correctly.',
    l5: 'Presents heap and quickselect with average and worst cases and chooses based on the constraints.',
    l6: 'Discusses streaming data (heap wins), many equal values (three-way partition) and selection across several machines.',
  },
  'daily-temperatures': {
    say: `"Strictly warmer? And 0 when there is no such day?"
"Looking ahead from every day is O(n²). Instead I keep the days still waiting for a warmer one."
"They sit on a stack with non-increasing temperatures. A warmer day pops each colder one and records the gap."
"Each index is pushed and popped at most once, so O(n) time and O(n) space."`,
    signal: 'Recognizing next-greater-element and amortized analysis.',
    average: 'Uses nested loops.',
    good: 'Implements a monotonic stack of indices.',
    l5: 'States the stack invariant and explains why the nested while loop is still O(n).',
    l6: 'Handles temperatures as a stream, and mentions a right-to-left jumping method with O(1) extra space.',
  },
  'group-anagrams': {
    say: `"Only lowercase letters? Does group order matter?"
"Anagrams share a canonical form, so I use it as a hash map key."
"Sorting each word costs O(k log k). With 26 letters, a count signature costs O(k)."
"Total O(n · k) with counts. I put separators between counts so 1,11 and 11,1 differ."`,
    signal: 'Designing a good hash key.',
    average: 'Compares every pair of words.',
    good: 'Groups by sorted word.',
    l5: 'Compares both keys, avoids ambiguous signatures and uses computeIfAbsent.',
    l6: 'Discusses Unicode, and partitioning by key hash to group a data set across machines.',
  },
  'max-subarray': {
    say: `"Must the subarray be non-empty? Can all values be negative?"
"For the best sum ending at each index, I either extend the previous run or start fresh here."
"I keep that running value and the best overall, both initialized to the first element."
"O(n) time, O(1) space. I'll test an all-negative array."`,
    signal: 'Defining DP state and handling negatives.',
    average: 'Tries every subarray.',
    good: 'Writes Kadane but starts best at 0.',
    l5: 'Derives Kadane from the state definition and handles all-negative input.',
    l6: 'Returns the indices, solves the circular version and shows the divide-and-conquer form that merges across partitions.',
  },
  'lru-cache': {
    say: `"What capacity, does put on an existing key count as a use, and must it be thread-safe?"
"I need O(1) lookup and O(1) reordering: a hash map to nodes of a doubly linked list."
"Get and put move the node to the front. On overflow I remove the tail and its map entry, so the node stores its key."
"Sentinel head and tail nodes remove null cases. O(1) average per operation."`,
    signal: 'Composing data structures behind a clean API.',
    average: 'Scans a list to find the oldest entry.',
    good: 'Builds map plus list with some pointer fixes.',
    l5: 'Explains why each structure is needed, writes small helpers and mentions LinkedHashMap with access order.',
    l6: 'Discusses concurrency (even get mutates), lock striping or approximate LRU, TTLs, and when LFU suits the workload better.',
  },
  'word-break': {
    say: `"Can dictionary words be reused, and how long is the string?"
"Greedy longest match can fail, so I need to consider every split."
"dp[i] means the first i characters can be segmented. It is true if some dp[j] is true and substring j to i is a word."
"With a hash set this is O(n²) checks, and substring and hashing add up to another factor of n."`,
    signal: 'Prefix DP and honest complexity.',
    average: 'Backtracks without memoization.',
    good: 'Writes the DP correctly.',
    l5: 'Defines the state clearly, limits j by the longest word length and counts substring cost.',
    l6: 'Compares a trie to avoid building substrings, and returns all segmentations while warning the output can be exponential.',
  },
  'product-except-self': {
    say: `"Division is not allowed. Can the array contain zeros, and will products fit in int?"
"Each answer is the product to the left times the product to the right."
"I write left products into the output, then sweep from the right with one running variable."
"O(n) time and O(1) extra space besides the output."`,
    signal: 'Precomputation with prefix and suffix.',
    average: 'Uses division and breaks on zeros.',
    good: 'Uses two extra arrays.',
    l5: 'Reduces to O(1) extra space and explains how zeros are handled naturally.',
    l6: 'Generalizes to any associative operation, and to updates between queries with a segment tree.',
  },
  'catch-coin-greedy': {
    say: `"Let me test the greedy rule on this case: it picks 4, 1, 1, which is three coins."
"3 plus 3 is two coins, so greedy is not optimal here."
"Choosing the largest coin can block a better combination, so I'll use DP over amounts."
"Greedy needs a proof for the specific coin set. One counterexample rules it out."`,
    signal: 'Challenging a plausible heuristic with evidence.',
    average: 'Accepts greedy because it usually works.',
    good: 'Says DP is needed.',
    l5: 'Produces the counterexample and then writes the DP.',
    l6: 'Explains canonical coin systems, how to argue greedy correctness by exchange, and why changing the coin set should trigger a re-check.',
  },
  'container-water': {
    say: `"The area is the distance times the shorter bar, correct?"
"All pairs is O(n²). I start with the widest pair and move inward."
"The shorter bar limits the area. Keeping it while narrowing can only do worse, so I discard it."
"O(n) time, O(1) space."`,
    signal: 'Justifying why a pointer move is safe.',
    average: 'Tries all pairs.',
    good: 'Uses two pointers by memory.',
    l5: 'Gives the elimination argument clearly, including equal heights.',
    l6: 'Contrasts it with Trapping Rain Water and explains the general idea of pruning a search space by dominance.',
  },
  'lca-binary-tree': {
    say: `"Are both nodes guaranteed to exist, and can a node be its own ancestor?"
"There is no ordering, so I search both subtrees."
"A call returns null, p, q or the ancestor. If both sides return something, the current node is the answer."
"O(n) time and O(h) stack space."`,
    signal: 'Reasoning about what recursion returns.',
    average: 'Treats it like a BST.',
    good: 'Writes the recursion but struggles to explain it.',
    l5: 'Defines the return contract and notes it relies on both nodes existing.',
    l6: 'Handles a missing node, parent pointers (like intersecting linked lists) and many queries with binary lifting.',
  },
  'max-depth-tree': {
    say: `"Is depth counted in nodes, so a single node is 1?"
"The depth of a tree is 1 plus the larger depth of its two subtrees, and an empty tree is 0."
"O(n) time, O(h) space, where h is n for a skewed tree."
"If it can be very deep, I'd switch to BFS or an explicit stack."`,
    signal: 'Recursion basics and awareness of limits.',
    average: 'Gets the base case wrong.',
    good: 'Writes correct recursion.',
    l5: 'States complexity in terms of height and raises stack overflow.',
    l6: 'Offers iterative versions with trade-offs and extends the same return pattern to diameter and balance checks.',
  },
  permutations: {
    say: `"Are the numbers distinct, and how large is n?"
"I fill one position at a time from the unused numbers, tracking them with a boolean array."
"When the path has length n, I save a copy, then undo each choice on the way back."
"There are n! results, so O(n · n!) time."`,
    signal: 'Backtracking with state restoration.',
    average: 'Generates repeats and filters them.',
    good: 'Writes working backtracking.',
    l5: 'Explains the state, restores it correctly and states the factorial bound.',
    l6: 'Handles duplicates by sorting and skipping, compares swap-based generation and produces the next permutation lazily.',
  },
  'combination-sum': {
    say: `"Can a number be reused, are all candidates positive and distinct?"
"I need the actual combinations, so this is backtracking."
"I pass a start index so order never repeats, and recurse with the same index to allow reuse."
"If I sort, I can stop once a candidate exceeds the remainder. Time is exponential."`,
    signal: 'Controlling the search tree and pruning.',
    average: 'Returns the same combination in different orders.',
    good: 'Uses a start index correctly.',
    l5: 'Explains i versus i + 1, prunes after sorting and says positivity is what guarantees termination.',
    l6: 'Separates listing, counting and minimizing, choosing backtracking or DP for each, and bounds the depth by target over smallest candidate.',
  },
  'rotting-oranges': {
    say: `"Is spread only in four directions? What if there are no fresh oranges?"
"All rotten oranges spread at once, so I start BFS with all of them queued."
"Each BFS level is one minute. I count fresh oranges and decrement as they rot."
"If any remain I return -1. O(m · n) time and space."`,
    signal: 'Multi-source BFS.',
    average: 'Rescans the grid every minute.',
    good: 'Writes BFS from all sources.',
    l5: 'Explains why one BFS per source is wrong or wasteful and avoids counting an extra minute.',
    l6: 'Frames it as a virtual source node, and discusses weighted spread times (Dijkstra) and large grids processed in tiles.',
  },
  'word-ladder': {
    say: `"Are all words the same length? Must the end word be in the list?"
"Words are nodes and a one-letter change is an edge. Fewest steps in an unweighted graph is BFS."
"I try every letter at every position and remove words from the set as I queue them."
"With N words of length L that is about O(26 · L² · N), because building a string costs L."`,
    signal: 'Implicit graph modelling.',
    average: 'Tries DFS and gets non-shortest paths.',
    good: 'Runs BFS with generated neighbours.',
    l5: 'Accounts for string cost, marks visited on enqueue and returns the number of words in the chain.',
    l6: 'Adds bidirectional BFS and wildcard buckets, and explains how to return all shortest paths.',
  },
  'clone-graph': {
    say: `"Is the graph connected, and can the node be null?"
"I need a new node for every original and the same wiring, and cycles mean I must remember what I copied."
"A map from original to clone does both. I create the clone before visiting neighbours."
"O(V + E) time, O(V) space."`,
    signal: 'Traversal with identity mapping.',
    average: 'Recurses forever on a cycle.',
    good: 'Uses a map correctly.',
    l5: 'Explains why the clone is stored before recursing and keys by node identity, not value.',
    l6: 'Offers an iterative version and discusses serializing the graph or copying it while it changes.',
  },
  'find-median-stream': {
    say: `"How many numbers, what range, and how often is the median read?"
"Sorting on every query is too slow. I only need the middle, so I split the data into two halves."
"A max-heap holds the lower half and a min-heap the upper, sizes differing by at most one."
"Insert is O(log n) and the median is O(1)."`,
    signal: 'Maintaining a balance invariant on a stream.',
    average: 'Keeps a sorted list with O(n) inserts.',
    good: 'Implements two heaps.',
    l5: 'States both invariants and rebalances in a simple fixed order.',
    l6: 'Discusses bounded ranges with counting, approximate quantile sketches for huge streams and supporting removals for a sliding window.',
  },
  'merge-k-lists': {
    say: `"Can some lists be empty, and may I reuse the nodes?"
"The next node is always the smallest of the k heads, so I keep the heads in a min-heap."
"I poll one, append it and push its successor."
"O(N log k) time and O(k) space. Merging in pairs gives the same time."`,
    signal: 'Scaling a two-way merge to k.',
    average: 'Collects all values and sorts.',
    good: 'Uses a heap correctly.',
    l5: 'Compares heap and divide and conquer and avoids a subtraction-based comparator.',
    l6: 'Connects to external merge sort and compaction, and discusses buffered reads when the lists live on disk.',
  },
  'longest-increasing-subsequence': {
    say: `"Strictly increasing? Do you need the length or the sequence?"
"A subsequence can skip elements, so a window does not work. dp ending at i gives O(n²)."
"Faster: keep tails[len], the smallest tail of any increasing subsequence of that length."
"I binary search where each value goes. O(n log n)."`,
    signal: 'Improving a DP with a monotonic structure.',
    average: 'Confuses it with a subarray.',
    good: 'Writes the O(n²) DP.',
    l5: 'Moves to O(n log n) and explains that tails is not itself the answer sequence.',
    l6: 'Reconstructs the sequence with parent indices and applies it to Russian doll envelopes.',
  },
  'unique-paths': {
    say: `"Only right and down moves, with no obstacles?"
"Each cell is reached from above or from the left, so I add those two counts."
"One row is enough because I update it in place. O(m · n) time, O(n) space."
"It is also a binomial coefficient, which is faster if overflow is managed."`,
    signal: 'Grid DP and space optimization.',
    average: 'Recurses without memoization.',
    good: 'Builds the 2D table.',
    l5: 'Compresses to one row and mentions the combinatorial formula.',
    l6: 'Handles obstacles and large answers with a modulus, and says when the formula stops applying.',
  },
  lcs: {
    say: `"Subsequence, not substring? Length only?"
"I compare prefixes. If the last characters match, I extend the diagonal result."
"Otherwise I drop one character from either string and take the larger."
"O(m · n) time and space, or two rows if only the length is needed."`,
    signal: 'Formulating two-sequence DP.',
    average: 'Matches characters greedily.',
    good: 'Writes the table correctly.',
    l5: 'Explains both transitions and sizes the table with an extra row and column.',
    l6: 'Reconstructs the string, mentions Hirschberg for linear space and relates it to diff tools and edit distance.',
  },
  'subarray-sum-k': {
    say: `"Can values be negative? Count subarrays, not just find one?"
"Negatives rule out a sliding window. A subarray sum is the difference of two prefix sums."
"For each prefix I count earlier prefixes equal to prefix minus k, then record the current one."
"The map starts with 0 seen once. O(n) expected time, O(n) space."`,
    signal: 'Rewriting a range condition as a lookup.',
    average: 'Checks every subarray.',
    good: 'Uses prefix sums with a map.',
    l5: 'Explains the seed entry and why lookup precedes insert.',
    l6: 'Adapts it to divisible-by-k and longest-length variants, and to 2D submatrices.',
  },
  'catch-window-negatives': {
    say: `"A sliding window assumes that adding elements never lowers the sum."
"With negatives, shrinking when the sum passes k can throw away a valid answer."
"For example, 3, -2 with k = 1: the window drops 3 as soon as the sum exceeds 1."
"I'd use prefix sums with a hash map of counts instead."`,
    signal: 'Knowing the precondition behind a technique.',
    average: 'Keeps patching the window.',
    good: 'Says negatives break it.',
    l5: 'Gives a concrete failing input and the correct replacement.',
    l6: 'States the monotonicity requirement generally and uses it to decide between window, prefix map and deque for related problems.',
  },
  'min-window-substring': {
    say: `"Do repeated characters in t need to be matched that many times? What if no window exists?"
"I grow the right edge until the window covers t, then shrink the left while it still does."
"A need count per character and a missing total tell me validity in O(1)."
"Each index moves forward only, so O(n + m) time."`,
    signal: 'Maintaining window validity efficiently.',
    average: 'Checks all substrings.',
    good: 'Writes a window that compares maps each step.',
    l5: 'Uses a missing counter, handles duplicates and builds the substring only once at the end.',
    l6: 'Discusses Unicode, very long streams where the text cannot be rewound, and filtering to relevant positions when t is small.',
  },
  'sliding-window-maximum': {
    say: `"Is k at most the array length?"
"Rescanning each window is O(n · k). A smaller older value can never be a maximum once a larger one arrives."
"So I keep a deque of indices with decreasing values and drop the front when it leaves the window."
"Each index enters and leaves once: O(n) time, O(k) space."`,
    signal: 'Discarding dominated candidates.',
    average: 'Rescans each window.',
    good: 'Uses a heap with lazy deletion.',
    l5: 'Implements the deque and explains domination and the amortized bound.',
    l6: 'Applies it to rate or metric windows over streams and to speeding up DP transitions.',
  },
  'koko-bananas': {
    say: `"One pile per hour at most, and is h at least the number of piles?"
"If a speed works, every faster speed works, so I can binary search the speed."
"The range is 1 to the largest pile. I check a speed by summing ceiling hours per pile."
"O(n log M). I keep the hour total in a long."`,
    signal: 'Seeing monotonicity in the answer space.',
    average: 'Tries speeds one by one.',
    good: 'Binary searches with a feasibility check.',
    l5: 'States the monotonic property and avoids off-by-one and overflow errors.',
    l6: 'Reuses the template for ship capacity and split array, framing it as capacity planning.',
  },
  'implement-trie': {
    say: `"Only lowercase letters? Roughly how many words?"
"Each node has children and a flag marking the end of a word."
"Search walks the characters and checks the flag. startsWith only needs the path."
"Each operation is O(L). An array of 26 is fast, a map saves space when sparse."`,
    signal: 'API design and memory trade-offs.',
    average: 'Stores words in a list or set.',
    good: 'Builds a working trie.',
    l5: 'Separates search from prefix and justifies the child representation.',
    l6: 'Discusses autocomplete with cached top results, compressed tries, concurrency and sharding by prefix.',
  },
  'redundant-connection': {
    say: `"If several edges could be removed, should I return the last in input order?"
"A tree with one extra edge has one cycle. I add edges one at a time with Union-Find."
"The first edge joining two already connected nodes closes the cycle."
"With path compression and union by size it is nearly O(n)."`,
    signal: 'Dynamic connectivity.',
    average: 'Runs DFS after every edge without noting the cost.',
    good: 'Writes Union-Find.',
    l5: 'Adds both optimizations and explains why the first failing union is the right edge.',
    l6: 'Handles the directed version (two parents or a cycle) and says why Union-Find does not support deletions easily.',
  },
  'pacific-atlantic': {
    say: `"Water flows to equal or lower neighbours, four directions?"
"Searching from every cell repeats work. I reverse the flow and start from each ocean's border."
"I climb to equal or higher cells, keeping one visited grid per ocean."
"Cells in both are the answer. O(m · n) time and space."`,
    signal: 'Reversing the direction of a search.',
    average: 'Runs DFS from each cell.',
    good: 'Reverses from the borders after a hint.',
    l5: 'Proposes the reversal unprompted and gets the comparison direction right.',
    l6: 'Generalizes to reachability from many targets and discusses incremental recomputation if heights change.',
  },
  'decode-ways': {
    say: `"Can the string contain leading zeros, and will the count fit in int?"
"The last letter used one digit or two."
"I add the count one back if that digit is not 0, and two back if the pair is from 10 to 26."
"Two variables suffice: O(n) time, O(1) space. I'll test 06, 10 and 30."`,
    signal: 'DP with validity conditions.',
    average: 'Ignores zeros.',
    good: 'Writes the DP and fixes zero cases when shown.',
    l5: 'Enumerates the zero cases up front and tests them.',
    l6: 'Extends to wildcard characters with a modulus, and structures the validity rules so they are easy to change.',
  },
  'jump-game': {
    say: `"Is each value a maximum, so shorter jumps are allowed?"
"I only need the farthest index reachable so far."
"I scan left to right. If an index is beyond it I return false, otherwise I extend it."
"O(n) time, O(1) space."`,
    signal: 'Finding and justifying a greedy choice.',
    average: 'Backtracks over every jump.',
    good: 'Uses DP.',
    l5: 'Gets to the greedy and argues that all positions up to the farthest are reachable.',
    l6: 'Solves minimum jumps as BFS-like levels and explains what change would break the greedy.',
  },
  'meeting-rooms-ii': {
    say: `"If one meeting ends when another starts, can they share a room?"
"The answer is the largest number of meetings running at once."
"I sort by start and keep a min-heap of end times. If the earliest end is at or before the next start, I reuse that room."
"O(n log n) time, O(n) space."`,
    signal: 'Modelling peak concurrency.',
    average: 'Compares all pairs and miscounts.',
    good: 'Uses a heap or sorted starts and ends.',
    l5: 'Settles the boundary rule, offers both methods and explains why only the earliest end matters.',
    l6: 'Assigns actual rooms, handles bookings arriving online and relates it to capacity planning.',
  },
  'contains-duplicate': {
    say: `"Is there a memory limit, and may I modify the array?"
"I add values to a set; the first failed add is a duplicate. That is O(n) expected time and O(n) space."
"If memory matters, sorting and checking neighbours costs O(n log n)."`,
    signal: 'Choosing between time and space.',
    average: 'Compares every pair.',
    good: 'Uses a hash set.',
    l5: 'Offers both approaches and picks one from the constraints.',
    l6: 'Discusses data larger than memory (partition by hash) and Bloom filters, which allow false positives.',
  },
  'valid-anagram': {
    say: `"Lowercase English letters only, or any Unicode?"
"If lengths differ it is false. Otherwise I count up for one string and down for the other, and all counts must be zero."
"O(n) time and constant space for a fixed alphabet."`,
    signal: 'Frequency counting and input assumptions.',
    average: 'Sorts both strings without discussing cost.',
    good: 'Counts with an array.',
    l5: 'Checks length first and handles the Unicode follow-up with a map.',
    l6: 'Raises code points and normalization, since the same visible text can have different encodings.',
  },
  'longest-consecutive': {
    say: `"Can there be duplicates? Is O(n) required?"
"Sorting is O(n log n), so I use a set."
"I only start counting at x when x minus 1 is absent, so each run is walked once."
"That makes it O(n) expected time despite the nested loop."`,
    signal: 'Amortized reasoning.',
    average: 'Sorts the array.',
    good: 'Uses a set with the start-of-run check.',
    l5: 'Explains why the inner loop totals O(n) and iterates the set to avoid duplicate work.',
    l6: 'Handles values arriving online with Union-Find or merged interval boundaries.',
  },
  'encode-decode-strings': {
    say: `"Can strings contain any character, including empty strings and an empty list?"
"A delimiter alone is unsafe because it may appear in the data."
"I write each string as its length, a #, then the content, and read exactly that many characters back."
"Linear in total size. Lengths are in Java chars, or bytes if this goes over the wire."`,
    signal: 'Designing an unambiguous protocol.',
    average: 'Joins with a rare separator.',
    good: 'Uses length prefixes.',
    l5: 'Tests empty strings and delimiters inside data.',
    l6: 'Discusses byte versus char lengths, fixed-width or varint headers, versioning and rejecting malformed input.',
  },
  'valid-sudoku': {
    say: `"Do I only validate filled cells, not solve the board?"
"I track seen digits for each row, column and box in one pass."
"The box index is (r / 3) * 3 + c / 3."
"The board is fixed at 81 cells, so this is constant time; for n by n it is O(n²)."`,
    signal: 'Clean state tracking and index math.',
    average: 'Scans three times with repeated code.',
    good: 'Does one pass with sets.',
    l5: 'Derives the box index and mentions bitmasks.',
    l6: 'Separates validation from solving and explains how the same bitmasks speed up a backtracking solver.',
  },
  'rotate-image': {
    say: `"Clockwise, square matrix, in place?"
"A clockwise rotation equals a transpose followed by reversing each row."
"I transpose only above the diagonal so I do not swap twice."
"O(n²) time, O(1) space."`,
    signal: 'Decomposing a transformation.',
    average: 'Copies into a new matrix.',
    good: 'Transposes and reverses.',
    l5: 'Verifies the direction on a 2 by 2 example.',
    l6: 'Compares four-way ring swaps with transpose for cache behaviour on large matrices.',
  },
  'spiral-matrix': {
    say: `"The matrix may be rectangular, correct?"
"I keep four boundaries and peel one layer at a time."
"After the top row and right column I re-check bounds before going left and up."
"O(m · n) time, O(1) extra space besides output."`,
    signal: 'Careful boundary control.',
    average: 'Patches duplicates after the fact.',
    good: 'Writes working boundary code.',
    l5: 'Tests a single row and a single column before finishing.',
    l6: 'Structures it as an iterator that yields cells lazily with constant state.',
  },
  'set-matrix-zeroes': {
    say: `"Is constant extra space required?"
"If I zero while scanning, new zeros spread wrongly."
"I use the first row and column as markers, with two flags for their original zeros."
"Mark, apply to the inner cells, then fix the first row and column. O(m · n)."`,
    signal: 'Reusing input as storage safely.',
    average: 'Makes a full copy.',
    good: 'Uses row and column sets.',
    l5: 'Reaches O(1) space and explains why order matters.',
    l6: 'Notes that mutating shared data is risky and discusses when the O(m + n) version is the better engineering choice.',
  },
  'missing-number': {
    say: `"Distinct values from 0 to n, exactly one missing?"
"The expected sum is n(n+1)/2, so the difference is the answer."
"XOR of all indices, all values and n does the same without overflow."
"O(n) time, O(1) space."`,
    signal: 'Using properties of the input range.',
    average: 'Sorts or uses a set.',
    good: 'Uses the sum formula.',
    l5: 'Mentions overflow and offers XOR.',
    l6: 'Extends to two missing numbers by splitting on a differing bit.',
  },
  'find-duplicate': {
    say: `"I must not modify the array and need O(1) space. Could the duplicate repeat more than twice?"
"Treating i to nums[i] as a next pointer gives a linked list, and the repeated value is where the cycle begins."
"I use Floyd: find a meeting point, then walk from the start and the meeting point together."
"O(n) time, O(1) space."`,
    signal: 'Mapping a problem onto cycle detection.',
    average: 'Uses a set despite the constraint.',
    good: 'Binary searches on the value range, O(n log n).',
    l5: 'Builds the linked-list view and explains why the entry is the duplicate.',
    l6: 'Compares all approaches against which constraint each breaks and proves the second phase.',
  },
  'valid-palindrome': {
    say: `"Ignore case and non-alphanumerics?"
"I use two pointers from the ends, skipping characters that do not count."
"O(n) time and O(1) space, without building a cleaned copy."`,
    signal: 'Pointer discipline.',
    average: 'Builds and reverses a cleaned string.',
    good: 'Uses two pointers.',
    l5: 'Guards the skip loops and tests a string of only punctuation.',
    l6: 'Discusses locale and Unicode case rules, and the one-deletion follow-up.',
  },
  'two-sum-sorted': {
    say: `"Exactly one solution, and are indices one-based?"
"Sorted input lets me use pointers at both ends."
"A sum that is too small means the left value cannot pair with anything, so I advance it."
"O(n) time, O(1) space."`,
    signal: 'Exploiting sorted order.',
    average: 'Uses a hash map.',
    good: 'Writes two pointers.',
    l5: 'Justifies discarding each element.',
    l6: 'Compares with binary search per element and picks by input shape, for example when one side is far larger.',
  },
  'trapping-rain-water': {
    say: `"Heights are non-negative and bars have width 1?"
"Water on a bar is the smaller of the tallest bars on each side, minus its height."
"Prefix and suffix maxima give O(n) space. With two pointers, I process the side with the smaller maximum because that bound is already known."
"O(n) time, O(1) space."`,
    signal: 'Optimizing a precomputation into pointers.',
    average: 'Scans both ways from each bar.',
    good: 'Uses prefix and suffix arrays.',
    l5: 'Reaches two pointers and explains why the smaller side is safe.',
    l6: 'Presents the stack solution too and discusses the 2D version with a boundary min-heap.',
  },
  'move-zeroes': {
    say: `"Must the order of non-zero values be kept, in place?"
"A write pointer marks the next slot for a non-zero value."
"I copy forward, then fill the rest with zeros. O(n), O(1)."`,
    signal: 'Read and write pointers.',
    average: 'Shifts elements repeatedly.',
    good: 'Uses two pointers.',
    l5: 'Keeps order and discusses minimizing writes.',
    l6: 'Generalizes to filtering by any predicate and to stable partitioning.',
  },
  'remove-duplicates-sorted': {
    say: `"Return the new length; contents past it do not matter?"
"Duplicates are adjacent, so I keep a value only if it differs from the last kept one."
"O(n) time, O(1) space. I'll handle an empty array."`,
    signal: 'In-place compaction.',
    average: 'Uses a set.',
    good: 'Uses a write index.',
    l5: 'States the invariant on the kept prefix.',
    l6: 'Generalizes to allowing at most k copies by comparing with the element k positions back.',
  },
  'longest-repeating-replace': {
    say: `"Uppercase letters only?"
"A window is valid if its size minus its most frequent count is at most k."
"I grow right and move left when invalid."
"I can keep a historical max count, since only a larger one can improve the answer. O(n)."`,
    signal: 'Window validity and a subtle optimization.',
    average: 'Tries every substring.',
    good: 'Writes the window recomputing the max over 26 letters.',
    l5: 'Explains why a stale max is still correct.',
    l6: 'Frames it as a general window with a cost budget and applies it to similar flip-at-most-k problems.',
  },
  'permutation-in-string': {
    say: `"Lowercase only?"
"A permutation has the same letter counts, so I slide a window of the pattern's length."
"I add one character and remove one each step. O(n) with a 26-count comparison."`,
    signal: 'Fixed-size windows.',
    average: 'Generates permutations.',
    good: 'Compares count arrays in a window.',
    l5: 'Tracks the number of matching letters for O(1) updates.',
    l6: 'Extends to finding all anagram positions in a stream and discusses hashing for large alphabets.',
  },
  'subarray-product-less-k': {
    say: `"All values positive? What if k is 1 or less?"
"Positive values make the product grow with the window, so I can shrink from the left."
"Each right end adds right - left + 1 subarrays. O(n)."`,
    signal: 'Counting with windows.',
    average: 'Checks all subarrays.',
    good: 'Writes the window.',
    l5: 'Explains the count formula and the k <= 1 guard.',
    l6: 'Notes why zeros or negatives change things and discusses logarithms with their precision risk.',
  },
  'largest-rectangle-histogram': {
    say: `"Bars have width 1 and non-negative heights?"
"For each bar I need the first shorter bar on both sides."
"An increasing stack finds both: when I pop, the current index is the right limit and the new top is the left."
"A final zero flushes the stack. O(n)."`,
    signal: 'Monotonic stack with boundary reasoning.',
    average: 'Expands from every bar.',
    good: 'Uses a stack after hints.',
    l5: 'Explains the width formula and the sentinel.',
    l6: 'Applies it to maximal rectangle in a binary matrix and compares with divide and conquer.',
  },
  'min-stack': {
    say: `"What should getMin do on an empty stack?"
"I store with each value the minimum at that depth."
"Popping restores the previous minimum automatically. All operations are O(1)."`,
    signal: 'Designing for constant-time queries.',
    average: 'Scans for the minimum.',
    good: 'Uses a second stack.',
    l5: 'Handles duplicate minimums correctly.',
    l6: 'Discusses the one-stack difference encoding with overflow risk, thread safety and a min queue.',
  },
  'car-fleet': {
    say: `"Distinct starting positions, and cars cannot pass?"
"I sort by position from nearest the target and compute each arrival time."
"A car that would arrive no later than the fleet ahead joins it; otherwise it leads a new fleet."
"O(n log n)."`,
    signal: 'Turning a simulation into a sorted sweep.',
    average: 'Simulates time steps.',
    good: 'Sorts and compares times.',
    l5: 'Explains why only the fleet ahead matters and handles ties.',
    l6: 'Avoids floating-point error with cross multiplication and discusses cars added over time.',
  },
  'eval-rpn': {
    say: `"Is the expression always valid, and which operators?"
"Numbers are pushed; an operator pops two and pushes the result."
"The first pop is the right operand. Division truncates toward zero. O(n)."`,
    signal: 'Stack evaluation and operand order.',
    average: 'Reverses the operands.',
    good: 'Evaluates correctly.',
    l5: 'Distinguishes negative numbers from the minus operator.',
    l6: 'Adds error handling and pluggable operators, and explains converting infix with the shunting-yard method.',
  },
  'generate-parentheses': {
    say: `"Return all strings for n pairs?"
"I add an open while opens are below n, and a close while closes are below opens."
"So every finished string is valid. The count is the nth Catalan number."`,
    signal: 'Pruning during construction.',
    average: 'Generates all strings and filters.',
    good: 'Backtracks with counters.',
    l5: 'Explains the invariant and Catalan growth.',
    l6: 'Offers a DP construction and lazy generation or ranking for large n.',
  },
  'binary-search': {
    say: `"Sorted ascending, possibly with duplicates? Which occurrence do you want?"
"I keep an invariant that the target, if present, is within lo to hi."
"mid is lo + (hi - lo) / 2 to avoid overflow. O(log n)."`,
    signal: 'Precision with invariants.',
    average: 'Has off-by-one bugs.',
    good: 'Writes exact search.',
    l5: 'States the invariant and writes lower bound if asked.',
    l6: 'Frames it as finding the first true of a predicate and reuses that template everywhere.',
  },
  'find-min-rotated': {
    say: `"Are the values distinct?"
"I compare mid with the right end. If mid is larger, the minimum is to its right; otherwise it is mid or left of it."
"O(log n)."`,
    signal: 'Choosing the right comparison.',
    average: 'Scans linearly.',
    good: 'Binary searches.',
    l5: 'Explains why comparing with the right end works for unrotated input.',
    l6: 'Handles duplicates by shrinking hi and explains the O(n) worst case.',
  },
  'search-2d-matrix': {
    say: `"Does each row start above the previous row's end?"
"Then the matrix is one sorted array, and index i maps to row i / n and column i % n."
"O(log(m · n))."`,
    signal: 'Seeing a 1D view.',
    average: 'Searches every row.',
    good: 'Binary searches rows then columns.',
    l5: 'Uses the index mapping cleanly.',
    l6: 'Contrasts the row-and-column sorted variant (staircase search) and discusses block locality on disk.',
  },
  'median-two-sorted': {
    say: `"Can one array be empty?"
"Merging is O(m + n). For logarithmic time I choose a split in the smaller array, which fixes the split in the other."
"It is right when both left maxima are at most the opposite right minima."
"Sentinels handle the ends. O(log min(m, n))."`,
    signal: 'Binary search on a partition.',
    average: 'Merges and takes the middle.',
    good: 'Describes the partition idea.',
    l5: 'Implements it with the smaller array and handles odd and even totals.',
    l6: 'Generalizes to the kth element, and to many sorted shards using value-range search.',
  },
  'time-based-kv': {
    say: `"Do timestamps for a key arrive in increasing order?"
"I map each key to a list of time and value pairs."
"Set appends; get binary searches for the latest time not after the query. O(1) append, O(log n) read."`,
    signal: 'API design over sorted history.',
    average: 'Scans the list.',
    good: 'Binary searches.',
    l5: 'Handles missing keys and mentions TreeMap for out-of-order writes.',
    l6: 'Connects to MVCC: concurrency, compaction, retention and spilling to disk.',
  },
  'capacity-ship': {
    say: `"Must packages ship in order?"
"A larger capacity never needs more days, so I binary search it."
"The range is the heaviest package to the total weight, and a greedy count checks each guess."
"O(n log(sum))."`,
    signal: 'Binary search on the answer.',
    average: 'Tries each capacity.',
    good: 'Binary searches with a check.',
    l5: 'Justifies both bounds and the monotonicity.',
    l6: 'Contrasts the unordered version, which becomes bin packing and is NP-hard.',
  },
  'merge-two-lists': {
    say: `"Reuse the existing nodes?"
"A dummy head avoids special cases. I attach the smaller node and advance."
"At the end I link the remaining list. O(n + m), O(1)."`,
    signal: 'Clean list code.',
    average: 'Copies into an array.',
    good: 'Merges iteratively.',
    l5: 'Uses a dummy head and keeps ties stable.',
    l6: 'Extends to k lists and external merging.',
  },
  'reorder-list': {
    say: `"In place, without changing values?"
"I find the middle, reverse the second half, then weave the two halves."
"I cut the first half to avoid a cycle. O(n), O(1)."`,
    signal: 'Composing known subroutines.',
    average: 'Uses an array of nodes.',
    good: 'Performs the three steps.',
    l5: 'Names the steps first, tests even and odd lengths and terminates the list.',
    l6: 'Writes helpers with clear contracts and discusses the trade-off against the simpler array version.',
  },
  'remove-nth-end': {
    say: `"Is n always valid?"
"I put a gap of n between two pointers from a dummy node."
"When fast reaches the last node, slow is just before the target. One pass, O(1) space."`,
    signal: 'Fixed-gap pointers.',
    average: 'Counts length, then walks again.',
    good: 'Does one pass.',
    l5: 'Handles removing the head through the dummy.',
    l6: 'Notes both versions do similar pointer work, and discusses when one pass matters, such as streamed data.',
  },
  'copy-random-list': {
    say: `"Random can point anywhere or be null?"
"With a map from original to copy, one pass creates nodes and a second wires pointers."
"For O(1) extra space I interleave copies, set random, then split."`,
    signal: 'Mapping identities during a deep copy.',
    average: 'Copies shallow references.',
    good: 'Uses a map.',
    l5: 'Offers interleaving and restores the original list.',
    l6: 'Weighs mutating the input against concurrency safety.',
  },
  'add-two-numbers': {
    say: `"Digits are stored least significant first?"
"I add digit by digit with a carry, using a dummy head."
"The loop continues while either list or the carry remains. O(max(m, n))."`,
    signal: 'Handling uneven input and carry.',
    average: 'Converts to integers and overflows.',
    good: 'Handles the carry.',
    l5: 'Uses one loop condition for all cases.',
    l6: 'Handles most-significant-first input with stacks and relates to big-number libraries.',
  },
  'invert-tree': {
    say: `"Modify in place?"
"I swap each node's children and recurse. O(n) time, O(h) space."`,
    signal: 'Basic recursion.',
    average: 'Struggles with the base case.',
    good: 'Writes the recursion.',
    l5: 'Offers a queue version for deep trees.',
    l6: 'Discusses returning a new tree for immutability and the cost of sharing nodes.',
  },
  'same-tree': {
    say: `"Same structure and same values?"
"Both null is true; one null is false; otherwise values match and both subtrees match."
"O(n), stopping at the first difference."`,
    signal: 'Paired recursion.',
    average: 'Compares traversals without null markers.',
    good: 'Writes the recursion.',
    l5: 'Orders base cases cleanly.',
    l6: 'Mentions subtree hashes for repeated comparisons, with verification on collisions.',
  },
  'right-side-view': {
    say: `"The last node on each level?"
"I do BFS and take the last node of each level."
"A DFS visiting right first and recording each new depth also works. O(n)."`,
    signal: 'Adapting traversal.',
    average: 'Follows only right children.',
    good: 'Uses BFS.',
    l5: 'Explains why the right-only walk fails.',
    l6: 'Compares memory of BFS and DFS by tree shape.',
  },
  'lca-bst': {
    say: `"Do both nodes exist?"
"The ancestor is where the two values split."
"If both are smaller I go left, if both larger I go right. O(h) time, O(1) space."`,
    signal: 'Using the BST ordering.',
    average: 'Solves it as a plain tree.',
    good: 'Uses the ordering.',
    l5: 'Writes it iteratively.',
    l6: 'Discusses unbalanced height and many queries or concurrent updates.',
  },
  'kth-smallest-bst': {
    say: `"Is k always valid?"
"Inorder visits a BST in sorted order, so I stop at the kth node."
"An explicit stack makes stopping easy. O(h + k)."`,
    signal: 'Traversal with early exit.',
    average: 'Collects all values.',
    good: 'Stops early.',
    l5: 'Writes iterative inorder.',
    l6: 'For frequent updates and queries, stores subtree sizes for O(h) selection.',
  },
  'build-tree-pre-in': {
    say: `"Are values unique?"
"The first preorder value is the root, and its position in inorder splits the sides."
"A value-to-index map avoids searching, giving O(n)."`,
    signal: 'Recursive reconstruction.',
    average: 'Slices arrays and searches each time.',
    good: 'Uses index ranges.',
    l5: 'Adds the map and explains why uniqueness matters.',
    l6: 'Says which traversal pairs determine a tree and why preorder with null markers suffices.',
  },
  'max-path-sum': {
    say: `"Must the path have at least one node? Can values be negative?"
"At each node I compute the best downward gain from each side, clipped at zero."
"The answer may use both sides, but I return only one to the parent. O(n)."`,
    signal: 'Separating the return value from the global answer.',
    average: 'Returns both branches upward.',
    good: 'Gets the recursion with hints.',
    l5: 'Explains the two quantities and starts the best at the minimum value.',
    l6: 'Reconstructs the path and generalizes to tree DP.',
  },
  'serialize-tree': {
    say: `"Any values, and must the format be readable?"
"Preorder with null markers records both values and shape."
"Decoding consumes tokens in the same order. O(n)."`,
    signal: 'Designing a round-trip format.',
    average: 'Omits null markers.',
    good: 'Implements preorder.',
    l5: 'Handles negative values and delimiters.',
    l6: 'Discusses compact binary encoding, versioning, depth limits and untrusted input.',
  },
  'subtree-of-another': {
    say: `"Must the match include all descendants?"
"I run a same-tree check at every node: O(m · n)."
"For linear time I can serialize both with null markers and delimiters, then use KMP."`,
    signal: 'Composing and improving solutions.',
    average: 'Matches values but ignores structure.',
    good: 'Writes the recursive check.',
    l5: 'States the worst case and offers serialization or hashing.',
    l6: 'Uses Merkle-style hashes for repeated queries and handles collisions.',
  },
  'balanced-tree': {
    say: `"Balanced at every node?"
"I compute height bottom-up and return -1 once a subtree is unbalanced."
"Each node is visited once: O(n)."`,
    signal: 'Avoiding repeated work.',
    average: 'Recomputes heights.',
    good: 'Returns height with a flag.',
    l5: 'Explains the improvement over the top-down version.',
    l6: 'Relates to AVL invariants and maintaining heights during updates.',
  },
  'diameter-tree': {
    say: `"Is the length counted in edges?"
"The longest path through a node is its left height plus right height."
"I return height upward and track the best globally. O(n)."`,
    signal: 'Post-order aggregation.',
    average: 'Only checks the root.',
    good: 'Writes the DFS.',
    l5: 'Clarifies edges versus nodes.',
    l6: 'Generalizes to N-ary trees and graphs that are trees, using two BFS passes.',
  },
  'last-stone-weight': {
    say: `"Equal stones both vanish?"
"I need the two largest repeatedly, so I use a max-heap."
"I push back the difference. O(n log n)."`,
    signal: 'Picking a priority queue.',
    average: 'Re-sorts every round.',
    good: 'Uses a max-heap.',
    l5: 'Uses reverseOrder and handles zero or one stone.',
    l6: 'Discusses bounded weights with bucket counting.',
  },
  'k-closest-points': {
    say: `"Any order, and how are ties handled?"
"I compare squared distances, so no square root."
"A max-heap of size k gives O(n log k); quickselect gives O(n) on average."`,
    signal: 'Top-k selection.',
    average: 'Sorts everything.',
    good: 'Uses a heap.',
    l5: 'Compares heap and quickselect and watches overflow.',
    l6: 'Discusses streams, and spatial indexes for repeated queries from different origins.',
  },
  'task-scheduler': {
    say: `"Do you need only the length, and each task takes one unit?"
"The most frequent task forms frames of size n + 1."
"The bound is (max - 1)(n + 1) + number of tasks at max, but never less than the task count."`,
    signal: 'Deriving a lower bound and showing it is reachable.',
    average: 'Simulates greedily without justification.',
    good: 'Simulates with a heap and queue.',
    l5: 'Derives the formula and explains why it is achievable.',
    l6: 'Discusses priorities, different durations and multiple workers, where the formula no longer holds.',
  },
  'design-twitter': {
    say: `"What scale should I assume, and is this in memory?"
"Each user has a list of tweets with a global counter, and a set of followees."
"The feed merges the newest tweets of each followee with a heap and stops at ten."`,
    signal: 'Object design plus k-way merge.',
    average: 'Sorts all tweets per request.',
    good: 'Merges with a heap.',
    l5: 'Handles self-follow and unfollow cleanly.',
    l6: 'Discusses fan-out on write versus read, the celebrity problem, caching and pagination.',
  },
  ipo: {
    say: `"At most k projects, and capital only grows?"
"I sort projects by required capital and push all affordable profits into a max-heap."
"Each round I take the best profit. O(n log n)."`,
    signal: 'Greedy with two ordered structures.',
    average: 'Rescans all projects each round.',
    good: 'Uses sorting and a heap.',
    l5: 'Argues why taking the best affordable one is optimal.',
    l6: 'Explains how negative profits or consumed capital would break the greedy.',
  },
  'subsets-ii': {
    say: `"The input may repeat values but subsets must be unique?"
"I sort, then skip a value equal to the previous one at the same depth."
"O(n · 2^n) in the worst case."`,
    signal: 'Preventing duplicate branches.',
    average: 'Uses a set of lists.',
    good: 'Sorts and skips.',
    l5: 'Explains i > start precisely.',
    l6: 'Offers counting by frequency as an alternative and applies the idea to permutations.',
  },
  'combination-sum-ii': {
    say: `"Each element used once, combinations unique?"
"I sort, recurse with i + 1, and skip equal siblings."
"I break once a value exceeds the remainder. Exponential time."`,
    signal: 'Constraint handling in backtracking.',
    average: 'Produces duplicates.',
    good: 'Skips duplicates.',
    l5: 'Contrasts with Combination Sum and prunes.',
    l6: 'Discusses meet-in-the-middle and DP if only a count is needed.',
  },
  'word-search': {
    say: `"Four directions, no cell reused?"
"From each matching start I DFS, marking the cell and restoring it afterward."
"About O(m · n · 3^L)."`,
    signal: 'Grid backtracking.',
    average: 'Forgets to unmark.',
    good: 'Writes correct DFS.',
    l5: 'States the bound and prunes by letter counts.',
    l6: 'Reverses the word when its end is rarer and moves to a trie for many words.',
  },
  'palindrome-partitioning': {
    say: `"Return every partition?"
"I choose each palindromic prefix and recurse on the rest."
"A DP table can precompute palindromes. There can be 2^(n-1) partitions."`,
    signal: 'Backtracking with precomputation.',
    average: 'Checks only whole splits.',
    good: 'Backtracks correctly.',
    l5: 'Adds the table and states output-bound complexity.',
    l6: 'Switches to DP for the minimum cuts variant.',
  },
  'letter-combinations-phone': {
    say: `"Digits 2 to 9 only, and empty input returns an empty list?"
"Each digit is a level of a decision tree."
"I build with a StringBuilder and undo. Up to O(4^n · n)."`,
    signal: 'Basic backtracking.',
    average: 'Hardcodes nested loops.',
    good: 'Recurses correctly.',
    l5: 'Handles empty input and states the bound.',
    l6: 'Offers a lazy iterator and counting without generating.',
  },
  'n-queens': {
    say: `"All solutions or just the count?"
"I place one queen per row."
"Sets for columns and the two diagonals, r - c and r + c, give O(1) conflict checks."
"The search is bounded by roughly n!."`,
    signal: 'Constraint modelling.',
    average: 'Scans the board for conflicts.',
    good: 'Uses sets.',
    l5: 'Derives the diagonal keys.',
    l6: 'Uses bitmasks, symmetry and splitting the first row across threads.',
  },
  'add-search-word': {
    say: `"Only dots as wildcards?"
"I store words in a trie. A dot tries every child."
"Exact search is O(L); heavy wildcard searches can visit much of the trie."`,
    signal: 'Trie with branching search.',
    average: 'Matches against a list with regex.',
    good: 'Implements it.',
    l5: 'States the worst case.',
    l6: 'Discusses indexing by length, limits on wildcard queries and concurrency.',
  },
  'word-search-ii': {
    say: `"Can words share prefixes, and should each be reported once?"
"Searching per word repeats work, so I put all words in a trie and DFS the grid once per start."
"I clear a found word and prune empty branches."`,
    signal: 'Sharing work across queries.',
    average: 'Runs Word Search per word.',
    good: 'Uses a trie.',
    l5: 'Adds deduplication and pruning.',
    l6: 'Discusses memory versus speed and splitting start cells across workers.',
  },
  'course-schedule-ii': {
    say: `"Any valid order is acceptable?"
"This is topological sort with Kahn's algorithm, recording nodes as they leave the queue."
"If fewer than all are recorded, there is a cycle. O(V + E)."`,
    signal: 'Producing an ordering.',
    average: 'Guesses an order by sorting.',
    good: 'Implements Kahn.',
    l5: 'Gets edge direction right and returns empty on cycles.',
    l6: 'Uses a priority queue for a deterministic order and layers for parallel scheduling.',
  },
  'number-of-provinces': {
    say: `"The matrix is symmetric?"
"This counts connected components with DFS or Union-Find."
"Reading the matrix is O(n²)."`,
    signal: 'Component counting.',
    average: 'Counts edges.',
    good: 'Uses DFS or Union-Find.',
    l5: 'Notes the matrix fixes the cost.',
    l6: 'Compares for incremental edges and distributed label propagation.',
  },
  'graph-valid-tree': {
    say: `"Undirected, with no duplicate edges?"
"A tree has exactly n - 1 edges and is connected, or equivalently also has no cycle."
"I check the count, then union each edge and reject a repeated root."`,
    signal: 'Knowing the defining properties.',
    average: 'Checks only for cycles.',
    good: 'Checks cycles and connectivity.',
    l5: 'Uses the edge count to simplify.',
    l6: 'Discusses the directed version: one root and one parent per other node.',
  },
  'accounts-merge': {
    say: `"Same name alone does not mean the same person?"
"Shared emails connect accounts, so I union them."
"Then I group emails by root and sort each group. About O(N log N)."`,
    signal: 'Modelling identity as connectivity.',
    average: 'Merges by name.',
    good: 'Uses DFS or Union-Find.',
    l5: 'Handles transitive merges.',
    l6: 'Discusses entity resolution at scale, incremental merges and undoing a bad merge.',
  },
  'network-delay': {
    say: `"Weights non-negative and edges directed?"
"The answer is the largest shortest-path distance from the source."
"I use Dijkstra with a heap and skip stale entries. O(E log V)."
"Any unreached node gives -1."`,
    signal: 'Weighted shortest paths.',
    average: 'Uses plain BFS.',
    good: 'Implements Dijkstra.',
    l5: 'Explains why negative weights break it.',
    l6: 'Compares Bellman-Ford and 0-1 BFS and relates to routing changes.',
  },
  'cheapest-flights-k': {
    say: `"At most k stops means k + 1 edges?"
"Cost alone is not enough because the stop limit matters."
"I run k + 1 Bellman-Ford rounds from a copy of the previous distances. O(kE)."`,
    signal: 'Adding a constraint to shortest paths.',
    average: 'Uses plain Dijkstra.',
    good: 'Uses BFS or Bellman-Ford.',
    l5: 'Explains why the copy is needed.',
    l6: 'Compares Dijkstra over (city, stops) states and when each is faster.',
  },
  'alien-dictionary': {
    say: `"Is the given order guaranteed valid?"
"Adjacent words give one rule at their first differing letter."
"I topologically sort. A longer word before its own prefix, or a cycle, is invalid."`,
    signal: 'Extracting a graph from data.',
    average: 'Compares all letters of all words.',
    good: 'Builds edges and sorts.',
    l5: 'Covers the prefix case and isolated letters.',
    l6: 'Reports whether the order is unique and what contradicts it.',
  },
  'min-cost-connect-points': {
    say: `"Distance is Manhattan?"
"This is a minimum spanning tree on a complete graph."
"Prim with an array is O(n²), better here than sorting all n² edges."`,
    signal: 'Choosing an MST algorithm.',
    average: 'Connects nearest neighbours greedily.',
    good: 'Uses Kruskal or Prim.',
    l5: 'Picks array Prim for a dense graph.',
    l6: 'Mentions geometric edge reduction and clustering by cutting MST edges.',
  },
  'surrounded-regions': {
    say: `"Regions touching the border are never captured?"
"So I start from border O cells and mark everything connected as safe."
"Then I flip the other O cells and restore the marks. O(m · n)."`,
    signal: 'Solving the complement.',
    average: 'Tests each region separately.',
    good: 'Floods from the border.',
    l5: 'Avoids recursion overflow.',
    l6: 'Discusses Union-Find with a virtual border node and tiled processing.',
  },
  'house-robber-ii': {
    say: `"The first and last houses are adjacent?"
"At most one of them can be taken, so I solve twice: excluding the first, then the last."
"I handle one house separately. O(n), O(1)."`,
    signal: 'Reducing to a solved problem.',
    average: 'Adds special flags and errs.',
    good: 'Runs two linear passes.',
    l5: 'Argues the two cases cover every solution.',
    l6: 'Applies the break-the-cycle technique to other circular problems.',
  },
  'coin-change-ii': {
    say: `"Do different orders count once?"
"Yes, so I loop over coins outside and amounts inside."
"dp[0] is 1 and dp[a] adds dp[a - coin]. O(amount × coins)."`,
    signal: 'Loop order and its meaning.',
    average: 'Counts permutations.',
    good: 'Gets the right order.',
    l5: 'Explains why the order changes the count.',
    l6: 'Contrasts with Combination Sum IV and discusses overflow with modulus.',
  },
  'edit-distance': {
    say: `"Insert, delete and replace each cost 1?"
"dp[i][j] is the cost between two prefixes."
"Equal characters carry the diagonal; otherwise 1 plus the smallest of three neighbours."
"O(m · n), reducible to two rows."`,
    signal: 'Defining a 2D DP.',
    average: 'Compares position by position.',
    good: 'Writes the table.',
    l5: 'Explains what each neighbour means.',
    l6: 'Discusses weighted costs, bounded-distance banding and fuzzy search.',
  },
  'partition-equal-subset': {
    say: `"All values positive integers?"
"An odd total is impossible. Otherwise I look for a subset summing to half."
"I iterate sums downward so each number is used once. O(n × sum)."`,
    signal: 'Recognizing 0/1 knapsack.',
    average: 'Splits greedily.',
    good: 'Writes subset sum.',
    l5: 'Explains the downward loop.',
    l6: 'Notes pseudo-polynomial time and bitset optimization.',
  },
  'target-sum': {
    say: `"Every number must get a sign?"
"If P is the positive group, P equals (total + target) / 2."
"So I count subsets with that sum, after checking parity and range. O(n × P)."`,
    signal: 'Algebraic reduction.',
    average: 'Tries all 2^n signs.',
    good: 'Memoizes index and sum.',
    l5: 'Derives the subset form.',
    l6: 'Handles zeros and compares memo and knapsack costs.',
  },
  'longest-palindromic-substring': {
    say: `"Return the substring itself?"
"A palindrome grows from its center, and there are 2n - 1 centers."
"O(n²) time, O(1) space."`,
    signal: 'Choosing a simple efficient method.',
    average: 'Checks all substrings in O(n³).',
    good: 'Expands around centers.',
    l5: 'Handles even lengths cleanly.',
    l6: "Mentions Manacher's O(n) and when it is worth the complexity.",
  },
  'palindromic-substrings': {
    say: `"Count by position, so repeats count separately?"
"I expand from each center and count every successful step."
"O(n²) time, O(1) space."`,
    signal: 'Reusing center expansion.',
    average: 'Checks every substring.',
    good: 'Expands both center types.',
    l5: 'Compares with the DP table.',
    l6: 'Mentions Manacher and palindromic trees for streaming.',
  },
  'gas-station': {
    say: `"Is the answer unique when it exists?"
"If total gas is below total cost, there is none."
"When the tank goes negative, no station in that stretch can be the start, so I restart after it. O(n)."`,
    signal: 'Proving a greedy.',
    average: 'Simulates from every station.',
    good: 'Writes the one pass.',
    l5: 'Explains why the whole stretch is skipped.',
    l6: 'Gives a short proof of existence and links to minimum prefix sum.',
  },
  'min-cost-climbing': {
    say: `"May I start at step 0 or 1, and the top is past the last step?"
"The cost to leave step i is its cost plus the cheaper of the two before."
"The answer is the smaller of the last two. O(n), O(1)."`,
    signal: 'Precise DP definition.',
    average: 'Goes greedy.',
    good: 'Writes the DP.',
    l5: 'Defines the state exactly to avoid off-by-one.',
    l6: 'Generalizes to k steps with a monotonic deque.',
  },
  'burst-balloons': {
    say: `"The ends act as balloons of value 1?"
"Choosing which bursts first couples the two sides. Choosing which bursts last separates them."
"dp over open intervals: O(n³) time, O(n²) space."`,
    signal: 'Interval DP by reversing the thinking.',
    average: 'Tries all orders.',
    good: 'Recognizes interval DP after a hint.',
    l5: 'Explains the last-burst insight.',
    l6: 'Relates to matrix chain multiplication and states what size n is feasible.',
  },
  'longest-increasing-path-matrix': {
    say: `"Strictly increasing, four directions?"
"Strict increase means no cycles, so I can memoize DFS."
"Each cell is computed once: O(m · n)."`,
    signal: 'Memoized search on an implicit DAG.',
    average: 'DFS without memo.',
    good: 'Adds memoization.',
    l5: 'Explains why no visited set is needed.',
    l6: 'Uses topological layers to avoid deep recursion and parallelize.',
  },
  'insert-interval': {
    say: `"Input is sorted and non-overlapping?"
"I copy intervals before, merge those overlapping, then copy the rest."
"O(n) without sorting."`,
    signal: 'Using existing order.',
    average: 'Appends and re-sorts.',
    good: 'Does three phases.',
    l5: 'Gets boundary conditions right.',
    l6: 'Uses a TreeMap for many insertions.',
  },
  'non-overlapping-intervals': {
    say: `"Is touching allowed?"
"Keeping the most intervals is the same as removing the fewest."
"I sort by end and keep each one that starts after the last kept end. O(n log n)."`,
    signal: 'Greedy by earliest finish.',
    average: 'Sorts by start and misjudges.',
    good: 'Sorts by end.',
    l5: 'Gives the exchange argument.',
    l6: 'Explains that weighted intervals need DP with binary search.',
  },
  'meeting-rooms': {
    say: `"Can back-to-back meetings share a boundary?"
"I sort by start and check each against the previous end. O(n log n)."`,
    signal: 'Sorting to find conflicts.',
    average: 'Compares all pairs.',
    good: 'Sorts and scans.',
    l5: 'Settles the boundary rule.',
    l6: 'Discusses online booking with an ordered map and concurrent requests.',
  },
  'partition-labels': {
    say: `"Maximize the number of parts?"
"I record each letter's last position."
"I extend the current end as I scan and cut when I reach it. O(n)."`,
    signal: 'Greedy using last occurrences.',
    average: 'Tries every split.',
    good: 'Writes the greedy.',
    l5: 'Argues that cutting earliest is optimal.',
    l6: 'Relates it to interval merging.',
  },
  'hand-of-straights': {
    say: `"Every card must be used?"
"If the count is not divisible by the group size, it is false."
"I count in a TreeMap and always start a group at the smallest card left. O(n log n)."`,
    signal: 'Greedy with ordered counts.',
    average: 'Sorts and removes from a list.',
    good: 'Uses a sorted map.',
    l5: 'Explains why the smallest card must start a group.',
    l6: 'Consumes counts in bulk to reduce work.',
  },
  'valid-parenthesis-string': {
    say: `"The wildcard can be open, close or empty?"
"I track the lowest and highest possible open count."
"If the highest goes negative it fails; the lowest is clamped at zero. At the end it must be zero."`,
    signal: 'Tracking a range of states.',
    average: 'Backtracks all choices.',
    good: 'Uses DP or two stacks.',
    l5: 'Derives the range greedy and explains the clamp.',
    l6: 'Explains why the reachable counts form a range and when that breaks with more bracket types.',
  },
  'single-number': {
    say: `"All others appear exactly twice?"
"XOR cancels pairs, leaving the unique value. O(n), O(1)."`,
    signal: 'Bit properties.',
    average: 'Uses a map.',
    good: 'Uses XOR.',
    l5: 'Explains commutativity and self-cancellation.',
    l6: 'Handles two singles, and values appearing three times with bit counts.',
  },
  'number-of-1-bits': {
    say: `"Treat the input as 32 unsigned bits?"
"n & (n - 1) clears the lowest set bit, so I loop once per set bit."`,
    signal: 'Bit manipulation basics.',
    average: 'Converts to a string.',
    good: 'Checks all 32 bits.',
    l5: 'Uses the clear-lowest-bit trick and handles negatives.',
    l6: 'Mentions Integer.bitCount, hardware popcount and lookup tables.',
  },
  'counting-bits': {
    say: `"Return counts for 0 through n?"
"Removing the last bit gives a smaller solved number: bits[i] = bits[i >> 1] + (i & 1). O(n)."`,
    signal: 'Reusing subproblems.',
    average: 'Counts each number separately.',
    good: 'Finds a DP.',
    l5: 'Derives the recurrence clearly.',
    l6: 'Compares recurrences and memory for very large ranges.',
  },
  'reverse-bits': {
    say: `"Exactly 32 bits?"
"I shift the result left, append n's lowest bit, and shift n with >>>, 32 times."`,
    signal: 'Precise bit handling.',
    average: 'Stops when n is zero.',
    good: 'Loops 32 times.',
    l5: 'Explains unsigned shift in Java.',
    l6: 'Uses mask swaps or byte caching for repeated calls.',
  },
  'sum-two-integers': {
    say: `"No plus or minus operators?"
"XOR adds without carry; AND shifted left is the carry. I repeat until the carry is zero."`,
    signal: 'Understanding binary addition.',
    average: 'Cannot separate sum from carry.',
    good: 'Writes the loop.',
    l5: 'Explains why it ends and handles negatives.',
    l6: 'Relates it to hardware adders and fixed-width differences between languages.',
  },
  'happy-number': {
    say: `"Positive integers only?"
"The sequence either reaches 1 or repeats."
"I detect repetition with a set, or slow and fast pointers for O(1) space."`,
    signal: 'Cycle detection in a sequence.',
    average: 'Loops with an arbitrary limit.',
    good: 'Uses a set.',
    l5: 'Uses Floyd and argues values stay bounded.',
    l6: 'Generalizes cycle detection to any deterministic state function.',
  },
  'pow-x-n': {
    say: `"Can n be negative or Integer.MIN_VALUE?"
"I square the base and halve the exponent, using long to negate safely."
"O(log n)."`,
    signal: 'Divide and conquer plus edge cases.',
    average: 'Multiplies n times.',
    good: 'Uses fast power.',
    l5: 'Handles the minimum value and negative exponents.',
    l6: 'Discusses floating-point error and modular exponentiation.',
  },
  'multiply-strings': {
    say: `"No BigInteger, non-negative inputs?"
"Digit i times digit j lands in positions i + j and i + j + 1."
"I accumulate in an array and strip leading zeros. O(m · n)."`,
    signal: 'Index math and carries.',
    average: 'Converts to long and overflows.',
    good: 'Implements schoolbook multiplication.',
    l5: 'Derives positions and handles zero.',
    l6: 'Mentions larger digit blocks and Karatsuba.',
  },
  'catch-binary-search-unsorted': {
    say: `"Binary search needs a condition that flips once, not necessarily sorted data."
"I'd ask whether I can define a monotonic yes or no test over the answer."
"If not, binary search can silently return wrong results, and I need another method."`,
    signal: 'Knowing a precondition.',
    average: 'Applies it anyway.',
    good: 'Says the data must be sorted.',
    l5: 'Reframes it as a monotonic predicate with an example.',
    l6: 'Shows how to prove monotonicity before relying on it.',
  },
  'catch-visited-timing': {
    say: `"If I mark on poll, the same cell can be queued many times before it is processed."
"I mark it when I enqueue, so each cell enters once."
"That keeps BFS at O(m · n)."`,
    signal: 'Debugging performance from invariants.',
    average: 'Blames the grid size.',
    good: 'Moves the visited mark.',
    l5: 'Explains how duplicates arise.',
    l6: 'Contrasts Dijkstra, where duplicates are expected and stale entries are skipped.',
  },
  'catch-tree-bounds': {
    say: `"Checking only children misses violations deeper down."
"Every node must lie within bounds set by all its ancestors."
"I pass a low and high range down, or check inorder is strictly increasing."`,
    signal: 'Finding a flaw with a counterexample.',
    average: 'Says the code looks right.',
    good: 'Suggests inorder.',
    l5: 'Constructs a failing tree and fixes it.',
    l6: 'Adds edge tests for limits and duplicates and states the invariant.',
  },
  'catch-dup-skip': {
    say: `"Equal values at the same level start identical branches."
"I sort and skip when i > start and the value equals the previous one."`,
    signal: 'Diagnosing duplicate generation.',
    average: 'Filters with a set afterward.',
    good: 'Adds the skip.',
    l5: 'Explains level versus depth.',
    l6: 'Generalizes the rule across backtracking problems and quantifies saved work.',
  },
  'catch-min-heap-k': {
    say: `"A max-heap of everything works but holds all n values."
"A min-heap of size k uses O(k) space and O(n log k) time, and works on streams."`,
    signal: 'Improving a correct but wasteful answer.',
    average: 'Says both are the same.',
    good: 'Switches to the min-heap.',
    l5: 'States both complexities fairly.',
    l6: 'Notes when heapify plus k polls is fine, and when quickselect wins.',
  },
  'catch-recursion-depth': {
    say: `"Depth here can be 100,000 frames, which risks StackOverflowError."
"I'd replace recursion with an explicit stack on the heap."
"The time stays O(n)."`,
    signal: 'Production awareness of recursion.',
    average: 'Increases the input limit without thought.',
    good: 'Converts to iteration.',
    l5: 'Explains why depth equals height.',
    l6: 'Weighs a larger thread stack against iteration and guards against hostile input.',
  },
};
