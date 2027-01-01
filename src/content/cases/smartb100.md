---
title: "SmartB100"
projectId: "smartb100-rag-agent"
kind: "Research"
lead: "A RAG agent for agronomy, built as a FAPESP volunteer research prototype, that answers from indexed manuals and can attach a trust score to each answer."
problem: "Field technicians and farmers need answers that sit inside dense technical manuals. A chatbot sometimes invents an answer and states it as confidently as a correct one, which is a serious failure when someone is about to act on it in the field."
context: "SmartB100 is a volunteer research prototype from a FAPESP-funded research project, where I worked as a volunteer researcher. It answers questions using only a fixed set of trusted manuals, through retrieval-augmented generation. There was no budget for paid AI services, so retrieval and answering run on self-hosted models, and the system is meant to work without a reliable connection. It is aimed at agricultural extension workers and agronomists."
whatIBuilt: "My part of the project was the architecture, the semantic entropy score, the calibration of the domain gate, verification across providers, and the security checks in CI. For the score, the system asks the model the same question several times, groups the answers that mean the same thing, and turns the disagreement into one value from 0 to 1. I replaced the agent's three guessed safety limits with measured ones: a sweep over 120 labeled questions set the domain gate, and twelve instrumented runs set the step and token ceilings. The same retrieved context can be written for a beginner, an intermediate reader or an expert."
stack: ["Python 3.12", "FastAPI", "Qdrant", "Ollama", "LangGraph", "SQLite", "Docker"]
howItWorks:
  steps:
    - "A question arrives at the FastAPI service with a JWT."
    - "The service embeds the question and searches Qdrant for the closest passages from the indexed manuals."
    - "It builds a prompt for the chosen reader profile and a local model writes the answer from those passages."
    - "When verification is on, the service samples more answers, clusters them by meaning, and returns a score from 0 to 1 with the answer."
  note: "User accounts are stored in SQLite. An agent path built on LangGraph exists and is off by default."
results: "The domain gate was calibrated to 96.7% true positives at 3.3% false positives on 120 labeled questions. When the optional confidence layer is enabled, each answer carries a score from 0 to 1, and the agent refuses questions outside its domain. Embedding, retrieval and answering run on local open-weight models, and the calibration evidence is committed as a CI fixture."
links:
  - label: "Repo"
    url: "https://github.com/LukeSantossz/sb100_agents"
    external: true
  - label: "Agent skill (Agensi)"
    url: "https://www.agensi.io/skills/smartb100-local-agronomy"
    external: true
  - label: "Read the post about the confidence score"
    url: "/blog/a-rag-agent-that-knows-when-it-is-unsure/"
    external: false
whatNext: "The confidence check still defaults to a hosted verifier, so a fully local run needs the provider switched by hand. Answers are slow on CPU: on a CPU-only host, a warm chat call took 138 seconds, and 478 seconds with local scoring on. Running the models on a GPU would bring that down."
---
