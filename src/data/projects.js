/* ============================================================
   PROJECTS DATA — add / edit projects here.
   To add a new project:
   1. Copy one object below, give it a unique `id`
   2. Add the same id to projectLinks in src/data/config.js
   The UI (cards + modal) renders automatically from this list.
   ============================================================ */

export const projects = [
  {
    id: "voice-cloning",
    kind: "Personal",
    title: "Multilingual Voice Translation & Voice Cloning",
    blurb:
      "Speech-to-speech pipeline that translates while preserving the speaker's voice across 11 Indian languages.",
    tags: ["Python", "ASR", "TTS", "Voice Cloning"],
    overview:
      "An AI pipeline for speech-to-speech translation that preserves the original speaker's voice, built on open-source multilingual models spanning 11 Indian languages.",
    architecture:
      "Speech Input\n    \u2193\n  ASR (speech \u2192 text)\n    \u2193\n  Translation\n    \u2193\n  Voice Cloning + TTS\n    \u2193\nSpeech Output (same speaker)",
    highlights: [
      "End-to-end text-to-speech pipeline integrating cloning, translation, and multilingual synthesis.",
      "Modular design so new languages / models can be swapped in without rewriting the whole stack.",
      "Focus on keeping speaker identity intact across language switches.",
    ],
    tech: ["Python", "Hugging Face", "ASR", "Translation", "TTS", "Voice Cloning"],
    challenges: [
      "Maintaining speaker characteristics after translation",
      "Handling multilingual speech cleanly",
      "Keeping the pipeline modular for future models",
    ],
  },
  {
    id: "adaptive-streaming",
    kind: "Academic",
    title: "Adaptive Video Streaming System",
    blurb:
      "Client–server streaming over TCP sockets with latency-based quality switching from 240p to 1080p and SSL.",
    tags: ["Sockets", "TCP", "SSL", "QoS"],
    overview:
      "A client–server video streaming system using TCP sockets with real-time chunk transmission and latency-based adaptive quality (240p–1080p), secured with SSL.",
    architecture:
      "Client\n  \u2195  TCP + SSL\nServer\n  \u2193\nChunk-based stream\n  \u2193\nLatency monitor \u2192 quality switch (240p \u2026 1080p)",
    highlights: [
      "Socket-based streaming with chunked transmission for smoother playback.",
      "Adaptive bitrate logic driven by measured latency.",
      "SSL encryption for secure client–server communication.",
    ],
    tech: ["C / Python", "TCP Sockets", "SSL", "Adaptive Streaming"],
    challenges: [],
  },
  {
    id: "knowledge-graph",
    kind: "Academic",
    title: "Personal Knowledge Graph Vault",
    blurb:
      "Normalized relational database with triggers, stored procedures, and a Streamlit GUI for CRUD + roles.",
    tags: ["MySQL", "3NF", "Streamlit", "SQL"],
    overview:
      "A normalized (3NF) relational database for interconnected entities, exposed through a Streamlit GUI with CRUD operations and role-based access.",
    architecture: "",
    highlights: [
      "Schema designed to 3NF for clean, interconnected data.",
      "Triggers, stored procedures, and complex SQL (joins, aggregates, nested queries).",
      "Streamlit front-end for day-to-day use with role-based access control.",
    ],
    tech: ["MySQL", "SQL", "Streamlit", "RBAC"],
    challenges: [],
  },
  {
    id: "smart-grid",
    kind: "Academic",
    title: "NAS Smart Grid Energy Forecasting",
    blurb:
      "Neural Architecture Search to find efficient models for smart-grid energy prediction.",
    tags: ["NAS", "ML", "Forecasting", "Python"],
    overview:
      "Energy forecasting for smart grids using Neural Architecture Search to explore and select efficient model architectures automatically.",
    architecture: "",
    highlights: [
      "Processed datasets and improved prediction performance for grid applications.",
      "Explored architecture optimization techniques for efficient model selection.",
      "Connected NAS research ideas to a practical forecasting problem.",
    ],
    tech: ["Python", "NAS", "Deep Learning", "Forecasting"],
    challenges: [],
  },
  {
    id: "project-planning",
    kind: "Academic",
    title: "Client-Centric Project Planning",
    blurb:
      "Rule-based Spring Boot MVC system that generates plans from client constraints with risk scoring.",
    tags: ["Spring Boot", "MySQL", "MVC", "Design Patterns"],
    overview:
      "A rule-based system that generates project plans from client inputs and constraints, with risk analysis and alignment scoring — built as a Spring Boot MVC app on MySQL.",
    architecture: "",
    highlights: [
      "End-to-end workflow from client constraints to generated plan.",
      "Risk analysis and alignment scoring layered on top of planning rules.",
      "Design patterns for a scalable, maintainable architecture.",
    ],
    tech: ["Java", "Spring Boot", "MVC", "MySQL"],
    challenges: [],
  },
  {
    id: "academic-analytics",
    kind: "Academic",
    title: "Academic Performance Analytics",
    blurb:
      "Analyze and predict student outcomes with a Streamlit dashboard and statistical insights.",
    tags: ["Python", "Streamlit", "Analytics", "ML"],
    overview:
      "A system to analyze and predict student performance from academic data, with a Streamlit dashboard for processing, visualization, and insight generation.",
    architecture: "",
    highlights: [
      "Backend + Streamlit dashboard for data processing and visualization.",
      "Statistical analysis to surface patterns in academic outcomes.",
      "Prediction-oriented pipeline on top of historical academic data.",
    ],
    tech: ["Python", "Streamlit", "Analytics", "Visualization"],
    challenges: [],
  },
];
