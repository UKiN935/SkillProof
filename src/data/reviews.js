export const initialReviews = [
  {
    id: "rev-item-1",
    projectId: "proj-1",
    candidateId: "cand-1",
    candidateName: "Alex Morgan",
    projectTitle: "VortexKV: High-Throughput Distributed Raft Key-Value Engine",
    technologies: ["Go", "Raft", "gRPC", "Docker", "Prometheus"],
    reviewerId: "rev-1",
    reviewerName: "Jordan Lee",
    reviewerTitle: "Principal Distributed Systems Architect",
    status: "Completed",
    assignedDate: "2025-02-11",
    completedDate: "2025-02-16",
    rubric: {
      codeQuality: 5,
      technicalUnderstanding: 5,
      problemSolving: 5,
      projectFunctionality: 5,
      evidenceQuality: 4,
      communication: 4
    },
    totalScore: 28,
    percentage: 93,
    strengths: [
      "Rigorous implementation of Raft protocol matching the original Stanford dissertation.",
      "Thorough chaos test suite with Jepsen partition simulation verifying zero split-brain data corruption.",
      "Clear, idiomatic Go concurrency using atomic primitives and channel synchronization."
    ],
    areasForImprovement: [
      "Could incorporate multi-raft sharding to allow horizontal scaling beyond single consensus groups.",
      "Add automated documentation for telemetry metrics exposed on Prometheus /metrics endpoint."
    ],
    overallFeedback: "Alex exhibits exceptional mastery over distributed consensus algorithms. The codebase is clean, well-benchmarked, and backed by verifiable automated tests under partition chaos.",
    reportId: "rep-1"
  },
  {
    id: "rev-item-2",
    projectId: "proj-2",
    candidateId: "cand-1",
    candidateName: "Alex Morgan",
    projectTitle: "HyperFlow: Real-Time Web Telemetry Visualizer",
    technologies: ["React", "TypeScript", "Kafka", "WebSockets", "Go"],
    reviewerId: "rev-2",
    reviewerName: "Taylor Brooks",
    reviewerTitle: "Staff Frontend & Performance Lead",
    status: "Completed",
    assignedDate: "2025-02-21",
    completedDate: "2025-02-28",
    rubric: {
      codeQuality: 5,
      technicalUnderstanding: 5,
      problemSolving: 4,
      projectFunctionality: 4,
      evidenceQuality: 5,
      communication: 4
    },
    totalScore: 27,
    percentage: 90,
    strengths: [
      "Zero-copy architecture using SharedArrayBuffer between web worker and OffscreenCanvas.",
      "Smooth 60 FPS animation maintaining sub-16ms frames with 100,000 live data points.",
      "Live interactive FPS benchmark provided as verifiable evidence."
    ],
    areasForImprovement: [
      "Include fallback polyfill support for older browsers that restrict SharedArrayBuffer headers.",
      "Add responsive chart legend toggles for small mobile viewports."
    ],
    overallFeedback: "Superb demonstration of cutting-edge browser performance techniques. The architecture choices directly eliminate main-thread lag during heavy streaming.",
    reportId: "rep-2"
  },
  {
    id: "rev-item-3",
    projectId: "proj-4",
    candidateId: "cand-2",
    candidateName: "Elena Rostova",
    projectTitle: "Nexus UI: Enterprise Accessible Design System & Headless Core",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Aria", "Storybook"],
    reviewerId: "rev-1",
    reviewerName: "Jordan Lee",
    reviewerTitle: "Principal Systems Architect",
    status: "Completed",
    assignedDate: "2025-02-13",
    completedDate: "2025-02-18",
    rubric: {
      codeQuality: 5,
      technicalUnderstanding: 5,
      problemSolving: 5,
      projectFunctionality: 5,
      evidenceQuality: 5,
      communication: 4
    },
    totalScore: 29,
    percentage: 97,
    strengths: [
      "100% automated axe-core test suite passing WCAG AAA standards across all 48 primitives.",
      "Elegant headless state hooks cleanly separating behavior from aesthetic styling.",
      "Exceptional keyboard focus trap and ARIA combobox implementations."
    ],
    areasForImprovement: [
      "Provide an explicit Figma design token synchronizer plugin or script."
    ],
    overallFeedback: "One of the most professional design systems evaluated. The attention to accessibility detail, semantic HTML, and predictable keyboard interaction is stellar.",
    reportId: "rep-3"
  },
  {
    id: "rev-item-4",
    projectId: "proj-7",
    candidateId: "cand-3",
    candidateName: "Marcus Chen",
    projectTitle: "InfraPulse: Multi-Cloud Drift Detection Agent",
    technologies: ["Go", "Terraform", "AWS SDK", "GitHub Actions"],
    reviewerId: "rev-1",
    reviewerName: "Jordan Lee",
    reviewerTitle: "Principal Systems Architect",
    status: "In Progress",
    assignedDate: "2025-03-03",
    completedDate: null,
    rubric: {
      codeQuality: 4,
      technicalUnderstanding: 4,
      problemSolving: 4,
      projectFunctionality: 0,
      evidenceQuality: 3,
      communication: 0
    },
    totalScore: 15,
    percentage: 50,
    strengths: [
      "Clear separation of cloud provider drivers using interface abstractions in Go.",
      "Clean CLI output with colored unified diffs."
    ],
    areasForImprovement: [
      "Need end-to-end integration test with mocked AWS STS credentials.",
      "Pending answer to technical question regarding normalization of schema drifts."
    ],
    overallFeedback: "Draft in progress. Candidate needs to answer the technical question before final publication.",
    reportId: null
  },
  {
    id: "rev-item-5",
    projectId: "proj-11",
    candidateId: "cand-5",
    candidateName: "David Kim",
    projectTitle: "AudioWave: Spatial Audio Synth for Mobile",
    technologies: ["Flutter", "Rust", "DSP", "CoreAudio"],
    reviewerId: "rev-2",
    reviewerName: "Taylor Brooks",
    reviewerTitle: "Staff Performance Lead",
    status: "Changes Requested",
    assignedDate: "2025-03-02",
    completedDate: null,
    rubric: {
      codeQuality: 4,
      technicalUnderstanding: 3,
      problemSolving: 3,
      projectFunctionality: 4,
      evidenceQuality: 3,
      communication: 3
    },
    totalScore: 20,
    percentage: 67,
    strengths: [
      "Great native audio DSP core written in Rust.",
      "Intuitive touch-first synthesizer UI."
    ],
    areasForImprovement: [
      "Requires mitigation and profiling for Android audio buffer underruns at 48kHz.",
      "Add documentation on FFI thread safety boundaries."
    ],
    overallFeedback: "Changes requested. Audio synthesis sounds fantastic on iOS, but Android audio latency needs optimization.",
    reportId: null
  },
  {
    id: "rev-item-6",
    projectId: "proj-13",
    candidateId: "cand-6",
    candidateName: "Priya Nair",
    projectTitle: "CryptaPass: Zero-Knowledge Secret Management Service",
    technologies: ["TypeScript", "React", "PostgreSQL", "Cryptography"],
    reviewerId: "rev-1",
    reviewerName: "Jordan Lee",
    reviewerTitle: "Principal Systems Architect",
    status: "Pending",
    assignedDate: "2025-03-06",
    completedDate: null,
    rubric: {
      codeQuality: 0,
      technicalUnderstanding: 0,
      problemSolving: 0,
      projectFunctionality: 0,
      evidenceQuality: 0,
      communication: 0
    },
    totalScore: 0,
    percentage: 0,
    strengths: [],
    areasForImprovement: [],
    overallFeedback: "",
    reportId: null
  }
];
