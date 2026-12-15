export const initialReports = [
  {
    id: "rep-1",
    candidateId: "cand-1",
    candidateName: "Alex Morgan",
    candidateAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    candidateHeadline: "Distributed Systems & Full-Stack Engineer",
    projectId: "proj-1",
    projectTitle: "VortexKV: High-Throughput Distributed Raft Key-Value Engine",
    projectDescription: "A production-grade distributed key-value store built in Go featuring the Raft consensus algorithm, log compaction with snapshotting, and HTTP/gRPC multiplexing capable of 45,000 writes/sec.",
    technologies: ["Go", "Raft", "gRPC", "Docker", "Prometheus", "Protobuf"],
    githubUrl: "https://github.com/alexmorgan-dev/vortex-kv",
    liveDemoUrl: "https://vortex-demo.skillproof.dev",
    evidenceLinks: [
      { label: "Jepsen Test Verification Logs", url: "https://gist.github.com/alexmorgan/jepsen-vortex", desc: "Linearizable consistency verified under network partition chaos" },
      { label: "Flamegraphs & Benchmark Suite", url: "https://vortex-demo.skillproof.dev/benchmarks", desc: "45k writes/sec at p99 < 8ms on 5-node cluster" }
    ],
    reviewerId: "rev-1",
    reviewerName: "Jordan Lee",
    reviewerTitle: "Principal Distributed Systems Architect",
    publishedAt: "2025-02-16",
    totalScore: 28,
    percentage: 93,
    rubric: {
      codeQuality: 5,
      technicalUnderstanding: 5,
      problemSolving: 5,
      projectFunctionality: 5,
      evidenceQuality: 4,
      communication: 4
    },
    strengths: [
      "Faithful, rigorous Raft protocol implementation with pre-vote extension handling disruptive node joins.",
      "Empirical chaos verification via automated Jepsen tests demonstrating linearizability under split partitions.",
      "Idiomatic, race-free Go codebase with comprehensive benchmark suite and profiling."
    ],
    areasForImprovement: [
      "Could implement Multi-Raft group partitioning for horizontal database scale.",
      "Telemetry documentation could expand on metric scrape interval recommendations."
    ],
    overallFeedback: "Alex demonstrated elite competency in distributed systems engineering. Rather than simply claiming consensus knowledge, the project provided verifiable evidence through deterministic chaos test runs and zero-regression benchmarks.",
    questionsAndAnswers: [
      {
        question: "How does VortexKV prevent stale reads during network partitions when a partitioned leader might not know a new leader has been elected?",
        answer: "VortexKV implements Raft ReadIndex verification. Before serving a read request, the leader confirms its leadership status with a quorum of heartbeat responses. Alternatively, for strict linearizability without heartbeats, it can run the read through the full log replication machine. In our benchmark, ReadIndex provides a 4x throughput boost over replicated log reads."
      },
      {
        question: "Describe your log compaction algorithm and how memory usage is bounded while streaming a snapshot to a lagging follower node.",
        answer: "We use chunked snapshot streaming via gRPC with flow control. The state machine generates an immutable snapshot file via mmap copy-on-write. Snapshots are sliced into 4MB chunks with CRC32 verification. The follower applies them to a staging directory and swaps atomically only after full verification, ensuring bounded RAM under 64MB regardless of database size."
      }
    ],
    isPublic: true
  },
  {
    id: "rep-2",
    candidateId: "cand-1",
    candidateName: "Alex Morgan",
    candidateAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    candidateHeadline: "Distributed Systems & Full-Stack Engineer",
    projectId: "proj-2",
    projectTitle: "HyperFlow: Real-Time Web Telemetry Visualizer",
    projectDescription: "An event-driven analytics dashboard processing real-time telemetry from Kafka streams using WebSockets, Web Workers, and Canvas charts with sub-16ms render frames.",
    technologies: ["React", "TypeScript", "Kafka", "WebSockets", "Go", "Tailwind CSS"],
    githubUrl: "https://github.com/alexmorgan-dev/hyperflow-telemetry",
    liveDemoUrl: "https://hyperflow.skillproof.dev",
    evidenceLinks: [
      { label: "Live 60 FPS Canvas Benchmark", url: "https://hyperflow.skillproof.dev/fps-test", desc: "100k data points rendering without garbage collection stutters" }
    ],
    reviewerId: "rev-2",
    reviewerName: "Taylor Brooks",
    reviewerTitle: "Staff Frontend & Performance Lead",
    publishedAt: "2025-02-28",
    totalScore: 27,
    percentage: 90,
    rubric: {
      codeQuality: 5,
      technicalUnderstanding: 5,
      problemSolving: 4,
      projectFunctionality: 4,
      evidenceQuality: 5,
      communication: 4
    },
    strengths: [
      "Zero-copy typed array data transfer via SharedArrayBuffer.",
      "Flawless 60 FPS rendering under high-volume streaming.",
      "Clear browser lifecycle handling with visibility downsampling."
    ],
    areasForImprovement: [
      "Provide fallback rendering mode for browsers with cross-origin isolation restrictions.",
      "Add exportable CSV data snapshots."
    ],
    overallFeedback: "Exceptional architecture solving the difficult problem of high-frequency data rendering in single-threaded web browsers.",
    questionsAndAnswers: [
      {
        question: "Explain the memory communication strategy between the WebSocket ingestion worker and the OffscreenCanvas renderer.",
        answer: "We allocate a fixed-size ring buffer inside a SharedArrayBuffer with Atomics for thread synchronization. Telemetry binary structs are packed into Int32Array and Float32Array views, completely avoiding JSON serialization and V8 garbage collection pauses."
      }
    ],
    isPublic: true
  },
  {
    id: "rep-3",
    candidateId: "cand-2",
    candidateName: "Elena Rostova",
    candidateAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250",
    candidateHeadline: "Frontend Architect & Performance Specialist",
    projectId: "proj-4",
    projectTitle: "Nexus UI: Enterprise Accessible Design System & Headless Core",
    projectDescription: "A comprehensive design system comprising 48 accessible React primitives, headless state hooks, automated contrast auditing, and 100% WCAG AAA conformance.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Aria", "Storybook", "Jest"],
    githubUrl: "https://github.com/erostova-dev/nexus-ui",
    liveDemoUrl: "https://nexus-ui.skillproof.dev",
    evidenceLinks: [
      { label: "Storybook Showcase & Tests", url: "https://nexus-storybook.skillproof.dev", desc: "Interactive documentation with automated axe-core accessibility scorecards" }
    ],
    reviewerId: "rev-1",
    reviewerName: "Jordan Lee",
    reviewerTitle: "Principal Systems Architect",
    publishedAt: "2025-02-18",
    totalScore: 29,
    percentage: 97,
    rubric: {
      codeQuality: 5,
      technicalUnderstanding: 5,
      problemSolving: 5,
      projectFunctionality: 5,
      evidenceQuality: 5,
      communication: 4
    },
    strengths: [
      "Exemplary keyboard focus trap and screen-reader accessibility across all 48 primitives.",
      "Headless hook architecture allowing complete styling freedom without sacrificing accessibility.",
      "Automated CI testing with axe-core achieving 100% WCAG AAA standards compliance."
    ],
    areasForImprovement: [
      "Include a direct token sync utility with design tools like Figma."
    ],
    overallFeedback: "Sets the gold standard for enterprise design systems. Elena demonstrates mastery over web accessibility, typing, and component modularity.",
    questionsAndAnswers: [
      {
        question: "How does your focus trap hook ensure screen readers do not escape modal dialogs while maintaining smooth browser history navigation?",
        answer: "We maintain a stack of active modal scopes. The trap intercepts Tab/Shift+Tab keystrokes at the capture phase, cycling between the first and last tabbable elements (verified via querySelector with tabindex != -1). Background content receives inert and aria-hidden. On escape or unmount, focus cleanly returns to the previous activeElement recorded in the ref stack."
      }
    ],
    isPublic: true
  },
  {
    id: "rep-4",
    candidateId: "cand-2",
    candidateName: "Elena Rostova",
    candidateAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250",
    candidateHeadline: "Frontend Architect & Performance Specialist",
    projectId: "proj-5",
    projectTitle: "ChromaGL: Interactive Browser Shader Playground",
    projectDescription: "In-browser WebGL fragment and vertex shader editor with live compilation, AST parsing for syntax diagnostics, and exportable WebAssembly rendering pipelines.",
    technologies: ["WebGL", "GLSL", "React", "TypeScript", "WebAssembly"],
    githubUrl: "https://github.com/erostova-dev/chroma-gl",
    liveDemoUrl: "https://chromagl.skillproof.dev",
    evidenceLinks: [
      { label: "Live Interactive Playground", url: "https://chromagl.skillproof.dev", desc: "Run and inspect raymarching shaders in real-time" }
    ],
    reviewerId: "rev-2",
    reviewerName: "Taylor Brooks",
    reviewerTitle: "Staff Performance Lead",
    publishedAt: "2025-03-01",
    totalScore: 28,
    percentage: 93,
    rubric: {
      codeQuality: 5,
      technicalUnderstanding: 5,
      problemSolving: 5,
      projectFunctionality: 4,
      evidenceQuality: 5,
      communication: 4
    },
    strengths: [
      "Fast live shader compilation with in-canvas syntax error diagnostics.",
      "Robust WebGL context loss recovery mechanism."
    ],
    areasForImprovement: [
      "Add audio-reactive frequency texture uniforms for music visualization."
    ],
    overallFeedback: "Brilliant technical execution blending low-level GPU programming with high-level modern UI ergonomics.",
    questionsAndAnswers: [],
    isPublic: true
  },
  {
    id: "rep-5",
    candidateId: "cand-3",
    candidateName: "Marcus Chen",
    candidateAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250",
    candidateHeadline: "Cloud-Native Backend & DevOps Engineer",
    projectId: "proj-6",
    projectTitle: "KubeMesh: Lightweight Service Mesh Controller",
    projectDescription: "A Kubernetes custom controller and mutating admission webhook that injects eBPF network telemetry probes and manages mTLS traffic routing across clusters.",
    technologies: ["Go", "Kubernetes", "eBPF", "Docker", "Prometheus", "Envoy"],
    githubUrl: "https://github.com/marcuschen-cloud/kubemesh",
    liveDemoUrl: "https://kubemesh.skillproof.dev",
    evidenceLinks: [
      { label: "Cluster Observability Dashboard", url: "https://kubemesh-demo.skillproof.dev/grafana", desc: "Live eBPF packet loss and TCP handshake latency metrics" }
    ],
    reviewerId: "rev-1",
    reviewerName: "Jordan Lee",
    reviewerTitle: "Principal Distributed Systems Architect",
    publishedAt: "2025-02-25",
    totalScore: 26,
    percentage: 87,
    rubric: {
      codeQuality: 4,
      technicalUnderstanding: 5,
      problemSolving: 5,
      projectFunctionality: 4,
      evidenceQuality: 4,
      communication: 4
    },
    strengths: [
      "Impressive kernel-level eBPF socket monitoring without adding sidecar latency overhead.",
      "Clean Go Kubernetes operator reconciling custom resources deterministically."
    ],
    areasForImprovement: [
      "Could add automated Helm charts for simplified multi-cluster deployment.",
      "Document kernel compatibility prerequisites."
    ],
    overallFeedback: "Marcus demonstrates real mastery of Linux kernel networking and modern cloud-native operator patterns.",
    questionsAndAnswers: [],
    isPublic: true
  },
  {
    id: "rep-6",
    candidateId: "cand-4",
    candidateName: "Amina Al-Mansoor",
    candidateAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250",
    candidateHeadline: "Applied Machine Learning & MLOps Engineer",
    projectId: "proj-8",
    projectTitle: "NeuralPulse: Sub-Millisecond Vector Search Engine",
    projectDescription: "A vector similarity search microservice implementing Hierarchical Navigable Small World (HNSW) graphs in Python and C++, supporting cosine, euclidean, and dot product distances.",
    technologies: ["Python", "FastAPI", "C++", "PyTorch", "Docker", "Qdrant"],
    githubUrl: "https://github.com/amina-ml/neuralpulse-hnsw",
    liveDemoUrl: "https://neuralpulse.skillproof.dev",
    evidenceLinks: [
      { label: "ANN-Benchmarks Official Comparison", url: "https://ann-benchmarks.com/preview", desc: "Competitive recall vs QPS performance on 1M 768-dim embeddings" }
    ],
    reviewerId: "rev-2",
    reviewerName: "Taylor Brooks",
    reviewerTitle: "Staff Performance Lead",
    publishedAt: "2025-02-05",
    totalScore: 28,
    percentage: 93,
    rubric: {
      codeQuality: 5,
      technicalUnderstanding: 5,
      problemSolving: 5,
      projectFunctionality: 5,
      evidenceQuality: 4,
      communication: 4
    },
    strengths: [
      "High performance C++ HNSW graph indexing with clean PyBind11 bindings.",
      "Proven recall vs QPS benchmarks matching top industrial vector databases."
    ],
    areasForImprovement: [
      "Add scalar quantization support (SQ8) to reduce RAM requirements on 10M+ datasets."
    ],
    overallFeedback: "Remarkable engineering that bridges mathematical algorithm design with production-grade C++ execution.",
    questionsAndAnswers: [],
    isPublic: true
  },
  {
    id: "rep-7",
    candidateId: "cand-4",
    candidateName: "Amina Al-Mansoor",
    candidateAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250",
    candidateHeadline: "Applied Machine Learning & MLOps Engineer",
    projectId: "proj-9",
    projectTitle: "DocuSense: Multimodal Document Understanding Engine",
    projectDescription: "End-to-end OCR and vision-language model pipeline that extracts structured hierarchical JSON data from messy receipts, invoices, and blueprints.",
    technologies: ["Python", "PyTorch", "HuggingFace", "ONNX", "FastAPI"],
    githubUrl: "https://github.com/amina-ml/docusense",
    liveDemoUrl: "https://docusense.skillproof.dev",
    evidenceLinks: [
      { label: "Interactive Document Extraction Demo", url: "https://docusense.skillproof.dev/demo", desc: "Upload sample PDFs and view extracted bounding boxes & schemas" }
    ],
    reviewerId: "rev-1",
    reviewerName: "Jordan Lee",
    reviewerTitle: "Principal Distributed Systems Architect",
    publishedAt: "2025-02-22",
    totalScore: 27,
    percentage: 90,
    rubric: {
      codeQuality: 5,
      technicalUnderstanding: 5,
      problemSolving: 4,
      projectFunctionality: 5,
      evidenceQuality: 4,
      communication: 4
    },
    strengths: [
      "INT8 ONNX model quantization achieving a 3.8x CPU inference speedup.",
      "Clear bounding box coordinate regression and schema verification."
    ],
    areasForImprovement: [
      "Add support for multilingual CJK characters in OCR pre-processing."
    ],
    overallFeedback: "Great production-oriented ML project focusing on edge inference latency and real-world messy document data.",
    questionsAndAnswers: [],
    isPublic: true
  },
  {
    id: "rep-8",
    candidateId: "cand-5",
    candidateName: "David Kim",
    candidateAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250",
    candidateHeadline: "Cross-Platform Mobile & Rust Systems Developer",
    projectId: "proj-10",
    projectTitle: "SyncVault: Offline-First Peer-to-Peer Encrypted Notes",
    projectDescription: "A cross-platform mobile and desktop application featuring CRDT-based document merge, end-to-end XChaCha20-Poly1305 encryption, and WebRTC direct sync.",
    technologies: ["Flutter", "Rust", "Dart", "WebRTC", "SQLite"],
    githubUrl: "https://github.com/dkim-mobile/syncvault",
    liveDemoUrl: "https://syncvault.skillproof.dev",
    evidenceLinks: [
      { label: "P2P WebRTC Demo Session", url: "https://syncvault.skillproof.dev/p2p", desc: "Connect two browser tabs without server relay and sync live edits" }
    ],
    reviewerId: "rev-1",
    reviewerName: "Jordan Lee",
    reviewerTitle: "Principal Distributed Systems Architect",
    publishedAt: "2025-02-19",
    totalScore: 27,
    percentage: 90,
    rubric: {
      codeQuality: 5,
      technicalUnderstanding: 5,
      problemSolving: 4,
      projectFunctionality: 5,
      evidenceQuality: 4,
      communication: 4
    },
    strengths: [
      "Robust state-based CRDT resolution without central coordinator.",
      "High security posture using modern sodiumoxide crypto primitives."
    ],
    areasForImprovement: [
      "Provide TURN server fallback configuration for symmetric NAT routers."
    ],
    overallFeedback: "Superb demonstration of combining Rust safety and cryptography with Flutter UI fluidity.",
    questionsAndAnswers: [],
    isPublic: true
  },
  {
    id: "rep-9",
    candidateId: "cand-6",
    candidateName: "Priya Nair",
    candidateAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250",
    candidateHeadline: "Full-Stack Security & API Architect",
    projectId: "proj-12",
    projectTitle: "GateGuardian: Zero-Trust API Security Proxy",
    projectDescription: "A high-performance reverse proxy featuring JWT verification, fine-grained Casbin RBAC evaluation, rate-limiting using sliding window token buckets in Redis, and encrypted audit logging.",
    technologies: ["Node.js", "TypeScript", "Redis", "PostgreSQL", "OAuth2", "Docker"],
    githubUrl: "https://github.com/priyanair-sec/gate-guardian",
    liveDemoUrl: "https://guard.skillproof.dev",
    evidenceLinks: [
      { label: "Security Audit Report & OWASP Tests", url: "https://gist.github.com/priyanair/security-audit", desc: "100% pass on OWASP API Top 10 vulnerabilities testing suite" }
    ],
    reviewerId: "rev-2",
    reviewerName: "Taylor Brooks",
    reviewerTitle: "Staff Performance Lead",
    publishedAt: "2025-02-15",
    totalScore: 26,
    percentage: 87,
    rubric: {
      codeQuality: 4,
      technicalUnderstanding: 5,
      problemSolving: 4,
      projectFunctionality: 5,
      evidenceQuality: 4,
      communication: 4
    },
    strengths: [
      "Rigorous adherence to OWASP Top 10 defensive patterns.",
      "Efficient Redis sliding window rate-limiter Lua scripts."
    ],
    areasForImprovement: [
      "Add eBPF packet inspection for DDoS layer-4 filtering."
    ],
    overallFeedback: "Solid security engineering with tangible, audited defense mechanisms.",
    questionsAndAnswers: [],
    isPublic: true
  },
  {
    id: "rep-10",
    candidateId: "cand-7",
    candidateName: "Lucas Silva",
    candidateAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=250",
    candidateHeadline: "Database Internals & Storage Engine Engineer",
    projectId: "proj-14",
    projectTitle: "TitanStore: LSM-Tree Embedded Storage Engine",
    projectDescription: "An embeddable key-value engine featuring Log-Structured Merge trees, MemTable skip lists, SSTable bloom filter indexes, and background tiered compaction in C++20.",
    technologies: ["C++", "Linux", "Storage Engines", "CMake", "GoogleTest"],
    githubUrl: "https://github.com/lsilva-storage/titan-store",
    liveDemoUrl: "https://titan-store.skillproof.dev",
    evidenceLinks: [
      { label: "Compaction Benchmark Comparison", url: "https://titan-store.skillproof.dev/benchmarks", desc: "Read amplification benchmarks against LevelDB with 10M records" }
    ],
    reviewerId: "rev-1",
    reviewerName: "Jordan Lee",
    reviewerTitle: "Principal Systems Architect",
    publishedAt: "2025-02-12",
    totalScore: 27,
    percentage: 90,
    rubric: {
      codeQuality: 5,
      technicalUnderstanding: 5,
      problemSolving: 5,
      projectFunctionality: 4,
      evidenceQuality: 4,
      communication: 4
    },
    strengths: [
      "Modern C++20 concepts and RAII memory governance.",
      "Low write amplification achieved through tiered leveled compaction."
    ],
    areasForImprovement: [
      "Add direct I/O support (O_DIRECT) to bypass OS page cache."
    ],
    overallFeedback: "Impressive deep-dive into systems storage fundamentals.",
    questionsAndAnswers: [],
    isPublic: true
  },
  {
    id: "rep-11",
    candidateId: "cand-8",
    candidateName: "Sofia Rodriguez",
    candidateAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250",
    candidateHeadline: "Interactive UI/UX & WebGL Creative Engineer",
    projectId: "proj-15",
    projectTitle: "Starlight: WebGL 3D Astronomical Visualizer",
    projectDescription: "Interactive real-time 3D planetary motion simulator utilizing Three.js, custom post-processing shaders, orbital physics calculations, and astronomical catalogs.",
    technologies: ["React", "Three.js", "GLSL", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/srodriguez-design/starlight-3d",
    liveDemoUrl: "https://starlight.skillproof.dev",
    evidenceLinks: [
      { label: "Interactive Simulation", url: "https://starlight.skillproof.dev", desc: "Interact with 10,000 tracked celestial objects in real-time" }
    ],
    reviewerId: "rev-2",
    reviewerName: "Taylor Brooks",
    reviewerTitle: "Staff Performance Lead",
    publishedAt: "2025-02-23",
    totalScore: 28,
    percentage: 93,
    rubric: {
      codeQuality: 5,
      technicalUnderstanding: 5,
      problemSolving: 4,
      projectFunctionality: 5,
      evidenceQuality: 5,
      communication: 4
    },
    strengths: [
      "Breathtaking 60fps WebGL visual fidelity and custom bloom shaders.",
      "Accurate Keplerian orbital mechanics modeling."
    ],
    areasForImprovement: [
      "Provide low-spec device GPU fallback profiles."
    ],
    overallFeedback: "Stunning union of artistic design aesthetics and mathematical simulation fidelity.",
    questionsAndAnswers: [],
    isPublic: true
  },
  {
    id: "rep-12",
    candidateId: "cand-9",
    candidateName: "Tariq Washington",
    candidateAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250",
    candidateHeadline: "Event-Driven Java / Spring Cloud Specialist",
    projectId: "proj-16",
    projectTitle: "ApexTrade: High-Frequency Order Matching Engine",
    projectDescription: "An in-memory financial matching engine built in Java 21 using LMAX Disruptor ring buffers, zero-allocation data structures, and FIX protocol messaging.",
    technologies: ["Java", "LMAX Disruptor", "Spring Boot", "Kafka", "PostgreSQL"],
    githubUrl: "https://github.com/twashington-eng/apex-trade",
    liveDemoUrl: "https://apextrade.skillproof.dev",
    evidenceLinks: [
      { label: "Order Execution Latency Profile", url: "https://apextrade.skillproof.dev/latency", desc: "Sub-microsecond matching latency under 100k orders/sec" }
    ],
    reviewerId: "rev-1",
    reviewerName: "Jordan Lee",
    reviewerTitle: "Principal Distributed Systems Architect",
    publishedAt: "2025-02-27",
    totalScore: 25,
    percentage: 83,
    rubric: {
      codeQuality: 4,
      technicalUnderstanding: 5,
      problemSolving: 4,
      projectFunctionality: 4,
      evidenceQuality: 4,
      communication: 4
    },
    strengths: [
      "Zero-allocation memory patterns preventing JVM GC stops.",
      "Sub-microsecond order matching engine throughput."
    ],
    areasForImprovement: [
      "Add automated FIX session reconnection test harnesses."
    ],
    overallFeedback: "Strong demonstration of enterprise Java low-latency tuning techniques.",
    questionsAndAnswers: [],
    isPublic: true
  }
];
