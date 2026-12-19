# Generates content/<track>/_track.json — the single source of truth for track order & modules.
# Edit here (or the JSON directly) to add/reorder lessons.
import json, os

T = []
def track(slug, title, short, desc, icon, color, category, order, modules):
    T.append(dict(slug=slug, title=title, short=short, description=desc, icon=icon, color=color, category=category, order=order,
                  modules=[{"title": m, "lessons": ls} for m, ls in modules]))

track("foundations", "CS Foundations", "How computers really work — bits, encodings, memory and how code runs. Start here.",
  "Everything else builds on this. How a computer turns electricity into computation, how numbers and text are stored as bits, how source code becomes a running program, and how memory is organised. No prior knowledge assumed.",
  "binary", "#0ea5e9", "Start Here", 1, [
  ("The Machine", ["how-computers-work", "binary-and-number-systems", "data-representation", "numbers-in-practice-integers-and-floating-point", "boolean-logic", "from-logic-gates-to-a-cpu"]),
  ("From Code to Execution", ["how-programs-run", "memory-stack-and-heap", "operating-systems-in-plain-english", "concurrency-in-plain-english", "programming-fundamentals", "the-command-line"]),
  ("Thinking Like a Programmer", ["algorithmic-thinking-and-big-o", "recursion-explained", "sorting-and-searching-basics", "data-structures-at-a-glance", "debugging-and-problem-solving", "testing-your-code-basics", "programming-paradigms-oop-and-functional", "regular-expressions-basics"]),
  ("The Wider World", ["how-the-internet-and-web-work", "how-databases-work-basics", "file-formats-and-serialization", "security-and-cryptography-basics", "developer-environment-setup", "version-control-basics", "how-software-is-built-in-teams", "how-browsers-render-web-pages", "apis-and-http-for-beginners", "cloud-and-servers-in-plain-english"]),
])

track("dsa", "Data Structures", "Arrays to tries — how data is laid out, and what each structure is fast at.",
  "Every data structure you need, from arrays to segment trees: how it is laid out in memory, what each operation costs, when to use it, and implementations in Java, Python and TypeScript. Each lesson links every related LeetCode problem, grouped by difficulty.",
  "boxes", "#6366f1", "Core CS", 2, [
  ("Linear Structures", ["arrays", "strings", "matrices-and-grids", "linked-lists", "stacks", "queues-and-deques", "monotonic-stacks-and-queues"]),
  ("Hashing", ["hash-tables", "hash-table-variants-and-collision-strategies"]),
  ("Trees", ["trees", "binary-search-trees", "balanced-trees", "heaps", "tries"]),
  ("Graphs & Sets", ["graphs", "union-find"]),
  ("Advanced", ["segment-and-fenwick-trees", "sparse-tables-and-sqrt-decomposition", "bitsets-and-bit-arrays", "probabilistic-structures", "skip-lists", "lru-cache", "lfu-cache-and-eviction-policies"]),
  ("Specialised Structures", ["advanced-heaps-and-priority-queues", "interval-trees-and-range-structures", "suffix-arrays-and-suffix-structures", "spatial-indexes-kd-trees-quadtrees-rtrees", "persistent-and-immutable-data-structures", "text-editor-structures-ropes-gap-buffers-piece-tables"]),
  ("Putting It Together", ["choosing-the-right-data-structure", "data-structure-design-problems", "data-structures-interview-questions", "data-structures-leetcode-problem-index"]),
  ("Last-Minute Cheat Sheets", ["dsa-cheatsheet-complexity-and-constraints", "dsa-cheatsheet-pattern-recognition", "dsa-cheatsheet-code-templates", "dsa-cheatsheet-trees-graphs-and-dp", "dsa-last-minute-interview-guide"]),
])

track("algorithms", "Algorithms", "Complexity, sorting, searching, greedy, DP, graphs, strings and math.",
  "How to reason about efficiency and the core algorithmic techniques — divide & conquer, greedy, dynamic programming, backtracking — plus the classic graph, string, number-theory and geometry algorithms. Every lesson links its LeetCode problems, grouped by difficulty.",
  "workflow", "#8b5cf6", "Core CS", 3, [
  ("Analysis", ["complexity-analysis", "recursion"]),
  ("Sorting & Searching", ["sorting", "linear-time-sorting", "searching", "sweep-line-and-interval-algorithms"]),
  ("Techniques", ["divide-and-conquer", "greedy", "dynamic-programming", "dp-classics", "backtracking", "randomized-algorithms"]),
  ("Graph Algorithms", ["graph-traversal", "shortest-paths", "minimum-spanning-trees", "topological-sort-and-scc", "network-flow"]),
  ("Strings, Bits & Math", ["string-algorithms", "bit-manipulation", "number-theory", "computational-geometry", "game-theory-and-minimax"]),
  ("Dynamic Programming Handbook", ["dp-handbook-foundations-and-javascript-mechanics", "dp-handbook-linear-and-kadane-patterns", "dp-handbook-knapsack-patterns", "dp-handbook-lis-patterns", "dp-handbook-grid-patterns", "dp-handbook-string-and-palindrome-patterns", "dp-handbook-interval-and-state-machine-patterns", "dp-handbook-tree-bitmask-and-digit-patterns", "dp-handbook-probability-counting-and-graph-patterns", "dp-handbook-optimization-techniques", "dp-handbook-recognition-debugging-and-interview-playbook"]),
  ("Greedy Handbook", ["greedy-handbook-theory-and-toolkit", "greedy-handbook-sort-pair-and-interval-patterns", "greedy-handbook-heap-and-regret-patterns", "greedy-handbook-scan-stack-and-counting-patterns", "greedy-handbook-strings-bits-games-and-construction", "greedy-handbook-comparators-and-tree-greedy", "greedy-handbook-graph-greedy-and-classical-canon", "greedy-handbook-hybrids-and-failure-gallery", "greedy-handbook-interview-playbook-and-drills"]),
  ("Trees & Graphs Handbook", ["tree-patterns-handbook", "graph-traversal-patterns-handbook", "weighted-graph-and-connectivity-patterns-handbook"]),
  ("Core Pattern Handbooks", ["arrays-hashing-and-prefix-sum-handbook", "two-pointers-handbook", "sliding-window-handbook", "binary-search-handbook", "stack-and-monotonic-stack-handbook", "linked-lists-handbook", "heaps-and-top-k-handbook", "backtracking-handbook", "trie-and-string-matching-handbook", "bit-manipulation-and-math-handbook", "range-query-structures-handbook"]),
  ("Practice", ["algorithms-leetcode-problem-index"]),
])

track("patterns", "Coding Patterns", "The 60+ patterns behind nearly every coding-interview question, with 1,250 linked LeetCode problems.",
  "Most coding-interview questions are variations of a small set of patterns. Learn to recognise each one, a reusable template in Java, Python and TypeScript, worked examples, and a complete list of LeetCode problems for every pattern, grouped into easy, medium and hard, plus a searchable index of all of them.",
  "puzzle", "#f97316", "Interview Prep", 4, [
  ("Start Here", ["how-to-recognize-patterns", "pattern-cheat-sheet", "leetcode-problem-index"]),
  ("Array & String Patterns", ["two-pointers", "fast-and-slow-pointers", "sliding-window", "prefix-sum", "merge-intervals", "cyclic-sort", "monotonic-stack", "monotonic-deque", "modified-binary-search", "binary-search-on-answer", "binary-search-for-kth-smallest", "line-sweep", "matrix-traversal", "string-and-palindrome-patterns", "math-and-geometry-patterns"]),
  ("Array Technique Variations", ["hashing-and-frequency-patterns", "sorting-and-partition-patterns", "sliding-window-advanced-variants", "array-invariants-kadane-and-voting-patterns", "contribution-technique-and-subarray-counting", "stack-parsing-and-expression-patterns", "simulation-and-implementation-patterns"]),
  ("Linked List Patterns", ["in-place-linked-list-reversal", "linked-list-patterns-beyond-reversal"]),
  ("Tree & Graph Patterns", ["tree-bfs", "tree-dfs", "graph-patterns", "topological-sort", "union-find-pattern", "trie-pattern", "shortest-path-pattern", "tree-construction-and-bst-patterns"]),
  ("Advanced Tree & Graph Variations", ["graph-search-variations", "graph-cycles-bipartite-and-connectivity", "advanced-shortest-path-and-mst-variants", "tree-lca-diameter-and-path-patterns", "union-find-advanced-variants"]),
  ("Heap Patterns", ["two-heaps", "top-k-elements", "k-way-merge", "heap-scheduling-and-greedy-heap-patterns"]),
  ("Search Space Patterns", ["subsets-and-backtracking", "backtracking-permutations-and-constraints", "bitwise-xor", "greedy-pattern", "greedy-variations-and-exchange-arguments", "bit-manipulation-patterns", "divide-and-conquer-patterns", "game-theory-and-minimax-patterns"]),
  ("Math, Ranges & Strings", ["number-theory-and-combinatorics-patterns", "range-query-and-offline-patterns", "ordered-set-and-sorted-container-patterns", "string-matching-kmp-z-and-automata-patterns"]),
  ("Design & Randomisation", ["design-data-structure-patterns", "sampling-and-randomization", "concurrency-interview-problems"]),
  ("Dynamic Programming Patterns", ["knapsack-dp", "dp-on-sequences", "dp-on-grids-and-intervals", "bitmask-dp", "dp-on-trees-and-state-machines", "dp-subsequence-partition-and-decision-patterns", "dp-string-matching-and-edit-patterns", "dp-optimization-techniques"]),
])

track("design-patterns", "Design Patterns & OOP", "OOP, SOLID and all 23 GoF patterns explained simply, with several real-world examples each.",
  "Object-oriented design from first principles: the four pillars, SOLID, composition vs inheritance, then every Gang-of-Four pattern with the problem it solves, a diagram, step-by-step code and several real-world examples, plus modern patterns (dependency injection, repository, MVC/MVVM, null object, functional and concurrency patterns), side-by-side comparisons, patterns inside real frameworks, an end-to-end refactoring case study and interview questions.",
  "shapes", "#14b8a6", "Core CS", 5, [
  ("Start Here", ["what-are-design-patterns", "oop-fundamentals", "solid-principles", "uml-and-relationships", "composition-over-inheritance-and-delegation"]),
  ("Creational", ["singleton", "factory-method-and-abstract-factory", "builder", "prototype"]),
  ("Structural", ["adapter", "decorator", "facade", "proxy", "composite", "bridge", "flyweight"]),
  ("Behavioral", ["strategy", "observer", "command", "state", "template-method", "iterator", "chain-of-responsibility", "mediator", "memento", "visitor", "interpreter"]),
  ("Beyond GoF", ["dependency-injection", "null-object-specification-and-small-patterns", "repository-unit-of-work-and-data-patterns", "mvc-mvp-mvvm-and-ui-patterns", "concurrency-and-functional-patterns", "anti-patterns-and-clean-code"]),
  ("Putting It Together", ["comparing-similar-patterns", "patterns-in-real-frameworks", "refactoring-to-patterns-case-study", "low-level-design-interviews", "design-patterns-cheatsheet-and-interview-questions"]),
])

track("lld", "Low-Level Design", "OOP, SOLID, class relationships, design patterns and 45+ interview problems solved end to end in Java.",
  "Low-level design from the ground up: what LLD is, the four pillars of OOP, interfaces and abstract classes, class relationships and UML, every SOLID principle with refactoring examples, DRY, KISS, YAGNI, coupling and cohesion, creational, structural and behavioural patterns for interviews, enums and value objects, error handling and concurrency, the machine coding round, and more than 45 classic interview problems with requirements, class design, complete Java code, concurrency and follow-ups.",
  "blocks", "#d946ef", "Interview Prep", 4.5, [
  ("Start Here", ["what-is-low-level-design", "lld-interview-framework", "machine-coding-round-guide"]),
  ("OOP Fundamentals", ["classes-and-objects", "encapsulation", "abstraction", "inheritance", "polymorphism", "interfaces-vs-abstract-classes"]),
  ("Class Relationships & UML", ["class-relationships-association-aggregation-composition", "uml-class-and-sequence-diagrams"]),
  ("SOLID & Design Principles", ["single-responsibility-principle", "open-closed-principle", "liskov-substitution-principle", "interface-segregation-principle", "dependency-inversion-principle", "dry-kiss-yagni-and-other-principles", "coupling-cohesion-and-composition-over-inheritance"]),
  ("Design Patterns for LLD", ["creational-patterns-for-lld", "structural-patterns-for-lld", "behavioral-patterns-for-lld"]),
  ("Writing Robust Designs", ["modeling-with-enums-value-objects-and-immutability", "error-handling-and-validation-in-lld", "concurrency-in-lld"]),
  ("Problems: State & Strategy", ["design-parking-lot", "design-vending-machine", "design-atm", "design-traffic-signal-controller", "design-amazon-locker"]),
  ("Problems: Booking & Scheduling", ["design-elevator-system", "design-bookmyshow", "design-library-management", "design-hotel-booking-system", "design-meeting-room-scheduler", "design-car-rental-system", "design-airline-reservation-system", "design-hospital-management-system"]),
  ("Problems: Games", ["design-tic-tac-toe-and-chess", "design-snake-and-ladder", "design-deck-of-cards-and-blackjack", "design-minesweeper", "design-cricket-scoreboard"]),
  ("Problems: Data Structures in Design", ["design-lru-and-lfu-cache", "design-logger-and-rate-limiter", "design-autocomplete-system", "design-url-shortener-lld", "design-file-system", "design-text-editor-with-undo-redo", "design-spreadsheet-with-formulas"]),
  ("Problems: Money & Commerce", ["design-splitwise", "design-shopping-cart-and-checkout", "design-digital-wallet", "design-coupon-and-discount-engine", "design-inventory-management-system", "design-online-auction-system", "design-stock-brokerage-system", "design-order-matching-engine", "design-payment-gateway-lld"]),
  ("Problems: Platforms & Social", ["design-ride-sharing-app", "design-food-delivery-system", "design-restaurant-management-system", "design-notification-service", "design-chat-application", "design-social-media-feed", "design-stack-overflow", "design-music-player-and-playlist"]),
  ("Problems: Concurrency & Infrastructure", ["design-pub-sub-message-queue", "design-task-scheduler", "design-key-value-store-with-transactions", "design-thread-pool-and-connection-pool"]),
  ("Review", ["lld-patterns-cheatsheet-and-interview-questions"]),
])

track("system-design", "System Design (HLD)", "Scale from one server to millions of users: concepts, technologies and 40+ case studies.",
  "High-level design explained simply but in depth: the fundamentals (scaling, latency, availability, estimates), every building block (load balancers, proxies, caches, CDNs, queues, object storage, real-time connections, search, geo indexes), data at scale (CAP, consistency, replication, sharding, distributed transactions, consensus, batch and stream processing), the technologies you will name in interviews (Redis, Kafka, Cassandra, DynamoDB, Elasticsearch and more) and end-to-end case studies from URL shorteners to stock exchanges and LLM chat apps.",
  "layers", "#ec4899", "Interview Prep", 6, [
  ("Fundamentals", ["intro-to-system-design", "system-design-interview-framework", "networking-basics-for-system-design", "scalability-basics", "latency-and-throughput", "availability-reliability-and-slas", "back-of-the-envelope", "queueing-theory-and-littles-law"]),
  ("Building Blocks", ["load-balancing", "proxies-api-gateway-and-service-discovery", "caching", "cdn", "blob-and-object-storage", "database-scaling", "choosing-a-database", "consistent-hashing", "message-queues", "real-time-communication-polling-websockets-sse", "api-design", "rate-limiting", "unique-id-generation", "search-and-indexing", "geospatial-indexing", "bloom-filters-and-probabilistic-data-structures"]),
  ("Data at Scale", ["cap-theorem-and-pacelc-in-practice", "consistency-models-in-system-design", "replication-in-system-design", "sharding-and-partitioning-in-depth", "distributed-transactions-2pc-and-saga", "consensus-leader-election-and-coordination", "batch-and-stream-processing"]),
  ("Architecture", ["microservices", "event-driven-architecture-and-cqrs", "auth-and-security-in-system-design", "observability", "reliability-patterns"]),
  ("Technologies", ["system-design-technology-cheatsheet", "redis-in-system-design", "kafka-in-system-design", "cassandra-and-dynamodb-in-system-design"]),
  ("Case Studies: Classics", ["design-url-shortener", "design-pastebin", "design-rate-limiter", "design-key-value-store", "design-distributed-cache", "design-typeahead", "design-web-crawler", "design-notification-system"]),
  ("Case Studies: Social & Media", ["design-chat-system", "design-news-feed", "design-instagram", "design-video-streaming", "design-live-streaming-and-live-comments", "design-video-conferencing-zoom", "design-collaborative-editor", "design-file-storage", "design-music-streaming-spotify", "design-team-chat-slack", "design-reddit-forum"]),
  ("Case Studies: Location & Marketplaces", ["design-proximity-service-yelp", "design-google-maps", "design-ride-sharing", "design-food-delivery", "design-hotel-reservation-airbnb"]),
  ("Case Studies: Commerce & Money", ["design-ecommerce-amazon", "design-ticket-booking", "design-payment-system", "design-stock-exchange", "design-leaderboard", "design-banking-ledger"]),
  ("Case Studies: Infrastructure & Data", ["design-distributed-message-queue", "design-object-storage-s3", "design-job-scheduler", "design-metrics-monitoring", "design-ad-click-aggregator", "design-top-k-heavy-hitters", "design-email-service", "design-online-judge-leetcode", "design-llm-chat-application", "design-web-search-engine", "design-distributed-logging-system", "design-recommendation-engine", "design-feature-flag-system"]),
])

track("coa", "Computer Architecture", "Logic gates to multicore CPUs — how hardware executes your code.",
  "Computer Organization & Architecture from the transistor up: logic and arithmetic circuits, number formats, instruction sets and assembly, the datapath, pipelining, caches, virtual memory, I/O and parallel hardware.",
  "chip", "#ef4444", "Systems", 7, [
  ("Digital Logic", ["number-systems-and-data-representation", "boolean-algebra-and-karnaugh-maps", "logic-gates-and-circuits", "sequential-circuits", "computer-arithmetic", "floating-point", "verilog-and-hardware-description", "timing-analysis-and-finite-state-machines"]),
  ("The Processor", ["cpu-architecture", "instruction-set-architecture", "assembly-language", "risc-v-assembly-programming", "datapath-and-control", "pipelining", "pipeline-hazards-in-depth", "performance-metrics-and-benchmarking", "multicycle-and-microprogrammed-control", "build-a-single-cycle-risc-v-cpu"]),
  ("Memory", ["memory-hierarchy", "cache-memory", "main-memory-and-dram", "virtual-memory-hardware", "storage-devices-hdd-and-ssd"]),
  ("Beyond the Core", ["io-and-interrupts", "parallelism-and-multicore", "gpus-and-accelerators", "system-buses-pcie-and-usb", "embedded-systems-and-microcontrollers"]),
  ("Practice", ["coa-numerical-problems", "coa-interview-questions"]),
])

track("cpu-gpu", "CPUs & GPUs", "Inside modern CPUs and GPUs — microarchitecture, caches, SIMD, CUDA, tensor cores and accelerators.",
  "How today's processors really execute code, and how to write software that is fast on them: CPU microarchitecture, out-of-order and speculative execution, branch prediction, caches, TLBs and NUMA, SIMD, coherence and memory ordering, power and hybrid cores, profiling with hardware counters, then GPU architecture, the graphics pipeline, CUDA programming, memory coalescing, parallel patterns, tensor cores, multi-GPU systems and AI accelerators.",
  "cpu", "#f97316", "Systems", 7, [
  ("Start Here", ["cpu-vs-gpu-latency-vs-throughput", "roofline-model-and-arithmetic-intensity"]),
  ("Inside a Modern CPU Core", ["modern-cpu-microarchitecture", "out-of-order-and-speculative-execution", "branch-prediction-in-depth", "instruction-latency-throughput-and-ilp"]),
  ("The CPU Memory System", ["cpu-caches-in-depth", "cache-friendly-programming", "tlbs-huge-pages-and-prefetching", "numa-and-memory-bandwidth"]),
  ("Parallel CPUs", ["simd-and-vectorization", "cache-coherence-and-false-sharing", "memory-ordering-and-atomics-on-hardware", "smt-hybrid-cores-and-power-management"]),
  ("CPUs in Practice", ["x86-arm-and-risc-v-compared", "cpu-performance-counters-and-profiling", "spectre-meltdown-and-cpu-side-channels"]),
  ("Inside a GPU", ["gpu-architecture-in-depth", "the-graphics-pipeline", "warps-divergence-and-occupancy"]),
  ("CUDA Programming", ["cuda-programming-fundamentals", "gpu-memory-hierarchy-and-coalescing", "gpu-parallel-patterns-reduction-and-scan", "tiled-matrix-multiplication-on-gpu", "cuda-streams-and-asynchronous-execution"]),
  ("GPUs for AI & Scale", ["tensor-cores-and-mixed-precision", "gpu-profiling-and-optimization", "gpu-programming-ecosystem", "multi-gpu-and-interconnects", "ai-accelerators-tpus-and-npus"]),
  ("Interviews", ["cpu-and-gpu-interview-questions"]),
])

track("graphics", "Computer Graphics & Game Dev", "3D math, the GPU pipeline, shaders, PBR, ray tracing, Vulkan and WebGPU, plus game loops, ECS, physics, AI and netcode.",
  "Real-time graphics and game development from the math up: vectors, matrices, transforms, cameras and quaternions, rasterization and the rendering pipeline, GLSL, HLSL and WGSL shaders, lighting, textures and mipmapping, physically based rendering, shadows, deferred rendering and post-processing, ray tracing and path tracing, Vulkan, Direct3D 12, Metal and WebGPU, then game loops and engine architecture with ECS, game physics and collision detection, pathfinding and behavior trees, multiplayer netcode, and interview questions.",
  "gamepad", "#e11d48", "Systems", 7.5, [
  ("Foundations", ["graphics-and-game-dev-overview", "math-for-graphics-vectors-and-matrices", "transforms-cameras-and-projection", "quaternions-and-rotations", "color-science-and-color-spaces"]),
  ("Real-Time Rendering", ["rasterization-and-the-rendering-pipeline", "shaders-glsl-hlsl-and-wgsl", "lighting-and-shading", "textures-sampling-and-mipmapping", "physically-based-rendering", "shadows-deferred-rendering-and-post-processing", "meshes-and-vertex-data", "anti-aliasing-techniques", "transparency-and-blending", "image-based-lighting-and-global-illumination"]),
  ("Advanced Graphics", ["ray-tracing-and-path-tracing", "modern-graphics-apis-vulkan-d3d12-metal-and-webgpu", "compute-shaders-and-gpu-compute", "culling-level-of-detail-and-visibility", "particles-and-visual-effects", "procedural-generation-terrain-and-noise", "gpu-performance-profiling-for-games"]),
  ("Game Development", ["game-loop-and-engine-architecture", "game-physics-and-collision-detection", "game-ai-pathfinding-and-behavior", "multiplayer-game-networking", "skeletal-animation-and-skinning", "game-audio-programming", "input-cameras-and-game-feel"]),
  ("Interview Prep", ["graphics-and-game-dev-interview-questions"]),
])

track("os", "Operating Systems", "Processes, threads, scheduling, memory, file systems and concurrency.",
  "What the operating system does for every program you run: processes and threads, CPU scheduling, synchronisation and deadlocks, virtual memory and paging, file systems, I/O, and virtualisation.",
  "terminal", "#22c55e", "Systems", 8, [
  ("Basics", ["what-is-an-os", "system-calls-and-kernel", "kernel-architectures-monolithic-micro-and-unikernels", "boot-process-from-firmware-to-userspace"]),
  ("Processes & Threads", ["processes", "threads", "cpu-scheduling", "inter-process-communication", "linkers-loaders-and-elf", "multicore-numa-and-scheduler-internals"]),
  ("Concurrency", ["synchronization", "classic-sync-problems", "deadlocks", "kernel-synchronization-rcu-and-lock-free"]),
  ("Memory", ["memory-management", "paging-and-virtual-memory", "page-replacement"]),
  ("Unix in Practice", ["signals-pipes-and-the-unix-process-model", "memory-allocators-malloc-and-slab"]),
  ("Storage & I/O", ["file-systems", "io-systems-and-disks", "mmap-page-cache-and-file-io", "io-multiplexing-select-epoll-and-io-uring", "crash-consistency-and-journaling", "device-drivers-and-interrupts"]),
  ("Modern OS", ["virtualization-and-containers", "linux-internals", "os-security-protection-and-sandboxing", "real-time-and-embedded-operating-systems", "os-performance-observability-perf-and-ebpf"]),
])

track("networks", "Computer Networks", "From cables to HTTP/3: how data crosses the internet.",
  "How the internet works, layer by layer: the OSI and TCP/IP models, Ethernet and ARP, IP addressing and routing, TCP and UDP in depth, DNS, HTTP/1.1–3, TLS, WebSockets, and what happens when you type a URL.",
  "network", "#0891b2", "Systems", 9, [
  ("Foundations", ["how-the-internet-works", "osi-and-tcp-ip-models"]),
  ("Link Layer & Access Networks", ["physical-and-data-link", "ethernet-switching-vlans-and-stp", "wifi-and-wireless-networking", "mobile-networks-4g-and-5g"]),
  ("Network Layer", ["ip-addressing-and-subnetting", "ipv6-in-depth", "dhcp-icmp-and-neighbor-discovery", "routing", "bgp-and-internet-routing"]),
  ("Transport", ["tcp", "udp-and-quic", "congestion-control", "tcp-internals-tuning-and-troubleshooting", "sockets-programming-and-server-architectures", "network-performance-latency-bandwidth-and-bufferbloat"]),
  ("Application Layer", ["dns", "http", "http2-http3-and-modern-web-protocols", "https-and-tls", "websockets-and-realtime", "email-protocols-smtp-imap-and-deliverability", "what-happens-when-you-type-a-url"]),
  ("Network Infrastructure", ["nat-vpn-firewalls-and-overlay-networks", "load-balancers-and-reverse-proxies-in-depth", "cdns-anycast-and-edge-networking", "datacenter-and-cloud-networking", "linux-networking-stack-ebpf-and-kernel-bypass"]),
  ("Operations & Interviews", ["network-security-basics", "network-tools", "packet-analysis-with-tcpdump-and-wireshark", "network-troubleshooting-scenarios-lab", "networking-interview-questions"]),
])

track("databases", "Databases", "SQL, data modelling, indexing, transactions, internals, NoSQL, replication and sharding.",
  "Databases end to end, explained simply with analogies and one running bookshop example: what a database is and the relational model, data modelling and normalisation, SQL from the basics through data types and constraints, joins, aggregation, subqueries and recursive CTEs, window functions, views, procedures and triggers, and JSON; how databases work inside, from storage engines and write-ahead logging to indexes, query planning and MVCC; transactions, isolation levels, concurrency control, locking and deadlocks; using databases well from applications with connection pooling, ORMs, security and safe migrations; replication, partitioning and sharding; Redis, MongoDB, Cassandra, graph, time-series, search and vector databases, and columnar warehouses; and an end-to-end e-commerce database case study with interview questions.",
  "database", "#eab308", "Systems", 10, [
  ("Foundations", ["what-is-a-database", "relational-model", "data-modeling-and-schema-design", "normalization"]),
  ("SQL", ["sql-basics", "sql-data-types-and-constraints", "sql-joins", "sql-aggregation-and-grouping", "sql-advanced", "sql-window-functions", "views-stored-procedures-and-triggers", "json-and-semi-structured-data-in-sql", "sql-interview-patterns-and-practice"]),
  ("Internals", ["storage-engines", "write-ahead-logging-and-crash-recovery", "indexing", "query-processing", "query-optimization-and-explain", "mvcc-and-postgres-internals"]),
  ("Transactions", ["transactions-and-acid", "isolation-levels", "concurrency-control", "locking-and-deadlocks"]),
  ("Databases in Applications", ["connection-pooling-orms-and-the-n-plus-1-problem", "database-security-and-access-control", "backups-recovery-and-schema-migrations"]),
  ("Beyond a Single Node", ["replication", "sharding-and-partitioning", "nosql-databases"]),
  ("Specific Databases in Depth", ["redis-in-depth", "mongodb-and-document-databases", "cassandra-and-wide-column-stores", "graph-time-series-and-search-databases", "vector-databases-and-embeddings", "olap-columnar-storage-and-data-warehouses"]),
  ("Practice & Interview Prep", ["case-study-designing-an-ecommerce-database", "database-interview-questions"]),
])

track("distributed-systems", "Distributed Systems", "Consistency, consensus, clocks and failure in systems of many machines.",
  "What changes when a system runs on many machines, explained simply with analogies and worked examples: partial failure, RPCs, timeouts and retries, the CAP and PACELC trade-offs, consistency models, logical clocks, replicated logs, consensus with Raft and Paxos, replication, quorums, consistent hashing, partitioning and anti-entropy, distributed transactions, exactly-once processing, CRDTs, stream and batch processing, tail latency and cascading failures, the reusable patterns inside real systems, and an end-to-end key-value store case study, then how famous systems apply those ideas: Kafka, RabbitMQ, Pulsar and NATS, Redis Cluster, ZooKeeper, etcd and Consul, Dynamo and DynamoDB, Bigtable and HBase, Spanner and CockroachDB, GFS, HDFS, Ceph and S3, Elasticsearch, Borg and YARN, Ray, and Temporal.",
  "waypoints", "#a855f7", "Systems", 11, [
  ("Foundations", ["what-is-a-distributed-system", "why-distributed-is-hard", "rpc-timeouts-retries-and-backpressure", "cap-and-pacelc", "consistency-models"]),
  ("Time & Agreement", ["clocks-and-ordering", "replicated-logs-and-state-machine-replication", "consensus-and-raft", "leader-election-and-coordination"]),
  ("Replication & Partitioning", ["replication-strategies", "quorums-and-leaderless-replication", "consistent-hashing-and-data-placement", "partitioning-and-rebalancing", "anti-entropy-merkle-trees-and-read-repair", "multi-region-and-geo-distribution"]),
  ("Agreement in Depth", ["paxos-and-its-variants", "byzantine-fault-tolerance-and-blockchains", "failure-detection-gossip-and-membership", "distributed-locks-leases-and-fencing"]),
  ("Data", ["distributed-transactions", "exactly-once-idempotency-and-delivery-semantics", "crdts-and-eventual-consistency", "distributed-snapshots-and-global-state", "stream-processing", "batch-processing-mapreduce-and-spark", "distributed-caching-and-cache-consistency"]),
  ("Reliability at Scale", ["tail-latency-and-performance-at-scale", "cascading-failures-and-metastability", "patterns-of-distributed-systems"]),
  ("Messaging & Streaming Platforms", ["apache-kafka-architecture-and-internals", "kafka-producers-consumers-and-delivery-guarantees", "kafka-ecosystem-connect-streams-and-operations", "rabbitmq-pulsar-nats-and-choosing-a-broker"]),
  ("Famous Data & Coordination Systems", ["redis-replication-sentinel-and-cluster", "zookeeper-etcd-and-consul", "amazon-dynamo-and-dynamodb", "bigtable-hbase-and-wide-column-internals", "spanner-cockroachdb-and-newsql", "gfs-hdfs-and-distributed-file-systems", "elasticsearch-as-a-distributed-system"]),
  ("Compute & Orchestration Systems", ["cluster-schedulers-borg-yarn-and-kubernetes", "ray-dask-and-distributed-computing-frameworks", "temporal-and-durable-execution"]),
  ("Practice", ["case-study-building-a-distributed-key-value-store", "distributed-technologies-cheatsheet", "distributed-systems-case-studies", "testing-and-verifying-distributed-systems", "replication-and-failure-lab", "distributed-systems-interview-questions"]),
])

track("java", "Java", "The complete Java guide — from your first program to the JVM's internals, modern concurrency, performance and an end-to-end project.",
  "A one-stop, example-driven guide to Java built around a running coffee-shop app, Brewly: the language from a guided first program, types, references and pass-by-value through OOP, static and final, immutability, records, sealed types and pattern matching; the core APIs for exceptions, Optional, dates, numbers, I/O, JSON and HTTP; collections and generics in depth; lambdas and streams; how the JVM loads, compiles and garbage-collects code, with G1, ZGC, memory leaks and profiling; concurrency from threads and locks to virtual threads, structured concurrency and a field guide to concurrency bugs; the build, test and logging ecosystem; an end-to-end case study and interview preparation.",
  "coffee", "#e76f00", "Languages & Runtimes", 12, [
  ("Getting Started", ["java-introduction", "java-basics", "variables-and-data-types", "operators-and-expressions", "control-flow", "methods", "references-stack-heap-and-pass-by-value", "arrays", "strings-in-depth"]),
  ("Object-Oriented Java", ["java-oop", "classes-and-objects", "encapsulation-and-access-control", "static-final-and-initialization-order", "inheritance-and-polymorphism", "abstract-classes-and-interfaces", "nested-and-anonymous-classes", "enums-in-depth", "records-and-sealed-classes", "immutability-and-defensive-copying", "object-class-methods"]),
  ("Core APIs", ["java-exceptions", "exception-handling-in-practice", "java-optional", "date-and-time-api", "math-and-bigdecimal", "regular-expressions", "java-io-and-nio", "serialization-and-json", "http-client-and-networking"]),
  ("Collections & Generics", ["java-collections", "lists-in-depth", "hashmap-internals", "sets-queues-and-deques", "comparable-and-comparator", "iterators-and-collection-utilities", "java-generics"]),
  ("Functional Java", ["java-streams-and-lambdas", "lambdas-and-functional-interfaces", "stream-api-in-depth"]),
  ("Modern & Advanced Java", ["modern-java", "pattern-matching", "annotations-and-reflection", "java-modules"]),
  ("The JVM", ["jvm-architecture", "class-loading", "bytecode-and-class-files", "jit-compilation", "jvm-memory-and-gc", "garbage-collectors-in-depth", "memory-leaks-and-reference-types", "jvm-tuning-and-troubleshooting", "benchmarking-and-profiling", "graalvm-and-native-image"]),
  ("Concurrency", ["java-concurrency", "threads-and-thread-lifecycle", "synchronization-and-locks", "java-memory-model", "executors-and-thread-pools", "completablefuture", "concurrent-collections-and-atomics", "fork-join-and-parallel-streams", "virtual-threads", "structured-concurrency-and-scoped-values", "concurrency-bugs-and-how-to-fix-them"]),
  ("Tooling & Ecosystem", ["maven-and-gradle", "testing-with-junit-and-mockito", "logging-in-java", "jdbc"]),
  ("Projects & Interviews", ["effective-java-practices", "case-study-building-brewly", "java-for-coding-interviews", "java-interview-questions"]),
])

track("spring", "Spring & Spring Boot", "IoC, DI, Boot auto-configuration, REST APIs, JPA, transactions, security, testing and microservices.",
  "Spring from first principles to production: the IoC container and dependency injection, beans, configuration and AOP; how Spring Boot's starters and auto-configuration work; building REST APIs with Spring MVC and WebFlux; data access with JDBC, JPA, Hibernate and Spring Data; transactions; Spring Security with JWT and OAuth2; testing; Actuator and observability; messaging, microservices and deployment; and interview preparation.",
  "leaf", "#6db33f", "Languages & Runtimes", 13, [
  ("Spring Fundamentals", ["spring-introduction", "ioc-and-dependency-injection", "spring-beans-and-lifecycle", "spring-configuration", "spring-aop"]),
  ("Spring Boot", ["spring-boot-introduction", "spring-boot-auto-configuration", "spring-boot-configuration"]),
  ("Building Web APIs", ["spring-mvc-and-rest-controllers", "validation-and-error-handling", "rest-clients", "spring-webflux"]),
  ("Data Access", ["spring-jdbc-and-migrations", "jpa-and-hibernate", "spring-data-jpa", "spring-transactions", "spring-caching"]),
  ("Security", ["spring-security-fundamentals", "jwt-and-oauth2"]),
  ("Testing", ["testing-spring-boot", "testcontainers-and-integration-testing-in-spring"]),
  ("Production & Microservices", ["actuator-and-observability", "scheduling-and-async", "messaging-with-kafka-and-rabbitmq", "spring-cloud-and-microservices", "spring-cloud-gateway", "deploying-spring-boot", "spring-batch-in-practice"]),
  ("Projects & Interviews", ["build-a-rest-api-with-spring-boot", "spring-interview-questions"]),
])

track("javascript", "JavaScript & TypeScript", "Closures, prototypes, the event loop, V8 internals and TypeScript.",
  "JavaScript as it really works: types and coercion, scope and closures, this, prototypes, the event loop, promises and async/await, modules, how V8 parses and optimises your code — and TypeScript's type system.",
  "braces", "#f0b400", "Languages & Runtimes", 14, [
  ("Core Language", ["js-basics", "types-and-coercion", "numbers-dates-and-intl", "strings-regex-and-unicode", "scope-closures-hoisting", "functions-in-depth", "this-keyword", "objects-and-property-descriptors", "prototypes-and-classes", "modern-javascript-es2015-to-es2025"]),
  ("Collections & Iteration", ["arrays-and-array-methods-in-depth", "maps-sets-and-weak-references", "iterators-and-generators", "proxy-reflect-and-symbols"]),
  ("Async", ["event-loop", "promises-and-async-await", "async-patterns-concurrency-retries-and-cancellation", "error-handling-and-debugging"]),
  ("Runtime & Ecosystem", ["v8-engine-internals", "memory-management-and-leaks", "modules", "browser-apis-fetch-storage-and-workers", "nodejs-internals", "dom-and-events-in-depth", "testing-javascript-with-vitest"]),
  ("TypeScript", ["typescript-basics", "typescript-advanced-types"]),
  ("Patterns & Practice", ["functional-programming-in-javascript", "javascript-design-patterns"]),
  ("Interview Prep", ["javascript-interview-questions-and-polyfills"]),
])

track("typescript", "TypeScript", "The type system in depth: inference, narrowing, generics, conditional and mapped types, tsconfig and real-world patterns.",
  "TypeScript from first principles to type-level programming: how types are erased, inference and narrowing, discriminated unions, classes, generics, keyof and indexed access, conditional types with infer, mapped and template literal types, every utility type, variance and soundness, tsconfig and declaration files, runtime validation with Zod, typing React, design patterns like branded types, publishing typed libraries, and interview questions.",
  "filecode", "#3178c6", "Languages & Runtimes", 14.5, [
  ("Foundations", ["typescript-why-and-setup", "basic-types-and-inference", "functions-in-typescript", "objects-interfaces-and-type-aliases", "unions-narrowing-and-type-guards", "classes-in-typescript", "enums-literals-and-const-assertions", "typescript-compiler-and-build-tooling", "strict-mode-and-compiler-flags-explained", "symbols-iterators-and-generators-in-typescript", "async-typescript-promises-and-async-iterators", "typescript-and-the-dom"]),
  ("Type-Level Programming", ["generics-in-depth", "keyof-typeof-and-indexed-access-types", "conditional-types-and-infer", "mapped-and-template-literal-types", "utility-types-explained", "variance-assignability-and-soundness", "discriminated-unions-and-state-modeling", "recursive-types-and-json-modeling", "satisfies-and-const-type-parameters", "declaration-merging-and-module-augmentation"]),
  ("TypeScript in Practice", ["tsconfig-modules-and-declaration-files", "runtime-validation-with-zod", "typescript-with-react", "typescript-design-patterns-branded-types-and-builders", "typescript-for-libraries-and-monorepos", "modules-esm-cjs-and-type-only-imports", "writing-declaration-files", "decorators-in-typescript", "error-handling-patterns-and-result-types", "typescript-with-node-and-express", "type-safe-apis-trpc-and-openapi", "testing-typescript-with-vitest"]),
  ("Production TypeScript", ["migrating-javascript-to-typescript", "type-checker-performance", "common-typescript-errors-explained", "typescript-best-practices-and-code-review-checklist"]),
  ("Practice & Interviews", ["type-level-challenges-workbook", "typescript-interview-questions"]),
])

track("kotlin", "Kotlin", "Modern, null-safe Kotlin: idioms, sealed types, generics, coroutines and Flow, Android with Compose, Ktor and Multiplatform.",
  "Kotlin from the basics to production: syntax and expressions, null safety, functions and lambdas, classes, data, sealed and value classes, collections and sequences, generics and variance, coroutines and structured concurrency, Flow and channels, extensions and DSLs, Android with Jetpack Compose, backends with Ktor and Spring, Kotlin Multiplatform, and interview questions.",
  "hexagon", "#7f52ff", "Languages & Runtimes", 12.5, [
  ("Language Foundations", ["kotlin-basics-and-syntax", "null-safety-and-the-type-system", "functions-lambdas-and-higher-order-functions", "classes-objects-data-and-sealed-classes", "collections-and-sequences", "generics-variance-and-reified-types", "strings-and-text-in-kotlin", "interfaces-inheritance-and-delegation", "enums-value-classes-and-type-aliases", "exceptions-and-error-handling-in-kotlin", "properties-and-delegated-properties", "operator-overloading-and-conventions", "annotations-and-reflection-in-kotlin", "java-interop-in-kotlin"]),
  ("Concurrency", ["coroutines-fundamentals", "flows-and-channels", "coroutine-cancellation-exceptions-and-supervision", "stateflow-sharedflow-and-reactive-state", "shared-mutable-state-mutex-and-actors", "testing-coroutines-and-flows"]),
  ("Idioms & Platforms", ["extensions-scope-functions-and-dsls", "kotlin-for-android-and-jetpack-compose", "kotlin-on-the-server-ktor-and-spring", "kotlin-multiplatform"]),
  ("Ecosystem & Production", ["gradle-kotlin-dsl-and-builds", "testing-kotlin-junit-kotest-and-mockk", "kotlinx-serialization-and-json", "kotlin-design-patterns-and-idioms", "kotlin-performance-and-jvm-internals"]),
  ("Interview Prep", ["kotlin-interview-questions"]),
])

track("csharp", "C# and .NET", "Modern C# and the .NET runtime: types, records, LINQ, async/await, GC and Span, ASP.NET Core, EF Core and testing.",
  "C# and .NET from the language to production: value and reference types, classes, records and interfaces, generics, delegates and events, LINQ, nullable reference types and pattern matching, async/await and Tasks, the garbage collector, Span and performance, CLR, JIT and Native AOT internals, ASP.NET Core web APIs, Entity Framework Core, dependency injection, configuration and testing, and interview questions.",
  "hash", "#512bd4", "Languages & Runtimes", 12.7, [
  ("Language", ["csharp-and-dotnet-overview", "types-values-and-references", "classes-records-and-interfaces", "generics-delegates-and-events", "linq-in-depth", "nullable-reference-types-and-pattern-matching", "csharp-strings-formatting-and-text", "collections-in-csharp", "exceptions-and-error-handling-in-csharp", "properties-operators-and-extension-members", "modern-csharp-12-to-14-features", "attributes-reflection-and-source-generators"]),
  ("Runtime & Performance", ["async-await-and-tasks", "memory-gc-span-and-performance", "clr-jit-and-runtime-internals", "threads-parallelism-and-concurrent-collections", "channels-and-async-streams-in-csharp", "benchmarking-and-profiling-dotnet"]),
  ("Building Applications", ["aspnet-core-web-apis", "entity-framework-core", "dependency-injection-configuration-and-testing", "dotnet-cli-projects-and-nuget", "files-streams-and-json-serialization-in-csharp", "http-clients-and-resilience-in-dotnet", "aspnet-core-authentication-and-authorization", "logging-observability-and-opentelemetry-in-dotnet", "background-services-and-worker-processes", "grpc-and-signalr-in-dotnet", "testing-in-depth-xunit-mocks-and-integration-tests"]),
  ("Interview Prep", ["csharp-interview-questions"]),
])

track("python", "Python", "Python from first program to internals, plus data science, machine learning and AI engineering in Python.",
  "Python from a guided first program to CPython internals, then the three things Python is most used for. The language: names and mutability, data structures, functions, classes and the data model, generators, typing, modern Python, the GIL and free-threading, asyncio. Production: packaging, testing, databases, HTTP clients, web APIs and performance. Data science: NumPy, pandas, cleaning, groupby and reshaping, time series, visualisation, EDA, statistics and A/B tests, Polars, DuckDB and big data. Machine learning: scikit-learn pipelines, an end-to-end churn model, tuning, gradient boosting, clustering, forecasting, PyTorch and NLP. AI engineering: LLM APIs, prompting, structured output and tool use, embeddings, RAG, agents and MCP, evals, local models and production. All around one running example, the Leafline plant shop.",
  "feather", "#3776ab", "Languages & Runtimes", 15, [
  ("Getting Started", ["python-basics", "python-setup-uv-venvs-and-the-repl", "names-objects-and-mutability"]),
  ("The Language", ["python-data-structures", "python-strings-and-text-processing", "comprehensions-unpacking-and-pattern-matching", "python-functions-and-decorators", "python-exceptions-and-error-handling", "python-oop-and-data-model", "iterators-and-generators", "context-managers-and-resource-management"]),
  ("Standard Library & Modelling", ["python-modules-imports-and-project-layout", "collections-itertools-and-functools", "python-files-io-and-serialization", "dates-times-and-time-zones", "dataclasses-attrs-and-pydantic", "python-typing", "cli-apps-logging-and-configuration"]),
  ("Modern Python & Internals", ["modern-python-3-8-to-3-14", "cpython-internals", "python-memory-and-gil", "free-threaded-python-and-the-jit", "descriptors-and-metaclasses"]),
  ("Concurrency", ["python-concurrency-and-asyncio", "asyncio-in-practice-taskgroups-cancellation-and-timeouts", "threads-processes-and-concurrent-futures"]),
  ("Production Python", ["python-packaging", "python-testing-pytest-and-quality", "databases-from-python-sqlite-and-sqlalchemy", "http-clients-and-resilient-api-calls", "python-web-apis-fastapi-and-django", "python-performance-profiling-and-optimization"]),
  ("Data Science Foundations", ["data-science-with-python-and-jupyter", "numpy-and-pandas-essentials", "numpy-in-depth", "pandas-in-depth-indexing-selection-and-dtypes", "data-cleaning-with-pandas", "groupby-merge-and-reshaping-in-pandas", "time-series-with-pandas", "data-visualization-with-matplotlib-seaborn-and-plotly", "exploratory-data-analysis-in-practice"]),
  ("Statistics & Experiments", ["statistics-for-data-science-in-python", "hypothesis-testing-and-ab-tests", "regression-analysis-with-statsmodels"]),
  ("Data at Scale", ["polars-and-duckdb", "big-data-with-arrow-parquet-dask-and-spark", "data-pipelines-and-data-quality"]),
  ("Machine Learning with Python", ["scikit-learn-fundamentals-and-pipelines", "building-a-churn-model-end-to-end", "model-evaluation-and-tuning-in-practice", "gradient-boosting-with-xgboost-and-lightgbm", "clustering-and-customer-segmentation", "time-series-forecasting-in-python", "deep-learning-with-pytorch-in-practice", "nlp-with-python-from-tf-idf-to-transformers"]),
  ("AI Engineering with Python", ["ai-engineering-with-python-overview", "calling-llm-apis-from-python", "prompt-engineering-for-developers", "structured-outputs-and-tool-use", "embeddings-and-vector-search-in-python", "building-a-rag-pipeline-in-python", "building-ai-agents-and-mcp-servers-in-python", "evaluating-llm-applications", "running-open-models-locally", "llm-apps-in-production"]),
  ("Projects & Interview Prep", ["project-build-a-url-shortener-with-fastapi", "case-study-leafline-sales-analysis-and-churn", "project-plant-care-assistant-with-rag", "python-interview-questions", "data-science-interview-questions", "ai-engineering-interview-questions"]),
])

track("rust", "Rust", "Ownership, borrowing, lifetimes, traits — memory safety without GC.",
  "Rust's big idea — memory safety without a garbage collector — explained from scratch: ownership, borrowing and lifetimes, structs, enums and pattern matching, traits and generics, error handling, smart pointers, fearless concurrency and async.",
  "cog", "#ce422b", "Languages & Runtimes", 16, [
  ("Foundations", ["rust-basics", "ownership", "borrowing-and-lifetimes", "lifetimes-in-depth", "structs-enums-and-matching", "strings-and-text-in-rust", "collections-in-rust"]),
  ("Abstractions", ["traits-and-generics", "advanced-traits-and-the-type-system", "error-handling-in-rust", "smart-pointers", "iterators-closures-and-zero-cost-abstractions", "macros-and-metaprogramming", "rust-design-patterns-and-idioms"]),
  ("Ecosystem & Tooling", ["modules-crates-and-cargo", "testing-and-tooling-in-rust", "serde-and-serialization-in-rust", "performance-and-profiling-in-rust"]),
  ("Concurrency & Async", ["fearless-concurrency", "async-rust", "tokio-in-practice", "web-services-with-axum"]),
  ("Low Level, Projects & Interviews", ["unsafe-rust-and-ffi", "project-build-a-cli-tool-in-rust", "rust-interview-questions", "atomics-memory-ordering-and-lock-free-rust", "embedded-rust-and-no-std", "rust-and-webassembly", "databases-with-sqlx-in-rust", "project-build-a-key-value-store-in-rust"]),
])

track("compilers", "Compilers & Interpreters", "Lexing, parsing, ASTs, IR, optimisation, codegen and GC.",
  "How programming languages are implemented: lexers, parsers and grammars, abstract syntax trees, type checking, intermediate representations, optimisation passes, code generation, interpreters and virtual machines, and garbage collection algorithms.",
  "function", "#64748b", "Languages & Runtimes", 17, [
  ("Front End", ["compiler-overview", "lexical-analysis", "regular-expressions-and-finite-automata", "parsing", "lr-parsing-and-parser-generators", "pratt-parsing-and-operator-precedence", "semantic-analysis", "type-systems-in-depth", "type-inference-hindley-milner", "compiler-diagnostics-and-error-recovery", "macros-and-metaprogramming"]),
  ("Hands-On", ["build-a-tree-walking-interpreter", "build-a-bytecode-compiler-and-vm"]),
  ("Middle & Back End", ["intermediate-representation-and-optimization", "ssa-and-dataflow-analysis", "loop-optimizations-and-vectorization", "code-generation", "instruction-selection-and-register-allocation", "llvm-in-practice", "linkers-loaders-and-object-files", "generics-implementation-monomorphization-and-dictionaries", "interprocedural-optimization-inlining-lto-and-pgo"]),
  ("Runtimes", ["interpreters-and-vms", "jit-compilers-in-depth", "garbage-collection-algorithms", "runtime-representation-closures-objects-and-exceptions", "webassembly", "language-servers-and-compiler-tooling", "compiler-testing-and-fuzzing"]),
  ("Interview Prep", ["compilers-interview-questions"]),
])

track("web", "Web Development", "HTML, CSS, browsers, React, Node, APIs, auth, security and performance.",
  "Building for the web from scratch: semantic HTML, modern CSS layout, how browsers render pages, JavaScript in the browser, React and state, servers with Node, REST and GraphQL APIs, authentication, web security, performance and rendering strategies.",
  "globe", "#3b82f6", "Web & Cloud", 18, [
  ("Frontend Foundations", ["html", "css-fundamentals", "css-layout", "responsive-design-and-modern-css", "css-architecture-tailwind-and-design-systems", "browser-rendering", "dom-and-events", "how-the-web-works-http-dns-and-browsers", "web-components-and-shadow-dom", "internationalization-and-localization"]),
  ("Frameworks", ["react-fundamentals", "react-state-and-hooks", "rendering-strategies"]),
  ("React in Depth", ["react-performance-and-rendering-internals", "react-data-fetching-forms-and-routing", "state-management-at-scale", "nextjs-app-router-in-practice"]),
  ("Backend", ["backend-fundamentals", "rest-and-graphql", "authentication", "soap-and-wsdl-web-services", "realtime-web-websockets-and-server-sent-events"]),
  ("Quality", ["web-security", "web-performance", "accessibility"]),
  ("Tooling, Testing & Offline", ["frontend-build-tools-bundlers-and-vite", "frontend-testing-vitest-testing-library-and-playwright", "pwas-service-workers-and-offline"]),
  ("Hands-On & Interviews", ["frontend-support-search-capstone", "web-development-interview-questions"]),
])

track("react", "React, Next.js & React Native", "React in depth, full-stack apps with Next.js, and native mobile apps with React Native and Expo.",
  "One track for the whole React ecosystem. React from the mental model to state, effects, refs, reconciliation and Fiber, custom hooks, state architecture, React 19 actions, concurrent rendering and Suspense, server components, TanStack Query, performance and the React Compiler, and testing. Then Next.js: App Router routing, data fetching and caching, server actions, middleware and auth, performance, SEO and deployment. Then React Native: architecture and Expo, navigation with Expo Router, styling, lists, animation and gestures, device APIs and offline storage, performance and native modules, and shipping with EAS. Ends with a full-stack web plus mobile project and interview questions.",
  "atom", "#149eca", "Web & Cloud", 18.2, [
  ("React Foundations", ["react-mental-model-and-jsx", "components-props-and-composition", "state-and-the-render-cycle", "effects-and-synchronization", "refs-portals-and-escape-hatches", "lists-keys-and-reconciliation"]),
  ("Advanced React", ["custom-hooks-and-hook-patterns", "context-and-state-architecture", "react-19-actions-use-and-forms", "concurrent-react-suspense-and-transitions", "react-server-components-explained", "data-fetching-with-tanstack-query", "react-performance-profiling-and-memoization", "testing-react-applications", "react-forms-with-react-hook-form-and-zod", "client-state-with-zustand-redux-toolkit-and-jotai", "react-accessibility-and-design-systems"]),
  ("Next.js", ["nextjs-fundamentals-routing-and-layouts", "nextjs-data-fetching-caching-and-revalidation", "nextjs-server-actions-and-mutations", "nextjs-middleware-auth-and-route-handlers", "nextjs-performance-seo-and-deployment"]),
  ("React Native", ["react-native-fundamentals-and-architecture", "react-native-navigation-and-expo-router", "react-native-styling-lists-and-gestures", "react-native-native-apis-storage-and-offline", "react-native-performance-and-native-modules", "react-native-shipping-eas-and-app-stores"]),
  ("Projects & Interviews", ["project-full-stack-nextjs-app", "react-and-nextjs-interview-questions", "react-native-interview-questions"]),
])

track("angular", "Angular", "Modern Angular: standalone components, signals, DI, routing, forms, RxJS, change detection, SSR and NgRx.",
  "Angular the modern way: standalone components and templates with built-in control flow, signals and resources, dependency injection, the router with guards and lazy loading, typed reactive and signal forms, HttpClient and interceptors, the RxJS you actually need, change detection from zone.js and OnPush to zoneless, state with signal services, NgRx SignalStore and NgRx Store, SSR, hydration and @defer, testing, large-app architecture and migration, and interview questions.",
  "triangle", "#dd0031", "Web & Cloud", 18.3, [
  ("Foundations", ["angular-overview-and-cli", "components-templates-and-control-flow", "signals-and-reactivity", "dependency-injection-in-angular", "routing-in-angular", "forms-in-angular", "http-client-and-data-loading"]),
  ("Advanced Angular", ["rxjs-for-angular-developers", "change-detection-zones-and-zoneless", "state-management-ngrx-and-signal-store", "angular-ssr-hydration-and-defer", "testing-angular-applications", "angular-architecture-and-best-practices"]),
  ("Components in Depth", ["component-communication-inputs-outputs-and-model", "lifecycle-hooks-and-render-callbacks", "content-projection-and-templates", "custom-directives-attribute-and-structural", "pipes-built-in-and-custom", "styling-encapsulation-and-animations"]),
  ("UI, Quality and Security", ["angular-material-and-cdk", "angular-i18n-and-accessibility", "angular-security-xss-and-auth", "angular-error-handling-and-logging"]),
  ("Shipping Angular", ["angular-performance-optimization", "angular-build-deploy-and-environments", "angular-pwa-and-service-workers", "micro-frontends-with-angular", "migrating-to-modern-angular", "project-build-an-angular-dashboard"]),
  ("Interview Prep", ["angular-interview-questions"]),
])

track("frontend-frameworks", "Vue, Svelte & Other Frameworks", "Vue and Nuxt, Svelte and SvelteKit, SolidJS, Astro, htmx, Qwik and web components, compared.",
  "Beyond React and Angular: how frontend frameworks differ (virtual DOM, signals, compilation, islands, resumability, hypermedia) and how to choose. Vue 3 with the Composition API, its reactivity internals, Vue Router, Pinia and Nuxt; Svelte 5 runes and SvelteKit; SolidJS fine-grained reactivity; Astro islands for content sites; htmx, Alpine, Qwik and Preact; and framework-agnostic web components with Lit. Ends with interview questions.",
  "layers", "#42b883", "Web & Cloud", 18.4, [
  ("Choosing a Framework", ["frameworks-compared-and-choosing"]),
  ("Vue", ["vue-fundamentals-and-composition-api", "vue-reactivity-in-depth", "vue-router-pinia-and-state", "nuxt-full-stack-vue", "vue-components-props-emits-and-slots", "vue-composables-and-reusable-logic", "vue-forms-and-validation", "vue-typescript-and-tooling", "testing-vue-applications", "vue-performance-and-large-apps", "nuxt-data-fetching-rendering-and-deployment"]),
  ("Svelte & Solid", ["svelte-5-and-runes", "sveltekit-full-stack-svelte", "solidjs-and-fine-grained-reactivity", "svelte-transitions-actions-and-advanced-patterns", "sveltekit-forms-actions-and-auth", "testing-svelte-and-sveltekit", "solidstart-full-stack-solid"]),
  ("Beyond SPAs", ["astro-and-islands-architecture", "htmx-qwik-and-other-approaches", "web-components-and-lit", "astro-content-collections-and-server-rendering", "htmx-hypermedia-apps-in-depth", "alpinejs-lightweight-interactivity", "qwik-and-resumability-in-depth", "preact-and-signals"]),
  ("Cross-Framework Engineering", ["vite-and-frontend-build-tooling", "micro-frontends-and-module-federation"]),
  ("Interview Prep", ["frontend-frameworks-interview-questions"]),
])

track("nodejs", "Node.js Backend Engineering", "Express APIs, async and streams, databases, real-time, queues, testing and production.",
  "Build and run backend services in Node.js: Express APIs with validation and error handling, async patterns, streams and performance, databases and ORMs, WebSockets and job queues, event-driven services, testing, Docker and Kubernetes deployment.",
  "server", "#5fa04e", "Web & Cloud", 18.5, [
  ("Runtime Foundations", ["nodejs-runtime-fundamentals-and-modules", "nodejs-event-loop-in-depth", "nodejs-core-modules-fs-path-events-and-crypto", "typescript-for-nodejs-backends", "npm-packages-and-supply-chain-security", "nodejs-cli-tools-and-scripting"]),
  ("Building APIs", ["express-rest-api-from-scratch", "nodejs-api-design-and-validation", "nestjs-and-fastify-frameworks", "nodejs-databases-and-orms", "nodejs-authentication-and-security", "graphql-apis-with-nodejs", "nodejs-project-structure-and-architecture", "nodejs-rate-limiting-and-api-protection"]),
  ("Async, Networking and Performance", ["nodejs-async-streams-and-performance", "nodejs-http-clients-and-networking", "nodejs-worker-threads-and-child-processes", "nodejs-caching-jobs-and-file-uploads", "nodejs-realtime-queues-and-microservices", "webhooks-and-notifications-in-nodejs", "nodejs-server-sent-events-and-streaming-responses"]),
  ("Production", ["nodejs-error-handling-and-resilience", "nodejs-configuration-secrets-and-environments", "nodejs-logging-and-observability", "nodejs-testing-deployment-and-production", "nodejs-debugging-profiling-and-memory-leaks", "nodejs-clustering-scaling-and-graceful-shutdown", "nodejs-docker-and-kubernetes-deployment"]),
  ("Projects and Interview Prep", ["project-build-a-realtime-chat-backend", "nodejs-interview-questions"]),
])

track("devops", "DevOps & Cloud", "Linux, Git, Docker, Kubernetes, CI/CD, cloud and infrastructure as code.",
  "Shipping and running software: Linux and the shell, Git internals, Docker and containers, Kubernetes, CI/CD pipelines, cloud fundamentals, infrastructure as code, and monitoring.",
  "cloud", "#0ea5e9", "Web & Cloud", 19, [
  ("Culture & Tools", ["devops-culture-and-principles", "linux-essentials", "git", "docker"]),
  ("Platforms", ["kubernetes", "cloud-fundamentals", "aws-azure-and-gcp-compared", "serverless-and-edge", "cloud-iam-and-workload-identity", "dns-tls-and-certificate-management", "cloud-networking-vpcs-subnets-and-load-balancers", "cloud-storage-and-managed-databases"]),
  ("Delivery", ["ci-cd", "infrastructure-as-code", "immutable-infrastructure-and-golden-images", "zero-downtime-deployments-and-database-migrations", "platform-engineering-and-developer-portals", "secrets-and-configuration-management", "devsecops-and-shift-left-security"]),
  ("Reliability Engineering", ["monitoring-and-sre", "slos-and-error-budgets-in-practice", "incident-management-and-on-call", "backup-and-disaster-recovery", "chaos-engineering-and-resilience-testing", "load-testing-and-capacity-planning", "devops-troubleshooting-scenarios-lab", "multi-region-and-high-availability-design"]),
  ("Cost, Practice & Interviews", ["finops-and-cloud-cost-management", "devops-end-to-end-project", "devops-interview-questions"]),
])

track("linux", "Linux & Shell", "Filesystem and core commands, permissions, packages, processes, systemd, bash, text tools, SSH, firewalls, boot, hardening, networking and performance troubleshooting.",
  "The practical Linux skills every engineer and SRE needs: the filesystem and core commands, users and permissions, package management, processes and systemd units and timers, writing reliable bash, grep, sed and awk, SSH tunnels, firewalls with netfilter and nftables, the boot process, hardening with SELinux and auditd, network and performance debugging, storage, and interview scenarios.",
  "terminal", "#eab308", "Web & Cloud", 14.1, [
  ("Fundamentals", ["linux-filesystem-and-core-commands", "shell-pipes-redirection-and-job-control", "users-permissions-and-sudo", "package-management-and-software", "processes-signals-and-systemd", "storage-lvm-and-filesystems"]),
  ("Shell Productivity", ["bash-scripting", "text-processing-grep-sed-awk", "find-xargs-and-command-line-power-tools", "vim-tmux-and-terminal-productivity", "ssh-and-tunnels", "environment-variables-shell-startup-and-dotfiles", "archives-compression-and-file-transfer"]),
  ("System Administration", ["systemd-units-timers-and-journald", "boot-process-and-kernel-modules", "firewalls-iptables-nftables-and-ufw", "linux-hardening-and-mandatory-access-control", "cron-logging-and-log-management", "linux-network-configuration", "backups-rsync-and-disaster-recovery", "nfs-samba-and-network-filesystems"]),
  ("Under the Hood", ["namespaces-cgroups-and-containers-from-scratch", "proc-sys-and-kernel-tuning", "memory-management-swap-and-the-oom-killer", "virtualization-with-kvm-and-qemu"]),
  ("Troubleshooting", ["network-troubleshooting", "performance-troubleshooting", "tracing-and-debugging-strace-gdb-and-ebpf", "deploying-a-web-service-on-linux", "linux-interview-questions"]),
])

track("containers", "Docker & Kubernetes", "Docker and Kubernetes from zero: your first container and image, local clusters, YAML and core objects, then internals, scheduling, Gateway API, service mesh, stateful workloads, managed clusters, two hands-on projects and interview and certification prep.",
  "Docker and Kubernetes end to end, starting from nothing: installing Docker, VMs vs containers, your first image in Node, Python, Go and Spring Boot, the CLI, how containers work (namespaces, cgroups, runc), image internals, BuildKit and real-world Dockerfiles; local clusters with kind, minikube and k3d, YAML, labels and core objects, kubectl mastery, the API server, etcd, scheduler and kubelet, CNI networking, CRDs and operators; requests, limits, affinity and taints, Gateway API, Istio and Linkerd, StatefulSets and databases on Kubernetes, EKS, GKE and AKS, Helm, RBAC, observability, GitOps, upgrades, troubleshooting, a Compose project and a Kubernetes lab, a cheat sheet, a deep interview bank and CKA, CKAD and CKS prep.",
  "container", "#2563eb", "Web & Cloud", 14.2, [
  ("Docker Essentials", ["containers-from-zero", "your-first-docker-image", "docker-cli-in-depth", "dockerfile-best-practices", "docker-compose", "docker-networking-and-volumes", "container-security"]),
  ("Docker Deep Dive", ["containers-from-scratch", "docker-architecture-and-runtimes", "image-internals-and-registries", "buildkit-and-advanced-builds", "dockerizing-real-applications"]),
  ("Kubernetes Core", ["local-kubernetes-clusters", "kubernetes-yaml-labels-and-objects", "kubernetes-architecture", "pods-and-workloads", "services-ingress-and-networking", "config-secrets-and-storage", "kubectl-mastery"]),
  ("Kubernetes Internals", ["api-server-etcd-and-controllers", "scheduler-and-kubelet-internals", "kubernetes-networking-deep-dive", "crds-and-operators"]),
  ("Kubernetes in Production", ["helm-and-kustomize", "scheduling-and-resource-management", "autoscaling-and-scheduling", "gateway-api", "service-mesh-istio-and-linkerd", "stateful-workloads-on-kubernetes", "kubernetes-security-and-rbac", "kubernetes-observability", "gitops-and-progressive-delivery", "managed-kubernetes-eks-gke-aks", "cluster-operations-and-upgrades", "kubernetes-troubleshooting"]),
  ("Hands-On", ["docker-hands-on-project", "kubernetes-hands-on-project"]),
  ("Reference & Interview Prep", ["docker-and-kubernetes-cheat-sheet", "docker-and-kubernetes-interview-questions", "cka-ckad-cks-exam-prep"]),
])

track("terraform", "Terraform & Ansible", "Infrastructure as code: Terraform workflow, state, modules, CI pipelines, and Ansible configuration management.",
  "Provision and configure infrastructure as code. Terraform fundamentals, remote state and drift, modules and repository layout, production CI/CD with policy and testing, plus Ansible playbooks, roles, Jinja2, vault and dynamic inventory, a hands-on AWS project and interview prep.",
  "cog", "#7c3aed", "Web & Cloud", 14.3, [
  ("Terraform Core", ["terraform-basics", "hcl-language-deep-dive", "terraform-providers-and-resource-lifecycle", "terraform-state-and-backends", "terraform-modules-and-workspaces", "terraform-data-sources-and-cross-stack-references"]),
  ("Terraform in Production", ["terraform-in-practice", "terraform-import-refactoring-and-state-surgery", "terraform-testing-security-and-policy", "terraform-drift-and-day-2-operations", "infracost-and-infrastructure-cost-control", "terraform-aws-hands-on-project", "atlantis-and-terraform-pull-request-automation", "hcp-terraform-and-terraform-enterprise", "terraform-gcp-hands-on-project"]),
  ("Terraform at Scale", ["terragrunt-and-multi-environment-layouts", "terraform-for-azure-and-gcp", "terraform-with-kubernetes-and-helm", "writing-a-custom-terraform-provider", "terraform-performance-and-large-scale-state", "terraform-stacks-and-ephemeral-resources"]),
  ("Beyond Terraform", ["opentofu-cdktf-and-pulumi", "crossplane-and-kubernetes-native-iac", "packer-and-image-pipelines"]),
  ("Ansible", ["ansible-fundamentals", "ansible-roles-and-production", "ansible-templates-vault-and-dynamic-inventory", "ansible-advanced-playbook-patterns", "ansible-testing-with-molecule-and-lint"]),
  ("Interview Prep", ["terraform-and-ansible-interview-questions"]),
])

track("cicd-tools", "CI/CD & Ops Tooling", "GitHub Actions, Jenkins, GitOps with Argo CD, Prometheus and Grafana, centralised logging, Nginx and secrets management.",
  "The delivery and operations toolchain: build pipelines with GitHub Actions and Jenkins, GitOps with Argo CD and Flux, metrics and alerting with Prometheus and Grafana, log pipelines with ELK, Loki and OpenTelemetry, Nginx reverse proxies, and secrets with Vault.",
  "rocket", "#16a34a", "Web & Cloud", 14.4, [
  ("Delivery", ["github-actions", "github-actions-advanced", "gitlab-ci-in-depth", "jenkins", "gitops-and-argocd", "deployment-strategies-and-release-engineering"]),
  ("Pipelines at Scale", ["ci-pipeline-performance-and-caching", "monorepo-ci-with-nx-turborepo-and-bazel", "self-hosted-runners-and-ci-infrastructure", "testing-in-pipelines-and-preview-environments", "artifact-management-and-release-versioning"]),
  ("Advanced Delivery", ["flux-cd-in-depth", "feature-flags-and-progressive-rollouts", "tekton-and-kubernetes-native-pipelines", "argo-rollouts-and-automated-canary-analysis", "dora-metrics-and-delivery-analytics"]),
  ("Observability", ["prometheus-and-grafana", "logging-with-elk-and-loki", "opentelemetry-and-distributed-tracing", "promql-in-depth", "continuous-profiling-and-ebpf-observability", "alertmanager-and-alerting-design"]),
  ("Edge & Security", ["nginx-and-reverse-proxies", "envoy-traefik-and-api-gateways", "tls-certificates-and-cert-manager", "secrets-management-vault", "software-supply-chain-security", "policy-as-code-with-opa-and-kyverno", "static-analysis-and-quality-gates"]),
  ("Interview Prep", ["cicd-and-devops-tooling-interview-questions"]),
])

track("aws", "AWS", "EC2, S3, Lambda, VPC, IAM, DynamoDB, RDS and how to architect on Amazon Web Services.",
  "Amazon Web Services in practice: the global infrastructure and IAM, compute with EC2, containers and Lambda, storage with S3 and EBS, databases with RDS, Aurora and DynamoDB, networking with VPC, Route 53 and CloudFront, messaging and event-driven architecture, infrastructure as code, observability, security, cost and the Well-Architected Framework.",
  "cloudcog", "#f59e0b", "Web & Cloud", 20, [
  ("Getting Started", ["aws-fundamentals", "setting-up-your-aws-account", "iam"]),
  ("Compute", ["ec2", "load-balancing-and-auto-scaling", "lambda", "containers-on-aws", "eks-in-depth", "app-runner-beanstalk-lightsail-and-amplify"]),
  ("Storage & Databases", ["s3", "ebs-and-efs", "rds-and-aurora", "dynamodb", "elasticache", "purpose-built-databases"]),
  ("Networking", ["vpc", "route-53-and-cloudfront", "aws-networking-advanced"]),
  ("Integration", ["sqs-sns-and-eventbridge", "api-gateway-and-step-functions", "kinesis-and-data-streaming"]),
  ("Data & AI", ["analytics-athena-glue-redshift", "bedrock-and-sagemaker"]),
  ("Identity & Security", ["cognito-and-identity", "kms-and-secrets-manager", "aws-organizations-and-governance"]),
  ("Operations", ["cloudformation-and-cdk", "cloudwatch-and-observability", "aws-security", "systems-manager-and-fleet-operations", "backup-and-disaster-recovery", "cost-optimization", "well-architected-and-architectures"]),
  ("Tooling & Delivery", ["aws-cli-and-sdks", "aws-developer-tools-cicd"]),
  ("Migration & Hybrid", ["migration-and-hybrid-cloud"]),
  ("Architect Practice", ["aws-architecture-scenarios", "aws-certification-guide"]),
  ("Hands-On Tutorials", ["tutorial-static-website-s3-cloudfront", "tutorial-serverless-rest-api-with-sam", "tutorial-containers-on-ecs-fargate", "private-serverless-deployment-capstone"]),
])

track("gcp", "Google Cloud (GCP)", "Projects and IAM, Cloud Run, GKE, Compute Engine, global VPC, Cloud Storage, Spanner, BigQuery, Pub/Sub and Vertex AI.",
  "Google Cloud Platform in practice: the resource hierarchy and billing, IAM, service accounts and Workload Identity Federation, Compute Engine and managed instance groups, global VPC networking and load balancing, Cloud Run and serverless, GKE Autopilot, Cloud Storage, Cloud SQL, AlloyDB, Spanner, Firestore and Bigtable, BigQuery and the data stack, Pub/Sub and event-driven design, Vertex AI and Gemini, DevOps and observability, and architecture scenarios with interview questions.",
  "cloud", "#4285f4", "Web & Cloud", 20.1, [
  ("Foundations", ["gcp-fundamentals-and-resource-hierarchy", "gcp-iam-and-security", "gcloud-cli-sdks-and-client-libraries", "billing-budgets-and-cost-optimization", "organization-policies-and-landing-zones"]),
  ("Compute & Networking", ["compute-engine", "vpc-networking-and-load-balancing", "cloud-run-and-serverless", "gke-google-kubernetes-engine", "cloud-dns-cdn-and-cloud-armor", "hybrid-connectivity-vpn-interconnect-and-private-service-connect"]),
  ("Data & Messaging", ["cloud-storage", "gcp-databases", "bigquery-and-data-analytics", "pubsub-and-event-driven-architecture", "cloud-sql-and-alloydb-in-depth", "spanner-in-depth", "firestore-and-bigtable-in-depth", "dataflow-and-apache-beam", "dataproc-composer-and-dataplex"]),
  ("AI, Operations & Architecture", ["vertex-ai-and-gemini", "gcp-devops-observability-and-iac", "gcp-architecture-and-interview-questions", "cloud-build-artifact-registry-and-cloud-deploy", "cloud-monitoring-logging-and-sre-on-gcp", "gcp-high-availability-and-disaster-recovery"]),
  ("Security & Identity", ["workload-identity-federation-and-service-account-security", "secret-manager-and-cloud-kms", "vpc-service-controls-and-security-command-center"]),
  ("Integration & APIs", ["workflows-cloud-tasks-and-scheduler", "apigee-and-api-gateway"]),
])

track("cloudflare", "Cloudflare", "DNS, CDN and caching, WAF and DDoS protection, Zero Trust, Workers, D1, R2, KV, Durable Objects, Queues and Workers AI.",
  "Cloudflare from the ground up: how its anycast network works, DNS and SSL/TLS modes, caching and cache rules, the WAF, DDoS and bot protection, rate limiting, load balancing and Argo, Zero Trust with Access and Tunnel, and the developer platform: Workers, Pages, KV, D1, R2, Durable Objects, Queues, Hyperdrive, Workers AI and Vectorize. Real code, Wrangler and Terraform configuration, and production practices.",
  "cloud", "#f38020", "Web & Cloud", 20.15, [
  ("Foundations", ["cloudflare-fundamentals-and-the-global-network", "cloudflare-dns-in-depth", "ssl-tls-modes-and-certificates-on-cloudflare", "cdn-caching-and-cache-rules", "rules-engine-redirects-transforms-and-page-rules"]),
  ("Security", ["waf-and-managed-rulesets", "ddos-protection-and-how-cloudflare-absorbs-attacks", "bot-management-and-turnstile", "rate-limiting-and-api-shield", "zero-trust-access-and-cloudflare-tunnel"]),
  ("Performance & Networking", ["load-balancing-and-health-checks-on-cloudflare", "argo-smart-routing-and-performance-features", "images-stream-and-media-delivery", "spectrum-magic-transit-and-network-services"]),
  ("Workers Platform", ["cloudflare-workers-fundamentals", "wrangler-local-dev-and-deployment", "workers-kv", "d1-serverless-sqlite", "r2-object-storage", "durable-objects-and-stateful-edge", "queues-cron-triggers-and-workflows", "hyperdrive-and-connecting-to-databases", "cloudflare-pages-and-full-stack-apps"]),
  ("AI & Advanced", ["workers-ai-vectorize-and-ai-gateway", "realtime-websockets-and-durable-object-patterns", "workers-performance-limits-and-pricing"]),
  ("Operations", ["cloudflare-with-terraform-and-ci-cd", "observability-logs-analytics-and-logpush", "migrating-a-site-to-cloudflare", "project-build-a-full-stack-app-on-workers"]),
  ("Interview Prep", ["cloudflare-interview-questions"]),
])

track("azure", "Microsoft Azure", "Entra ID and RBAC, App Service, Functions, Container Apps, AKS, VNets, Storage, Azure SQL, Cosmos DB, Service Bus, Azure OpenAI and Bicep.",
  "Microsoft Azure in practice: the tenant, management group, subscription and resource group hierarchy, Entra ID, RBAC, managed identities and Key Vault, virtual machines and scale sets, VNets, private endpoints and load balancing, App Service and Azure Functions, Container Apps and AKS, Storage, Azure SQL, PostgreSQL and Cosmos DB, Service Bus, Event Grid and Event Hubs, Azure OpenAI and AI Foundry, Bicep, DevOps, Azure Monitor and governance, and architecture scenarios with interview questions.",
  "blocks", "#0078d4", "Web & Cloud", 20.2, [
  ("Foundations", ["azure-fundamentals-and-resource-hierarchy", "entra-id-rbac-and-security", "azure-cli-powershell-and-cloud-shell", "azure-key-vault-and-managed-identities", "azure-landing-zones-and-policy-at-scale", "azure-cost-management-and-finops"]),
  ("Compute & Networking", ["azure-virtual-machines-and-scale-sets", "azure-networking", "app-service-and-azure-functions", "aks-and-container-apps", "azure-load-balancing-front-door-and-application-gateway", "azure-hybrid-networking-vpn-and-expressroute", "azure-container-registry-and-image-supply-chain", "durable-functions-and-serverless-patterns"]),
  ("Data & Integration", ["azure-storage", "azure-databases", "azure-messaging-and-integration", "azure-openai-and-ai-foundry", "cosmos-db-in-depth", "azure-cache-for-redis", "azure-data-factory-synapse-and-fabric", "azure-api-management", "azure-ai-search-and-rag"]),
  ("Operations & Architecture", ["bicep-and-infrastructure-as-code", "azure-devops-monitoring-and-governance", "azure-architecture-and-interview-questions", "azure-monitor-log-analytics-and-kql", "azure-backup-site-recovery-and-disaster-recovery", "deploying-to-azure-with-github-actions-and-pipelines", "defender-for-cloud-and-microsoft-sentinel"]),
])

track("c", "C Programming", "Pointers, memory, structs, the preprocessor, system calls and undefined behaviour.",
  "C from first principles: compilation, types, pointers and arrays, strings, dynamic memory, structs and unions, the preprocessor and build tools, file and system-call I/O, and the undefined behaviour and debugging skills that systems work demands, then under the hood: process memory layout, how C compiles to assembly and the calling convention, processes, signals and IPC, event-driven I/O with epoll and io_uring, embedded and bare-metal C, and a JSON parser project.",
  "chip", "#64748b", "Languages & Runtimes", 16.1, [
  ("The Language", ["c-basics-and-compilation", "integers-and-floating-point-in-depth", "pointers-and-arrays", "multidimensional-arrays-and-matrices", "strings-and-memory-layout", "dynamic-memory-and-leaks", "storage-classes-scope-and-linkage", "const-volatile-restrict-and-qualifiers"]),
  ("Building Real Programs", ["structs-unions-and-bitfields", "function-pointers-callbacks-and-dispatch-tables", "c-preprocessor-and-build", "how-linking-works-symbols-and-elf", "c-standard-library-tour", "error-handling-patterns-in-c", "variadic-functions-and-generic-programming-in-c", "file-io-and-system-calls", "undefined-behavior-and-debugging", "testing-static-analysis-and-fuzzing-c"]),
  ("Systems in C", ["bit-manipulation-techniques-in-c", "data-structures-in-c", "custom-allocators-arenas-and-pools", "c-concurrency-pthreads-and-sockets", "secure-c-coding-and-cert-rules", "modern-c-c11-to-c23"]),
  ("Under the Hood & Beyond", ["process-memory-layout-stack-and-heap", "from-c-to-assembly-calling-conventions-and-abi", "processes-signals-and-ipc-in-c", "event-driven-io-with-select-poll-and-epoll", "embedded-c-and-bare-metal-programming", "project-json-parser-in-c", "c-interview-questions"]),
])

track("cpp", "C++", "RAII, move semantics, templates, the STL, concurrency and modern C++.",
  "Modern C++ for working engineers: references and value categories, classes and RAII, the rule of five, move semantics, perfect forwarding and smart pointers, casts and conversions, templates and concepts, STL containers and how they are implemented, vocabulary types like optional, variant and expected, lambdas, concurrency, the memory model and lock-free programming, exception safety, design patterns, networking with Asio, C++23 and C++26, and a hands-on concurrent cache project.",
  "braces", "#00599c", "Languages & Runtimes", 16.2, [
  ("Core Language", ["cpp-basics-and-references", "classes-raii-and-rule-of-five", "move-semantics-and-smart-pointers", "templates-and-concepts", "memory-and-object-lifetime", "undefined-behavior-in-cpp", "inheritance-virtual-functions-and-vtables", "operator-overloading-and-value-types", "value-categories-and-perfect-forwarding", "casts-rtti-and-type-conversions"]),
  ("Library & Idioms", ["stl-containers-and-algorithms", "lambdas-and-functional-cpp", "exceptions-and-error-handling", "modern-cpp-features", "strings-and-string-view", "iterators-and-custom-containers", "cpp-io-filesystem-and-chrono", "optional-variant-any-and-expected", "stl-container-internals"]),
  ("Advanced & Practical", ["cpp-idioms-crtp-pimpl-and-type-erasure", "cpp-performance-cache-and-optimization", "cpp-build-cmake-testing-and-tooling", "cpp20-ranges-coroutines-and-modules", "compile-time-programming-and-metaprogramming", "custom-allocators-and-memory-pools"]),
  ("Patterns, Networking & Projects", ["design-patterns-in-modern-cpp", "network-programming-with-asio", "cpp23-and-cpp26-whats-new", "project-thread-safe-lru-cache"]),
  ("Concurrency & Interviews", ["cpp-concurrency-and-memory-model", "cpp-concurrency-patterns-and-parallel-algorithms", "lock-free-programming-and-atomics", "cpp-for-competitive-programming", "cpp-interview-questions"]),
])

track("go", "Go", "Simple, fast, concurrent: slices, interfaces, goroutines, channels and the runtime.",
  "Go for backend and infrastructure work: the type system, slices and maps, structs and interfaces, error handling and defer, goroutines and channels, sync and context, the scheduler and garbage collector, generics, testing and building web services.",
  "zap", "#00add8", "Languages & Runtimes", 16.3, [
  ("The Language", ["go-basics", "slices-maps-and-strings-in-go", "structs-interfaces-and-methods", "errors-defer-and-panic", "reflection-and-type-assertions-in-go", "modern-go-iterators-and-new-features", "go-project-structure-and-idioms", "go-memory-model-and-atomics", "time-timers-and-scheduling-in-go", "cgo-unsafe-and-low-level-go"]),
  ("Standard Library & Tooling", ["go-modules-and-dependency-management", "go-standard-library-tour", "io-readers-writers-and-files-in-go", "json-and-serialization-in-go", "building-cli-tools-in-go"]),
  ("Concurrency", ["goroutines-and-channels", "sync-and-context", "go-concurrency-patterns", "go-runtime-scheduler-and-gc"]),
  ("Production Go", ["generics-and-testing-in-go", "testing-in-depth-in-go", "go-web-services", "http-clients-and-resilience-in-go", "go-databases-grpc-and-service-architecture", "observability-in-go", "go-performance-profiling-and-optimization", "building-and-deploying-go-services"]),
  ("Projects & Interview Prep", ["project-concurrent-web-crawler-in-go", "go-interview-questions", "project-rest-api-with-postgres-in-go"]),
])

track("infra-internals", "Data Systems Internals", "How Redis, Kafka, Postgres, MongoDB, Cassandra, Elasticsearch and Spark work inside.",
  "Under the hood of the systems you use every day: Redis data structures and persistence, Kafka logs and consumer groups, RabbitMQ, PostgreSQL MVCC and tuning, MongoDB, Cassandra, Elasticsearch, Spark and the warehouse and lakehouse.",
  "database", "#dc382d", "Systems", 11.5, [
  ("Caching & Messaging", ["redis-internals", "redis-patterns-and-use-cases", "kafka-internals", "kafka-in-practice", "rabbitmq-and-message-brokers", "pulsar-and-nats"]),
  ("Databases", ["postgresql-internals", "postgresql-performance-tuning", "mongodb-internals", "cassandra-and-wide-column-stores", "elasticsearch-internals", "mysql-innodb-internals", "sqlite-internals", "rocksdb-and-lsm-engines", "dynamodb-internals", "vector-database-internals", "distributed-sql-cockroachdb-and-spanner-internals", "time-series-databases-prometheus-and-influxdb", "graph-database-internals-neo4j"]),
  ("Coordination", ["etcd-and-zookeeper-internals"]),
  ("Big Data", ["spark-fundamentals", "data-warehouse-and-lakehouse", "batch-and-stream-pipelines", "clickhouse-and-columnar-olap-engines", "flink-and-stateful-stream-processing", "parquet-and-columnar-file-formats", "iceberg-delta-and-table-formats", "data-governance-lineage-and-catalogs"]),
  ("Storage", ["object-storage-and-s3-internals"]),
  ("Interview Prep", ["data-systems-internals-interview-questions"]),
])

track("messaging", "Messaging & Event Streaming", "Kafka from zero to production, plus RabbitMQ, SQS/SNS, Pub/Sub, Service Bus and IBM MQ, with Node.js, Spring, Go and Python in every lesson.",
  "Everything about messaging and event streaming, top to bottom: queues vs logs vs pub/sub, then Kafka from your first topic to brokers, KRaft and replication, producers, consumers, groups and rebalancing, delivery semantics and exactly-once, topic and partition design, retries and dead-letter topics, Schema Registry with Avro and Protobuf, the outbox and inbox patterns, Kafka Streams, Kafka Connect and Debezium CDC, production sizing, configuration and security, monitoring, Strimzi, MSK and Confluent Cloud, troubleshooting and tuning; then RabbitMQ in depth, cloud messaging (SQS, SNS, EventBridge, Google Pub/Sub, Azure Service Bus), IBM MQ and JMS, a multi-language hands-on project and an interview bank. Every example comes in Node.js, Spring Boot, Go and Python.",
  "route", "#f97316", "Systems", 11.6, [
  ("Start Here", ["messaging-fundamentals", "kafka-from-zero"]),
  ("Kafka Core", ["kafka-architecture-brokers-kraft-and-replication", "kafka-producers-in-depth", "kafka-consumers-groups-and-offsets", "kafka-delivery-semantics-and-exactly-once", "kafka-topic-design-partitions-keys-and-retention"]),
  ("Reliable Pipelines", ["kafka-error-handling-retries-and-dead-letter-topics", "schema-registry-avro-protobuf-and-evolution", "messaging-patterns-outbox-inbox-and-idempotency", "event-design-envelopes-and-cloudevents", "message-ordering-and-concurrent-consumers", "testing-event-driven-systems", "asyncapi-and-event-catalogs"]),
  ("Streams & Integration", ["kafka-streams-and-stream-processing", "kafka-connect-and-cdc-with-debezium", "ksqldb-and-flink-sql-for-streaming"]),
  ("Kafka in Production", ["kafka-in-production-sizing-config-and-security", "kafka-monitoring-and-observability", "kafka-on-kubernetes-and-managed-kafka", "kafka-troubleshooting-and-performance-tuning", "kafka-admin-cli-and-day-2-operations"]),
  ("Other Brokers", ["rabbitmq-in-depth", "cloud-messaging-sqs-sns-pubsub-and-service-bus", "ibm-mq-and-jms", "nats-and-jetstream", "apache-pulsar", "redis-streams-and-background-job-queues"]),
  ("Hands-On & Interview Prep", ["kafka-hands-on-project", "messaging-and-kafka-interview-questions"]),
])

track("architecture", "Software Architecture", "Architecture styles, DDD, microservices, APIs and evolution, explained simply with many real examples.",
  "How to structure larger systems, from first principles to practice: what architects actually do, quality attributes and trade-offs, decision records and C4 diagrams, Conway's law and team topologies, every major architecture style (layered, hexagonal, clean, pipeline, microkernel, space-based, modular monolith, microservices, serverless, micro-frontends), strategic and tactical domain-driven design, finding service boundaries, microservice patterns, data ownership, event-driven systems, CQRS, sagas and workflows, API design with REST, gRPC and GraphQL, integration patterns, security architecture, multi-tenancy, cells, data platforms, LLM applications, evolutionary architecture, legacy modernisation, an end-to-end case study and interview questions.",
  "blocks", "#0ea5e9", "Engineering Practice", 23.5, [
  ("Thinking Like an Architect", ["what-is-software-architecture", "architecture-characteristics-and-tradeoffs", "architecture-decision-records-and-c4", "conways-law-and-team-topologies", "cloud-native-and-twelve-factor"]),
  ("Architecture Styles", ["architecture-styles-overview", "layered-hexagonal-and-clean-architecture", "pipeline-microkernel-and-space-based-architecture", "modular-monolith", "monolith-vs-microservices", "serverless-architecture", "micro-frontends"]),
  ("Domain & Boundaries", ["domain-driven-design", "ddd-tactical-patterns", "service-decomposition-and-boundaries"]),
  ("Services & Data", ["microservices-patterns", "data-management-in-microservices", "event-driven-architecture-and-event-sourcing", "cqrs-and-read-models", "sagas-and-workflow-orchestration"]),
  ("APIs & Integration", ["api-design-best-practices", "grpc-and-protobuf", "graphql-fundamentals", "realtime-apis-websockets-sse-and-webhooks", "api-gateway-bff-and-service-mesh", "enterprise-integration-patterns"]),
  ("Security, Scale & Data", ["security-architecture-and-zero-trust", "multi-tenancy-and-saas-architecture", "cell-based-architecture-and-blast-radius", "data-architecture-warehouses-lakehouses-and-data-mesh", "architecting-llm-applications"]),
  ("Evolution & Practice", ["evolutionary-architecture-and-fitness-functions", "legacy-modernization-and-strangler-fig", "architecture-case-study-evolving-an-ecommerce-platform", "architecture-interview-questions"]),
])

track("career", "Career & Interview Toolkit", "Interview strategy, behavioural answers, CS fundamentals Q&A, offers and growth.",
  "The non-coding half of getting hired and growing: a preparation roadmap, behavioural interviews with STAR, rapid-fire CS fundamentals for OS, DBMS, networking and OOP, resumes, negotiation and career growth.",
  "trophy", "#f97316", "Interview Prep", 4.8, [
  ("Strategy & Job Search", ["interview-roadmap-and-strategy", "job-search-and-referrals", "resume-and-portfolio", "internships-and-new-grad-hiring"]),
  ("CS Fundamentals Q&A", ["os-interview-questions", "dbms-and-sql-interview-questions", "networking-interview-questions", "docker-and-kubernetes-interview-questions", "oop-and-core-cs-rapid-fire"]),
  ("Offers & Starting Out", ["compensation-and-equity-explained", "offers-and-negotiation", "first-90-days-at-a-new-job"]),
  ("Growth", ["engineering-career-growth", "performance-reviews-and-promotion-packets", "senior-staff-and-tech-lead-paths", "interviewing-candidates-as-an-engineer", "remote-work-freelancing-and-contracting", "learning-and-staying-current", "open-source-contributions", "rejection-burnout-and-imposter-syndrome", "amazon-leadership-principles-and-values-interviews", "first-principles-and-structured-problem-solving", "stakeholder-management-and-influence", "product-and-business-thinking-for-engineers", "decision-making-under-ambiguity"]),
  ("Interview Performance", ["how-interviews-are-evaluated", "live-coding-interview-communication", "take-home-assignments-and-pair-programming-rounds", "behavioral-interviews-star", "mock-interviews-and-practice-plan"]),
])

track("projects", "Build Real Systems", "Hands-on projects: URL shortener, mini Redis, HTTP server, load balancer, LSM store, shell, interpreter, Git clone and more.",
  "Learn by building. End-to-end projects that combine design, implementation, testing and operations: a URL shortener, a job queue, an API gateway with rate limiting, a search engine, a Redis-compatible server, real-time chat, an HTTP server and load balancer from scratch, an LSM-tree storage engine, a Unix shell, an interpreter and a Git clone.",
  "blocks", "#14b8a6", "Interview Prep", 4.9, [
  ("Backend Projects", ["project-url-shortener-end-to-end", "project-job-queue-and-scheduler", "project-api-gateway-and-rate-limiter", "project-search-engine", "project-build-a-notification-service", "project-build-a-payment-ledger", "project-build-a-collaborative-editor", "project-build-a-rag-assistant", "project-build-a-web-crawler", "project-build-a-feature-flag-service"]),
  ("Systems Projects", ["project-build-a-mini-redis", "project-realtime-chat-system", "project-http-server-from-scratch", "project-build-a-load-balancer", "project-lsm-tree-key-value-store", "project-build-a-dns-resolver", "project-build-a-message-queue", "project-build-a-distributed-cache", "project-build-a-time-series-database", "project-build-an-object-storage-service"]),
  ("Distributed & Infrastructure Projects", ["project-build-raft-consensus", "project-build-a-mini-ci-system", "project-build-a-log-aggregation-pipeline"]),
  ("Under the Hood", ["project-build-a-unix-shell", "project-build-an-interpreter", "project-build-a-git-clone", "project-build-a-sql-database", "project-build-a-memory-allocator", "project-build-a-container-runtime", "project-build-a-regex-engine"]),
])

track("ai", "AI & Machine Learning", "From linear regression to transformers, LLMs, embeddings and RAG.",
  "Machine learning from first principles: the maths you actually need, core supervised and unsupervised algorithms, neural networks and backpropagation, CNNs and RNNs, attention and transformers, large language models, embeddings and retrieval-augmented generation, and running ML in production.",
  "brain", "#d946ef", "AI & Security", 21, [
  ("Foundations", ["what-is-machine-learning", "math-for-ml", "linear-and-logistic-regression", "gradient-descent"]),
  ("Classical ML", ["classical-ml-algorithms", "model-evaluation", "feature-engineering-and-data-preprocessing", "gradient-boosting-in-depth", "clustering-and-dimensionality-reduction", "recommender-systems"]),
  ("Deep Learning", ["neural-networks", "backpropagation", "cnns", "rnns-and-sequence-models", "training-deep-networks", "pytorch-in-depth"]),
  ("Modern AI", ["attention-and-transformers", "large-language-models", "tokenization-and-llm-pretraining", "fine-tuning-and-alignment", "llm-inference-optimization", "embeddings-and-rag", "building-llm-agents", "diffusion-models-and-generative-ai", "reinforcement-learning-fundamentals", "mlops", "llm-hallucinations-and-grounding", "llm-evals-and-testing", "llm-observability-and-production-monitoring"]),
  ("Interview Prep", ["ai-ml-interview-questions"]),
])

track("cryptography", "Cryptography & Security", "Hashing, AES, RSA, ECC, signatures, TLS and common attacks.",
  "The cryptography behind every secure system, without hand-waving: hashes, symmetric ciphers and modes, MACs, public-key crypto with RSA, Diffie-Hellman and elliptic curves, signatures, certificates and PKI, password storage, and the attacks that break real systems.",
  "lock", "#10b981", "AI & Security", 22, [
  ("Foundations", ["intro-to-cryptography", "math-foundations-modular-arithmetic-and-groups", "randomness-and-key-generation", "hash-functions", "symmetric-encryption", "block-cipher-modes", "stream-ciphers-and-chacha20", "macs-and-authenticated-encryption"]),
  ("Public Key", ["public-key-cryptography", "rsa", "diffie-hellman-and-ecc", "digital-signatures", "pki-and-certificates"]),
  ("Protocols & Key Management", ["key-derivation-and-key-management", "tls-1-3-handshake-in-depth", "end-to-end-encryption-and-the-signal-protocol", "merkle-trees-and-commitments", "disk-and-file-encryption"]),
  ("Attacks & Advanced Topics", ["common-attacks", "side-channel-attacks-and-constant-time-code", "post-quantum-cryptography", "zero-knowledge-proofs"]),
  ("Applied", ["password-storage", "applied-cryptography-in-practice", "cryptography-interview-questions", "jwt-jose-and-token-cryptography", "ssh-protocol-cryptography", "kms-hsms-and-envelope-encryption", "code-signing-and-sigstore", "homomorphic-encryption-and-secure-multiparty-computation"]),
])

track("security", "Application & Systems Security", "Threat modeling, OWASP, web attacks, authentication, secure coding, testing and incident response.",
  "A practical security curriculum for developers: threat modeling, the OWASP Top 10 in depth, injection, XSS, CSRF and SSRF, authentication and sessions, secure coding and secrets, the software supply chain, security testing, cloud security and incident response.",
  "shield", "#ef4444", "AI & Security", 22.5, [
  ("Foundations", ["security-fundamentals-and-threat-modeling", "owasp-top-10-in-depth", "web-security-headers-cors-and-csp"]),
  ("Attacks and Defences", ["injection-xss-csrf-and-ssrf-deep-dive", "authentication-and-session-security", "oauth2-oidc-and-jwt-deep-dive", "authorization-models-rbac-abac-rebac", "access-control-bugs-idor-and-business-logic-flaws", "account-takeover-passwords-mfa-and-credential-attacks", "api-security", "secure-coding-secrets-and-supply-chain", "saml-and-enterprise-sso", "deserialization-xxe-and-file-upload-attacks", "browser-security-model-same-origin-and-sandboxing", "mobile-application-security"]),
  ("Systems and Emerging Threats", ["memory-safety-and-binary-exploitation", "network-security-firewalls-ids-and-zero-trust", "malware-ransomware-and-endpoint-security", "ddos-bot-and-abuse-protection", "llm-and-ai-application-security", "container-and-kubernetes-security"]),
  ("Testing and Operations", ["application-security-testing", "penetration-testing-methodology", "devsecops-and-secure-sdlc", "vulnerability-management-cves-and-patching", "cloud-and-infrastructure-security", "detection-engineering-logging-and-siem", "incident-response-and-security-operations", "privacy-engineering-and-compliance"]),
  ("Interview Prep", ["security-interview-questions"]),
])

track("theory", "Math & Theory", "Discrete math, probability, automata, computability and P vs NP.",
  "The mathematical foundations of computer science: logic and proofs, sets and functions, combinatorics, probability, graph theory, automata and formal languages, computability and complexity theory.",
  "sigma", "#7c3aed", "Theory", 23, [
  ("Discrete Math", ["logic-and-proofs", "induction-and-recursive-definitions", "sets-relations-functions", "combinatorics", "advanced-counting-and-generating-functions", "number-theory-for-cs", "probability", "graph-theory", "matchings-flows-and-graph-coloring", "asymptotic-notation-and-algorithm-analysis", "game-theory-for-computer-scientists"]),
  ("Math for Engineers", ["recurrence-relations-and-master-theorem", "linear-algebra-for-cs", "statistics-for-engineers", "calculus-and-optimization-for-cs", "markov-chains-and-random-processes", "information-theory-and-coding", "numerical-methods-for-programmers", "linear-programming-and-duality"]),
  ("Theory of Computation", ["automata-and-regular-languages", "context-free-grammars", "pumping-lemmas-and-closure-properties", "turing-machines-and-computability", "complexity-classes", "np-completeness-and-reductions", "space-complexity-and-beyond-np", "approximation-and-randomized-algorithms", "lambda-calculus-and-type-theory"]),
  ("Interview Prep", ["theory-of-computation-practice-problems", "math-and-probability-interview-puzzles"]),
])

track("git", "Git & GitHub", "From your first commit to internals, branching, recovery, team workflows, hooks and large repositories.",
  "Master Git end to end: fundamentals, how Git stores data (objects, refs, the index), branching, merging and rebasing, undoing mistakes and recovering lost work, pull requests and GitHub workflows, hooks and automation, bisect, worktrees, submodules, LFS and monorepos, plus interview scenarios.",
  "git", "#f05133", "Engineering Practice", 24.5, [
  ("Getting Started", ["git-fundamentals-hands-on", "git-configuration-aliases-and-productivity", "git-internals-objects-and-refs", "gitignore-gitattributes-and-line-endings", "git-tooling-gh-cli-ides-and-tuis"]),
  ("Everyday Git", ["branching-merging-and-rebasing", "git-log-diff-and-history-search", "undoing-changes-and-recovering-work", "stash-cherry-pick-and-patches"]),
  ("History & Merging in Depth", ["commit-messages-and-conventional-commits", "interactive-rebase-and-clean-history", "resolving-merge-conflicts-in-depth", "how-git-merge-and-diff-work", "rewriting-history-and-splitting-repositories"]),
  ("Teams and Automation", ["git-collaboration-and-github-workflows", "git-remotes-fetch-push-and-refspecs", "branching-strategies-in-depth", "git-hooks-and-automation", "git-security-signing-and-secrets", "tags-releases-and-semantic-versioning", "code-review-and-pull-requests", "git-in-ci-cd-pipelines", "forks-upstreams-and-open-source-contribution", "github-repository-settings-codeowners-and-rulesets"]),
  ("Advanced", ["advanced-git-bisect-worktrees-submodules-and-lfs", "monorepos-and-scaling-git", "packfiles-gc-and-repository-maintenance", "git-troubleshooting-scenarios-lab", "git-interview-questions", "lesser-known-git-commands-rerere-notes-and-range-diff"]),
])

track("software-engineering", "Engineering Practice", "SDLC, agile, testing, code review, versioning and debugging.",
  "How professional software gets built: development lifecycles and agile, requirements, version control workflows, testing strategy, code review, clean code, debugging, documentation, and working effectively on a team.",
  "git", "#f43f5e", "Engineering Practice", 24, [
  ("Process & Teamwork", ["sdlc-and-agile", "requirements-and-estimation", "collaboration-and-communication-for-engineers", "reading-and-navigating-large-codebases", "design-docs-and-rfcs"]),
  ("Code Quality", ["clean-code", "code-review", "refactoring-and-legacy-code", "technical-debt-management", "static-analysis-and-code-quality-gates", "modularity-coupling-and-cohesion", "functional-programming-for-everyday-code"]),
  ("Robust Code", ["error-handling-and-defensive-programming", "debugging", "logging-and-instrumenting-code", "performance-engineering-fundamentals", "concurrency-bugs-in-application-code", "configuration-and-twelve-factor-apps", "tuning-thread-pools-connection-pools-and-gc"]),
  ("Testing", ["testing", "unit-testing-and-tdd-in-practice", "integration-contract-and-e2e-testing", "property-based-fuzz-and-mutation-testing", "testing-types-and-bdd", "performance-and-load-testing-jmeter-gatling-k6"]),
  ("Shipping", ["version-control-workflows", "semantic-versioning-and-releases", "dependency-management", "documentation", "feature-flags-and-trunk-based-development", "backward-compatibility-and-evolving-interfaces", "build-systems-and-developer-tooling"]),
  ("Modern Practice & Interviews", ["ai-assisted-software-development", "software-engineering-interview-questions"]),
])

root = os.path.join(os.path.dirname(__file__), "..", "content")
for t in T:
    d = os.path.join(root, t["slug"]); os.makedirs(d, exist_ok=True)
    meta = {k: v for k, v in t.items() if k != "slug"}
    with open(os.path.join(d, "_track.json"), "w", encoding="utf8") as f:
        json.dump(meta, f, indent=2, ensure_ascii=False); f.write("\n")
print(len(T), "tracks,", sum(len(l) for t in T for _, l in [(m["title"], m["lessons"]) for m in t["modules"]]), "lessons")
