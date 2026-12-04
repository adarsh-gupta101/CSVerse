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
  ("The Machine", ["how-computers-work", "binary-and-number-systems", "data-representation", "boolean-logic"]),
  ("From Code to Execution", ["how-programs-run", "memory-stack-and-heap", "programming-fundamentals", "the-command-line"]),
])

track("dsa", "Data Structures", "Arrays to tries — how data is laid out, and what each structure is fast at.",
  "Every data structure you need, from arrays to segment trees: how it is laid out in memory, what each operation costs, when to use it, and implementations in Java, Python and TypeScript.",
  "boxes", "#6366f1", "Core CS", 2, [
  ("Linear Structures", ["arrays", "strings", "linked-lists", "stacks", "queues-and-deques"]),
  ("Hashing", ["hash-tables"]),
  ("Trees", ["trees", "binary-search-trees", "balanced-trees", "heaps", "tries"]),
  ("Graphs & Sets", ["graphs", "union-find"]),
  ("Advanced", ["segment-and-fenwick-trees", "probabilistic-structures", "lru-cache"]),
])

track("algorithms", "Algorithms", "Complexity, sorting, searching, greedy, DP, graphs, strings and math.",
  "How to reason about efficiency and the core algorithmic techniques — divide & conquer, greedy, dynamic programming, backtracking — plus the classic graph, string and number-theory algorithms.",
  "workflow", "#8b5cf6", "Core CS", 3, [
  ("Analysis", ["complexity-analysis", "recursion"]),
  ("Sorting & Searching", ["sorting", "linear-time-sorting", "searching"]),
  ("Techniques", ["divide-and-conquer", "greedy", "dynamic-programming", "dp-classics", "backtracking"]),
  ("Graph Algorithms", ["graph-traversal", "shortest-paths", "minimum-spanning-trees", "topological-sort-and-scc", "network-flow"]),
  ("Strings, Bits & Math", ["string-algorithms", "bit-manipulation", "number-theory"]),
])

track("patterns", "Coding Patterns", "The 20+ patterns behind nearly every coding-interview question.",
  "Most coding-interview questions are variations of a small set of patterns. Learn to recognise each one, a reusable template in Java, Python and TypeScript, worked examples, and a curated practice list.",
  "puzzle", "#f97316", "Interview Prep", 4, [
  ("Start Here", ["how-to-recognize-patterns"]),
  ("Array & String Patterns", ["two-pointers", "fast-and-slow-pointers", "sliding-window", "prefix-sum", "merge-intervals", "cyclic-sort", "monotonic-stack", "modified-binary-search"]),
  ("Linked List Patterns", ["in-place-linked-list-reversal"]),
  ("Tree & Graph Patterns", ["tree-bfs", "tree-dfs", "graph-patterns", "topological-sort", "union-find-pattern", "trie-pattern"]),
  ("Heap Patterns", ["two-heaps", "top-k-elements", "k-way-merge"]),
  ("Search Space Patterns", ["subsets-and-backtracking", "bitwise-xor", "greedy-pattern"]),
  ("Dynamic Programming Patterns", ["knapsack-dp", "dp-on-sequences", "dp-on-grids-and-intervals"]),
])

track("design-patterns", "Design Patterns & OOP", "OOP, SOLID and all the GoF patterns with real-world code.",
  "Object-oriented design from first principles: the four pillars, SOLID, composition vs inheritance, and every Gang-of-Four pattern with the problem it solves, a diagram, and code.",
  "shapes", "#14b8a6", "Core CS", 5, [
  ("Foundations", ["oop-fundamentals", "solid-principles", "uml-and-relationships"]),
  ("Creational", ["singleton", "factory-method-and-abstract-factory", "builder", "prototype"]),
  ("Structural", ["adapter", "decorator", "facade", "proxy", "composite", "bridge-and-flyweight"]),
  ("Behavioral", ["strategy", "observer", "command", "state", "template-method", "iterator", "chain-of-responsibility", "mediator-memento-visitor"]),
  ("Beyond GoF", ["dependency-injection", "anti-patterns-and-clean-code", "low-level-design-interviews"]),
])

track("system-design", "System Design", "Scale from one server to millions of users. Building blocks and case studies.",
  "How large systems are built: the building blocks (load balancers, caches, queues, databases, CDNs), the trade-offs between them, a framework for interviews, and end-to-end case studies.",
  "layers", "#ec4899", "Interview Prep", 6, [
  ("Fundamentals", ["intro-to-system-design", "scalability-basics", "latency-and-throughput", "back-of-the-envelope"]),
  ("Building Blocks", ["load-balancing", "caching", "cdn", "database-scaling", "consistent-hashing", "message-queues", "api-design", "rate-limiting"]),
  ("Architecture", ["microservices", "observability", "reliability-patterns"]),
  ("Case Studies", ["design-url-shortener", "design-chat-system", "design-news-feed", "design-video-streaming", "design-distributed-cache"]),
])

track("coa", "Computer Architecture", "Logic gates to multicore CPUs — how hardware executes your code.",
  "Computer Organization & Architecture from the transistor up: logic and arithmetic circuits, number formats, instruction sets and assembly, the datapath, pipelining, caches, virtual memory, I/O and parallel hardware.",
  "chip", "#ef4444", "Systems", 7, [
  ("Digital Logic", ["logic-gates-and-circuits", "sequential-circuits", "computer-arithmetic", "floating-point"]),
  ("The Processor", ["cpu-architecture", "instruction-set-architecture", "assembly-language", "datapath-and-control", "pipelining"]),
  ("Memory", ["memory-hierarchy", "cache-memory", "virtual-memory-hardware"]),
  ("Beyond the Core", ["io-and-interrupts", "parallelism-and-multicore", "gpus-and-accelerators"]),
])

track("os", "Operating Systems", "Processes, threads, scheduling, memory, file systems and concurrency.",
  "What the operating system does for every program you run: processes and threads, CPU scheduling, synchronisation and deadlocks, virtual memory and paging, file systems, I/O, and virtualisation.",
  "terminal", "#22c55e", "Systems", 8, [
  ("Basics", ["what-is-an-os", "system-calls-and-kernel"]),
  ("Processes & Threads", ["processes", "threads", "cpu-scheduling", "inter-process-communication"]),
  ("Concurrency", ["synchronization", "classic-sync-problems", "deadlocks"]),
  ("Memory", ["memory-management", "paging-and-virtual-memory", "page-replacement"]),
  ("Storage & I/O", ["file-systems", "io-systems-and-disks"]),
  ("Modern OS", ["virtualization-and-containers", "linux-internals"]),
])

track("networks", "Computer Networks", "From cables to HTTP/3: how data crosses the internet.",
  "How the internet works, layer by layer: the OSI and TCP/IP models, Ethernet and ARP, IP addressing and routing, TCP and UDP in depth, DNS, HTTP/1.1–3, TLS, WebSockets, and what happens when you type a URL.",
  "network", "#0891b2", "Systems", 9, [
  ("Foundations", ["how-the-internet-works", "osi-and-tcp-ip-models"]),
  ("Lower Layers", ["physical-and-data-link", "ip-addressing-and-subnetting", "routing"]),
  ("Transport", ["tcp", "udp-and-quic", "congestion-control"]),
  ("Application Layer", ["dns", "http", "https-and-tls", "websockets-and-realtime", "what-happens-when-you-type-a-url"]),
  ("Operations", ["network-security-basics", "network-tools"]),
])

track("databases", "Databases", "SQL, indexing, transactions, isolation, NoSQL, replication and sharding.",
  "Relational databases from the ground up — the relational model, SQL from basics to window functions, normalisation, B+tree indexes, transactions and isolation levels, MVCC, query planning — and then NoSQL, replication and sharding.",
  "database", "#eab308", "Systems", 10, [
  ("Relational Model & SQL", ["relational-model", "sql-basics", "sql-joins", "sql-advanced", "normalization"]),
  ("Internals", ["storage-engines", "indexing", "query-processing"]),
  ("Transactions", ["transactions-and-acid", "isolation-levels", "concurrency-control"]),
  ("Beyond a Single Node", ["nosql-databases", "replication", "sharding-and-partitioning"]),
])

track("distributed-systems", "Distributed Systems", "Consistency, consensus, clocks and failure in systems of many machines.",
  "What changes when a system runs on many machines: partial failure, the CAP and PACELC trade-offs, consistency models, logical clocks, consensus with Raft and Paxos, and distributed transactions.",
  "waypoints", "#a855f7", "Systems", 11, [
  ("Foundations", ["why-distributed-is-hard", "cap-and-pacelc", "consistency-models"]),
  ("Time & Agreement", ["clocks-and-ordering", "consensus-and-raft", "leader-election-and-coordination"]),
  ("Data", ["distributed-transactions", "crdts-and-eventual-consistency", "stream-processing"]),
])

track("java", "Java & the JVM", "Java from syntax to the JVM internals — GC, JIT, memory model, concurrency.",
  "Modern Java end to end: the language and OOP model, collections and generics, exceptions, streams and lambdas — and deep dives into how the JVM loads, verifies, JIT-compiles and garbage-collects your code, plus the Java Memory Model and concurrency, including virtual threads.",
  "coffee", "#e76f00", "Languages & Runtimes", 12, [
  ("The Language", ["java-basics", "java-oop", "java-collections", "java-generics", "java-exceptions", "java-streams-and-lambdas", "modern-java"]),
  ("The JVM", ["jvm-architecture", "class-loading", "jvm-memory-and-gc", "jit-compilation"]),
  ("Concurrency", ["java-concurrency", "java-memory-model", "virtual-threads"]),
])

track("javascript", "JavaScript & TypeScript", "Closures, prototypes, the event loop, V8 internals and TypeScript.",
  "JavaScript as it really works: types and coercion, scope and closures, this, prototypes, the event loop, promises and async/await, modules, how V8 parses and optimises your code — and TypeScript's type system.",
  "braces", "#f0b400", "Languages & Runtimes", 13, [
  ("Core Language", ["js-basics", "types-and-coercion", "scope-closures-hoisting", "this-keyword", "prototypes-and-classes"]),
  ("Async", ["event-loop", "promises-and-async-await"]),
  ("Runtime & Ecosystem", ["v8-engine-internals", "modules", "nodejs-internals"]),
  ("TypeScript", ["typescript-basics", "typescript-advanced-types"]),
])

track("python", "Python", "Pythonic code and CPython internals — data model, GIL, generators, async.",
  "Python from idioms to internals: the data model and dunder methods, how CPython compiles to bytecode, reference counting and the GIL, iterators and generators, decorators, context managers, asyncio and typing.",
  "feather", "#3776ab", "Languages & Runtimes", 14, [
  ("The Language", ["python-basics", "python-data-structures", "python-functions-and-decorators", "python-oop-and-data-model", "iterators-and-generators"]),
  ("Internals", ["cpython-internals", "python-memory-and-gil"]),
  ("Advanced", ["python-concurrency-and-asyncio", "python-typing", "python-packaging"]),
])

track("rust", "Rust", "Ownership, borrowing, lifetimes, traits — memory safety without GC.",
  "Rust's big idea — memory safety without a garbage collector — explained from scratch: ownership, borrowing and lifetimes, structs, enums and pattern matching, traits and generics, error handling, smart pointers, fearless concurrency and async.",
  "cog", "#ce422b", "Languages & Runtimes", 15, [
  ("Foundations", ["rust-basics", "ownership", "borrowing-and-lifetimes", "structs-enums-and-matching"]),
  ("Abstractions", ["traits-and-generics", "error-handling-in-rust", "smart-pointers"]),
  ("Concurrency", ["fearless-concurrency", "async-rust"]),
])

track("compilers", "Compilers & Interpreters", "Lexing, parsing, ASTs, IR, optimisation, codegen and GC.",
  "How programming languages are implemented: lexers, parsers and grammars, abstract syntax trees, type checking, intermediate representations, optimisation passes, code generation, interpreters and virtual machines, and garbage collection algorithms.",
  "function", "#64748b", "Languages & Runtimes", 16, [
  ("Front End", ["compiler-overview", "lexical-analysis", "parsing", "semantic-analysis"]),
  ("Middle & Back End", ["intermediate-representation-and-optimization", "code-generation"]),
  ("Runtimes", ["interpreters-and-vms", "garbage-collection-algorithms"]),
])

track("web", "Web Development", "HTML, CSS, browsers, React, Node, APIs, auth, security and performance.",
  "Building for the web from scratch: semantic HTML, modern CSS layout, how browsers render pages, JavaScript in the browser, React and state, servers with Node, REST and GraphQL APIs, authentication, web security, performance and rendering strategies.",
  "globe", "#3b82f6", "Web & Cloud", 17, [
  ("Frontend Foundations", ["html", "css-fundamentals", "css-layout", "browser-rendering", "dom-and-events"]),
  ("Frameworks", ["react-fundamentals", "react-state-and-hooks", "rendering-strategies"]),
  ("Backend", ["backend-fundamentals", "rest-and-graphql", "authentication"]),
  ("Quality", ["web-security", "web-performance", "accessibility"]),
])

track("devops", "DevOps & Cloud", "Linux, Git, Docker, Kubernetes, CI/CD, cloud and infrastructure as code.",
  "Shipping and running software: Linux and the shell, Git internals, Docker and containers, Kubernetes, CI/CD pipelines, cloud fundamentals, infrastructure as code, and monitoring.",
  "cloud", "#0ea5e9", "Web & Cloud", 18, [
  ("Tools", ["linux-essentials", "git", "docker"]),
  ("Platforms", ["kubernetes", "cloud-fundamentals", "serverless-and-edge"]),
  ("Delivery", ["ci-cd", "infrastructure-as-code", "monitoring-and-sre"]),
])

track("aws", "AWS", "EC2, S3, Lambda, VPC, IAM, DynamoDB, RDS and how to architect on Amazon Web Services.",
  "Amazon Web Services in practice: the global infrastructure and IAM, compute with EC2, containers and Lambda, storage with S3 and EBS, databases with RDS, Aurora and DynamoDB, networking with VPC, Route 53 and CloudFront, messaging and event-driven architecture, infrastructure as code, observability, security, cost and the Well-Architected Framework.",
  "cloudcog", "#f59e0b", "Web & Cloud", 19, [
  ("Getting Started", ["aws-fundamentals", "iam"]),
  ("Compute", ["ec2", "load-balancing-and-auto-scaling", "lambda", "containers-on-aws"]),
  ("Storage & Databases", ["s3", "ebs-and-efs", "rds-and-aurora", "dynamodb"]),
  ("Networking", ["vpc", "route-53-and-cloudfront"]),
  ("Integration", ["sqs-sns-and-eventbridge", "api-gateway-and-step-functions"]),
  ("Operations", ["cloudformation-and-cdk", "cloudwatch-and-observability", "aws-security", "cost-optimization", "well-architected-and-architectures"]),
])

track("ai", "AI & Machine Learning", "From linear regression to transformers, LLMs, embeddings and RAG.",
  "Machine learning from first principles: the maths you actually need, core supervised and unsupervised algorithms, neural networks and backpropagation, CNNs and RNNs, attention and transformers, large language models, embeddings and retrieval-augmented generation, and running ML in production.",
  "brain", "#d946ef", "AI & Security", 20, [
  ("Foundations", ["what-is-machine-learning", "math-for-ml", "linear-and-logistic-regression", "gradient-descent"]),
  ("Classical ML", ["classical-ml-algorithms", "model-evaluation"]),
  ("Deep Learning", ["neural-networks", "backpropagation", "cnns", "rnns-and-sequence-models"]),
  ("Modern AI", ["attention-and-transformers", "large-language-models", "embeddings-and-rag", "mlops"]),
])

track("cryptography", "Cryptography & Security", "Hashing, AES, RSA, ECC, signatures, TLS and common attacks.",
  "The cryptography behind every secure system, without hand-waving: hashes, symmetric ciphers and modes, MACs, public-key crypto with RSA, Diffie-Hellman and elliptic curves, signatures, certificates and PKI, password storage, and the attacks that break real systems.",
  "lock", "#10b981", "AI & Security", 21, [
  ("Foundations", ["intro-to-cryptography", "hash-functions", "symmetric-encryption", "block-cipher-modes", "macs-and-authenticated-encryption"]),
  ("Public Key", ["public-key-cryptography", "rsa", "diffie-hellman-and-ecc", "digital-signatures", "pki-and-certificates"]),
  ("Applied", ["password-storage", "common-attacks"]),
])

track("theory", "Math & Theory", "Discrete math, probability, automata, computability and P vs NP.",
  "The mathematical foundations of computer science: logic and proofs, sets and functions, combinatorics, probability, graph theory, automata and formal languages, computability and complexity theory.",
  "sigma", "#7c3aed", "Theory", 22, [
  ("Discrete Math", ["logic-and-proofs", "sets-relations-functions", "combinatorics", "probability", "graph-theory"]),
  ("Theory of Computation", ["automata-and-regular-languages", "context-free-grammars", "turing-machines-and-computability", "complexity-classes"]),
])

track("software-engineering", "Engineering Practice", "SDLC, agile, testing, code review, versioning and debugging.",
  "How professional software gets built: development lifecycles and agile, requirements, version control workflows, testing strategy, code review, clean code, debugging, documentation, and working effectively on a team.",
  "git", "#f43f5e", "Engineering Practice", 23, [
  ("Process", ["sdlc-and-agile", "requirements-and-estimation"]),
  ("Code Quality", ["clean-code", "testing", "code-review", "debugging"]),
  ("Shipping", ["version-control-workflows", "semantic-versioning-and-releases", "documentation"]),
])

root = os.path.join(os.path.dirname(__file__), "..", "content")
for t in T:
    d = os.path.join(root, t["slug"]); os.makedirs(d, exist_ok=True)
    meta = {k: v for k, v in t.items() if k != "slug"}
    with open(os.path.join(d, "_track.json"), "w", encoding="utf8") as f:
        json.dump(meta, f, indent=2, ensure_ascii=False); f.write("\n")
print(len(T), "tracks,", sum(len(l) for t in T for _, l in [(m["title"], m["lessons"]) for m in t["modules"]]), "lessons")
