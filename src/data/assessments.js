export const initialAssessments = [
  {
    id: "asm-1",
    projectId: "proj-1",
    candidateId: "cand-1",
    projectTitle: "VortexKV: High-Throughput Distributed Raft Key-Value Engine",
    candidateName: "Alex Morgan",
    reviewerId: "rev-1",
    reviewerName: "Jordan Lee (Senior Distributed Systems Lead)",
    status: "Completed",
    dueDate: "2025-02-28",
    submittedAnswersAt: "2025-02-14",
    questions: [
      {
        id: "q-101",
        type: "Technical Explanation",
        question: "How does VortexKV prevent stale reads during network partitions when a partitioned leader might not know a new leader has been elected?",
        candidateAnswer: "VortexKV implements Raft ReadIndex verification. Before serving a read request, the leader confirms its leadership status with a quorum of heartbeat responses. Alternatively, for strict linearizability without heartbeats, it can run the read through the full log replication machine. In our benchmark, ReadIndex provides a 4x throughput boost over replicated log reads.",
        reviewerFeedback: "Precise understanding of Raft linearizability guarantees and the trade-offs between ReadIndex heartbeats vs lease reads.",
        score: 5,
        status: "Reviewed"
      },
      {
        id: "q-102",
        type: "Problem Solving",
        question: "Describe your log compaction algorithm and how memory usage is bounded while streaming a snapshot to a lagging follower node.",
        candidateAnswer: "We use chunked snapshot streaming via gRPC with flow control. The state machine generates an immutable snapshot file via mmap copy-on-write. Snapshots are sliced into 4MB chunks with CRC32 verification. The follower applies them to a staging directory and swaps atomically only after full verification, ensuring bounded RAM under 64MB regardless of database size.",
        reviewerFeedback: "Excellent architectural choice using copy-on-write snapshots to eliminate pause times during compaction.",
        score: 5,
        status: "Reviewed"
      },
      {
        id: "q-103",
        type: "Project Specific",
        question: "What specific failures did your Jepsen tests uncover during development, and how did you patch them?",
        candidateAnswer: "Jepsen partition tests revealed an edge case where a partitioned follower rejoin caused term inflation during election storms. We solved this by implementing the Raft Pre-Vote extension (Ongaro thesis Section 9.6), preventing disruptive servers from triggering unnecessary elections.",
        reviewerFeedback: "Pre-vote protocol implementation demonstrated deep mastery of Raft literature and rigorous empirical testing.",
        score: 5,
        status: "Reviewed"
      }
    ]
  },
  {
    id: "asm-2",
    projectId: "proj-2",
    candidateId: "cand-1",
    projectTitle: "HyperFlow: Real-Time Web Telemetry Visualizer",
    candidateName: "Alex Morgan",
    reviewerId: "rev-2",
    reviewerName: "Taylor Brooks (Performance Architect)",
    status: "Completed",
    dueDate: "2025-03-01",
    submittedAnswersAt: "2025-02-25",
    questions: [
      {
        id: "q-201",
        type: "Technical Explanation",
        question: "Explain the memory communication strategy between the WebSocket ingestion worker and the OffscreenCanvas renderer.",
        candidateAnswer: "We allocate a fixed-size ring buffer inside a SharedArrayBuffer with Atomics for thread synchronization. Telemetry binary structs are packed into Int32Array and Float32Array views, completely avoiding JSON serialization and V8 garbage collection pauses.",
        reviewerFeedback: "Solid implementation of zero-copy browser data pipelines using TypedArrays and SharedArrayBuffers.",
        score: 5,
        status: "Reviewed"
      },
      {
        id: "q-202",
        type: "Problem Solving",
        question: "How do you handle dropped WebSocket frames or backpressure when the browser tab is minimized or throttled by OS power management?",
        candidateAnswer: "When Page Visibility API triggers hidden, the worker transitions into downsampling mode, bucketizing metrics into 1-second p95/p99 histograms instead of raw points. On tab refocus, the canvas fast-forwards through aggregated historical frames without freezing.",
        reviewerFeedback: "Great practical awareness of background tab lifecycle behavior and throttling mitigation.",
        score: 4,
        status: "Reviewed"
      }
    ]
  },
  {
    id: "asm-3",
    projectId: "proj-4",
    candidateId: "cand-2",
    projectTitle: "Nexus UI: Enterprise Accessible Design System & Headless Core",
    candidateName: "Elena Rostova",
    reviewerId: "rev-1",
    reviewerName: "Jordan Lee (Design Systems Lead)",
    status: "Completed",
    dueDate: "2025-02-26",
    submittedAnswersAt: "2025-02-16",
    questions: [
      {
        id: "q-301",
        type: "Technical Explanation",
        question: "How does your focus trap hook ensure screen readers do not escape modal dialogs while maintaining smooth browser history navigation?",
        candidateAnswer: "We maintain a stack of active modal scopes. The trap intercepts Tab/Shift+Tab keystrokes at the capture phase, cycling between the first and last tabbable elements (verified via querySelector with tabindex != -1). Background content receives inert and aria-hidden. On escape or unmount, focus cleanly returns to the previous activeElement recorded in the ref stack.",
        reviewerFeedback: "Flawless focus stack architecture and rigorous compliance with WAI-ARIA 1.2 modal dialog authoring practices.",
        score: 5,
        status: "Reviewed"
      }
    ]
  },
  {
    id: "asm-6",
    projectId: "proj-7",
    candidateId: "cand-3",
    projectTitle: "InfraPulse: Multi-Cloud Drift Detection Agent",
    candidateName: "Marcus Chen",
    reviewerId: "rev-1",
    reviewerName: "Jordan Lee",
    status: "Pending",
    dueDate: "2025-03-15",
    submittedAnswersAt: null,
    questions: [
      {
        id: "q-601",
        type: "Technical Explanation",
        question: "How does InfraPulse normalize differences between AWS API response schemas and Terraform state representation without generating false positive drift alerts?",
        candidateAnswer: "",
        reviewerFeedback: "",
        score: 0,
        status: "Unanswered"
      }
    ]
  },
  {
    id: "asm-10",
    projectId: "proj-11",
    candidateId: "cand-5",
    projectTitle: "AudioWave: Spatial Audio Synth for Mobile",
    candidateName: "David Kim",
    reviewerId: "rev-2",
    reviewerName: "Taylor Brooks",
    status: "Changes Requested",
    dueDate: "2025-03-20",
    submittedAnswersAt: "2025-03-03",
    questions: [
      {
        id: "q-1001",
        type: "Problem Solving",
        question: "Explain why buffer underruns occur on certain Android devices when sample rates change dynamically in AudioWave.",
        candidateAnswer: "We noticed Android AAudio fast mixer path was rejecting our fixed 256-frame buffer when sample rate switched to 48kHz.",
        reviewerFeedback: "The answer points out the symptom, but please provide code evidence or detailed benchmarks showing how the ring buffer resizes adaptively to Android low-latency paths.",
        score: 3,
        status: "Changes Requested"
      }
    ]
  }
];
