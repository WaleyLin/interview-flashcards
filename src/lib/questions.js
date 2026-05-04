// questions.js — All flashcard data organised by category

export const categories = [
  { id: 'dsa', label: 'Data Structures & Algorithms', icon: '🌳', color: '#22c55e' },
  { id: 'system', label: 'System Design', icon: '🏗️', color: '#3b82f6' },
  { id: 'behavioral', label: 'Behavioral', icon: '🧠', color: '#f59e0b' },
  { id: 'os', label: 'Operating Systems', icon: '⚙️', color: '#ec4899' },
  { id: 'networking', label: 'Networking', icon: '🌐', color: '#8b5cf6' },
  { id: 'oop', label: 'OOP & Design Patterns', icon: '📐', color: '#06b6d4' },
]

export const questions = [
  // ── DATA STRUCTURES & ALGORITHMS ──────────────────────────────────────────
  {
    id: 1, category: 'dsa',
    question: 'What is the time complexity of quicksort in the average and worst case?',
    answer: 'Average case: O(n log n). Worst case: O(n²) — occurs when the pivot is always the smallest or largest element (e.g. already sorted array with naive pivot selection). This can be mitigated with randomised pivot selection.',
    difficulty: 'medium',
    tags: ['sorting', 'complexity']
  },
  {
    id: 2, category: 'dsa',
    question: 'Explain the difference between a stack and a queue.',
    answer: 'A stack is LIFO (Last In, First Out) — the last element added is the first removed. Think of a stack of plates. A queue is FIFO (First In, First Out) — the first element added is the first removed. Think of a line at a store. Stacks use push/pop; queues use enqueue/dequeue.',
    difficulty: 'easy',
    tags: ['data structures', 'fundamentals']
  },
  {
    id: 3, category: 'dsa',
    question: 'What is a hash collision and how can it be resolved?',
    answer: 'A hash collision occurs when two different keys produce the same hash value. Resolution strategies: (1) Chaining — each bucket holds a linked list of entries. (2) Open addressing — probe for the next available slot (linear probing, quadratic probing, double hashing). Chaining is simpler; open addressing has better cache performance.',
    difficulty: 'medium',
    tags: ['hash tables', 'data structures']
  },
  {
    id: 4, category: 'dsa',
    question: 'What is dynamic programming and when should you use it?',
    answer: 'DP is an optimisation technique that solves problems by breaking them into overlapping subproblems and storing results to avoid recomputation (memoisation or tabulation). Use it when a problem has: (1) Optimal substructure — optimal solution can be built from optimal solutions to subproblems. (2) Overlapping subproblems — the same subproblems recur. Classic examples: Fibonacci, knapsack, longest common subsequence.',
    difficulty: 'hard',
    tags: ['dp', 'optimisation']
  },
  {
    id: 5, category: 'dsa',
    question: 'What is the difference between BFS and DFS? When would you use each?',
    answer: 'BFS (Breadth-First Search) explores level by level using a queue. Use for: shortest path in unweighted graphs, finding nodes closest to source. DFS (Depth-First Search) explores as deep as possible using a stack (or recursion). Use for: cycle detection, topological sort, finding connected components, maze solving. BFS uses more memory for wide graphs; DFS uses more memory for deep graphs.',
    difficulty: 'medium',
    tags: ['graphs', 'traversal']
  },
  {
    id: 6, category: 'dsa',
    question: 'Explain Big O notation. What does O(log n) mean?',
    answer: 'Big O describes the upper bound of an algorithm\'s time or space complexity as input size n grows. O(log n) means the operation halves the problem size each step — like binary search. After k steps you have n/2^k elements left. When that equals 1, k = log₂(n). This is why binary search on 1 million items takes only ~20 steps.',
    difficulty: 'easy',
    tags: ['complexity', 'fundamentals']
  },
  {
    id: 7, category: 'dsa',
    question: 'What is a binary search tree (BST) and what are its time complexities?',
    answer: 'A BST is a binary tree where for every node, all left subtree values are less and all right subtree values are greater. Operations: Search, Insert, Delete — all O(h) where h is tree height. Best/average case h = O(log n) for balanced trees. Worst case h = O(n) for a degenerate (skewed) tree. Self-balancing BSTs (AVL, Red-Black) guarantee O(log n).',
    difficulty: 'medium',
    tags: ['trees', 'data structures']
  },
  {
    id: 8, category: 'dsa',
    question: 'What is a heap and how is it used in a priority queue?',
    answer: 'A heap is a complete binary tree satisfying the heap property: in a max-heap, every parent ≥ its children; in a min-heap, every parent ≤ its children. It\'s typically stored as an array. A priority queue is an ADT; a heap is its most common implementation. Insert: O(log n) — add at end and bubble up. Extract-min/max: O(log n) — remove root, put last element at root, sift down.',
    difficulty: 'medium',
    tags: ['trees', 'priority queue']
  },

  // ── SYSTEM DESIGN ─────────────────────────────────────────────────────────
  {
    id: 9, category: 'system',
    question: 'What is horizontal vs vertical scaling?',
    answer: 'Vertical scaling (scale up): add more resources (CPU, RAM) to an existing machine. Simple but has a hardware ceiling and creates a single point of failure. Horizontal scaling (scale out): add more machines to distribute load. More complex (requires load balancing, distributed systems thinking) but virtually unlimited and more resilient. Most modern large-scale systems use horizontal scaling.',
    difficulty: 'easy',
    tags: ['scalability', 'fundamentals']
  },
  {
    id: 10, category: 'system',
    question: 'Explain CAP theorem.',
    answer: 'In a distributed system, you can only guarantee 2 of 3 properties simultaneously: Consistency (every read gets the most recent write), Availability (every request gets a response, though possibly stale), Partition Tolerance (system continues despite network partitions). Since network partitions are unavoidable in practice, you choose between CP (consistent but may be unavailable during partition — e.g. HBase) or AP (available but may return stale data — e.g. CouchDB).',
    difficulty: 'hard',
    tags: ['distributed systems', 'databases']
  },
  {
    id: 11, category: 'system',
    question: 'What is a load balancer and what algorithms does it use?',
    answer: 'A load balancer distributes incoming traffic across multiple servers to prevent any single server from becoming a bottleneck. Common algorithms: Round Robin (requests distributed sequentially), Weighted Round Robin (servers with more capacity get more requests), Least Connections (route to server with fewest active connections), IP Hash (same client always hits same server — useful for session persistence).',
    difficulty: 'medium',
    tags: ['infrastructure', 'scalability']
  },
  {
    id: 12, category: 'system',
    question: 'What is a CDN and why is it used?',
    answer: 'A Content Delivery Network is a distributed network of servers (edge nodes) geographically close to users. Static assets (images, JS, CSS, videos) are cached on edge nodes. Benefits: (1) Lower latency — content served from nearest node. (2) Reduced origin server load. (3) Better availability — if origin is down, cached content may still be served. (4) DDoS protection. Examples: Cloudflare, AWS CloudFront, Akamai.',
    difficulty: 'easy',
    tags: ['infrastructure', 'performance']
  },
  {
    id: 13, category: 'system',
    question: 'What is the difference between SQL and NoSQL databases?',
    answer: 'SQL (relational): structured schema, tables with rows/columns, ACID transactions, great for complex queries and relationships. Examples: PostgreSQL, MySQL. NoSQL: flexible/schemaless, various models (document, key-value, graph, column-family), often sacrifice consistency for scale/speed. Examples: MongoDB (document), Redis (key-value), Cassandra (wide-column). Choose SQL for structured data with complex relationships; NoSQL for massive scale, flexible schemas, or specific access patterns.',
    difficulty: 'medium',
    tags: ['databases', 'fundamentals']
  },

  // ── BEHAVIORAL ────────────────────────────────────────────────────────────
  {
    id: 14, category: 'behavioral',
    question: 'Tell me about a time you disagreed with a team decision. What did you do?',
    answer: 'Use the STAR method: Situation (describe the context), Task (what was your role), Action (how you raised the concern — ideally data-driven, respectful, proposing alternatives), Result (outcome). Key points to hit: you voiced your concern constructively, listened to others\' reasoning, ultimately committed to the team decision, and learned from the outcome. Show you can disagree professionally without causing conflict.',
    difficulty: 'medium',
    tags: ['STAR', 'conflict', 'teamwork']
  },
  {
    id: 15, category: 'behavioral',
    question: 'Describe a project where you had to learn something new quickly.',
    answer: 'STAR format: Describe the project and the unfamiliar technology/concept. Explain your learning approach (documentation, tutorials, asking senior devs, building small POCs). Show the result — ideally quantify it ("delivered feature 2 weeks ahead of schedule"). Highlight: resourcefulness, initiative, ability to learn under pressure. Interviewers want to see you\'re a fast learner who doesn\'t get blocked.',
    difficulty: 'easy',
    tags: ['STAR', 'learning', 'adaptability']
  },
  {
    id: 16, category: 'behavioral',
    question: 'How do you handle working under pressure or tight deadlines?',
    answer: 'Strong answer structure: (1) Acknowledge it\'s part of the job. (2) Describe your prioritisation system — triage tasks by impact and urgency, communicate early if scope needs cutting. (3) Give a concrete example. (4) Mention what you\'ve learned: breaking large tasks into smaller milestones, time-boxing, knowing when to ask for help. Show you stay calm, communicate proactively, and deliver.',
    difficulty: 'easy',
    tags: ['pressure', 'time management']
  },

  // ── OPERATING SYSTEMS ─────────────────────────────────────────────────────
  {
    id: 17, category: 'os',
    question: 'What is the difference between a process and a thread?',
    answer: 'A process is an independent program in execution with its own memory space, file handles, and system resources. Processes are isolated — one crashing doesn\'t affect others. A thread is a unit of execution within a process. Threads share the same memory space and resources. Creating threads is cheaper than processes. Threads enable parallelism within an application but require careful synchronisation to avoid race conditions.',
    difficulty: 'medium',
    tags: ['concurrency', 'fundamentals']
  },
  {
    id: 18, category: 'os',
    question: 'What is a deadlock and what are the four conditions required for it?',
    answer: 'A deadlock is a state where two or more processes are waiting for each other indefinitely. The four Coffman conditions (all must hold): (1) Mutual Exclusion — resource can only be held by one process. (2) Hold and Wait — process holds a resource while waiting for another. (3) No Preemption — resources can\'t be forcibly taken. (4) Circular Wait — a circular chain of processes each waiting for the next. Breaking any one condition prevents deadlock.',
    difficulty: 'hard',
    tags: ['concurrency', 'deadlock']
  },
  {
    id: 19, category: 'os',
    question: 'What is virtual memory?',
    answer: 'Virtual memory is a memory management technique that gives each process the illusion it has its own large contiguous address space, even if physical RAM is limited. The OS maps virtual addresses to physical addresses using page tables. Pages not in RAM are stored on disk (swap space) and loaded on demand (page faults). Benefits: process isolation, ability to run programs larger than physical RAM, simplified memory allocation for programmers.',
    difficulty: 'medium',
    tags: ['memory', 'os concepts']
  },

  // ── NETWORKING ────────────────────────────────────────────────────────────
  {
    id: 20, category: 'networking',
    question: 'What happens when you type a URL into your browser and hit Enter?',
    answer: '1) DNS lookup — browser resolves the domain to an IP address (checks cache → OS cache → DNS resolver → root/TLD/authoritative name servers). 2) TCP connection established (3-way handshake: SYN, SYN-ACK, ACK). 3) TLS handshake if HTTPS. 4) Browser sends HTTP GET request. 5) Server processes request and returns HTTP response. 6) Browser parses HTML, requests sub-resources (CSS, JS, images), renders the page.',
    difficulty: 'hard',
    tags: ['dns', 'http', 'tcp']
  },
  {
    id: 21, category: 'networking',
    question: 'What is the difference between TCP and UDP?',
    answer: 'TCP (Transmission Control Protocol): connection-oriented, reliable, ordered delivery, error checking, flow control. Use for: HTTP/S, emails, file transfers — where correctness matters more than speed. UDP (User Datagram Protocol): connectionless, no guarantee of delivery or order, no retransmission. Use for: video streaming, gaming, DNS, VoIP — where speed matters more than perfect reliability. UDP is faster because there\'s no handshake or acknowledgement overhead.',
    difficulty: 'medium',
    tags: ['protocols', 'fundamentals']
  },
  {
    id: 22, category: 'networking',
    question: 'What is REST? What makes an API RESTful?',
    answer: 'REST (Representational State Transfer) is an architectural style for distributed hypermedia systems. RESTful constraints: (1) Stateless — each request contains all info needed; server stores no client state. (2) Client-Server separation. (3) Uniform Interface — use HTTP verbs (GET, POST, PUT, DELETE) and resource-based URLs. (4) Cacheable responses. (5) Layered system. REST is not a protocol — it\'s a set of constraints that make APIs scalable and predictable.',
    difficulty: 'medium',
    tags: ['api', 'web']
  },

  // ── OOP & DESIGN PATTERNS ─────────────────────────────────────────────────
  {
    id: 23, category: 'oop',
    question: 'What are the four pillars of OOP?',
    answer: '(1) Encapsulation — bundling data and methods together, hiding internal state, exposing only what\'s needed. (2) Abstraction — hiding complex implementation details behind a simple interface. (3) Inheritance — a class can inherit properties/methods from a parent class, promoting code reuse. (4) Polymorphism — objects of different types can be treated through the same interface; a method behaves differently based on the object it\'s called on (overriding/overloading).',
    difficulty: 'easy',
    tags: ['oop', 'fundamentals']
  },
  {
    id: 24, category: 'oop',
    question: 'Explain the Singleton design pattern. When is it appropriate?',
    answer: 'Singleton ensures a class has only one instance and provides a global point of access to it. Implementation: private constructor, static method that returns the single instance (creating it on first call). Appropriate for: logging, configuration managers, connection pools, thread pools — things that should exist exactly once. Criticisms: it\'s essentially a global variable, makes testing harder (difficult to mock), and introduces hidden coupling. Use sparingly.',
    difficulty: 'medium',
    tags: ['design patterns', 'creational']
  },
  {
    id: 25, category: 'oop',
    question: 'What is SOLID and why does it matter?',
    answer: 'SOLID is five OOP design principles: (S) Single Responsibility — a class should have one reason to change. (O) Open/Closed — open for extension, closed for modification. (L) Liskov Substitution — subtypes must be substitutable for base types. (I) Interface Segregation — don\'t force classes to implement interfaces they don\'t use. (D) Dependency Inversion — depend on abstractions, not concretions. Following SOLID leads to code that\'s easier to maintain, extend, and test.',
    difficulty: 'hard',
    tags: ['design principles', 'oop']
  },
]

// Spaced repetition intervals in days
export const intervals = [1, 3, 7, 14, 30, 60]
