---
# Source: LukeSantossz/my-framework README.md @ d8feba6 (2026-09-02). Every claim below is stated there:
# Go badge and "A single Go binary, mf"; "v0.8.0 is the current release"; seven gates, none calls a model;
# CI, pre-push and commit-msg hooks fail closed; 21 packages with tests; five platforms under one SHA256SUMS.
title: "my-framework: Development Standards a Binary Enforces"
tagline: "A single Go binary that checks AI coding agents against written development standards, with seven deterministic gates that call no model."
outcome: "v0.8.0 ships as stamped binaries for five platforms, and mf check runs all seven gates against the repository itself on a fresh clone."
domain: "AI Guardrails & Evaluation"
kind: "personal"
metric: "7 gates"
metricLabel: "deterministic, no model called · v0.8.0 in Go"
problem: "Written standards are easy. Standards an AI coding agent actually reads, follows, and is checked against are not."
approach: "I built mf, a single Go binary, plus versioned Markdown standards. The binary reads the standards, runs three review roles (internal, cross-provider and pull request), each a chain of backends chosen in configuration and bound to no vendor, and enforces everything enforceable without a model through seven deterministic gates: spec, commit, branch, docs, records, agents and design. The gates run in CI, in a pre-push hook and in a commit-msg hook, and all three fail closed: a gate that cannot find its runner says so and stops instead of exiting zero in silence."
result: "v0.8.0 ships as stamped binaries for five platforms (Linux, macOS and Windows) under one SHA256SUMS, and mf check runs all seven gates against the repository itself on a fresh clone. CI tests it across all three platforms, building real repositories on disk and running real git rather than mocking it."
evaluation: "The gates judge artifacts, not processes, because only the first is reliable without a model. Reviewer provenance is recorded per branch, so the cross-provider claim resolves to verified, declared or unknown rather than being assumed."
retrospective: "Still in development: mf init adopts the harness, not the forge, so .github templates are copied by hand."
image: "./covers/my-framework-cover.png"
imageAlt: "my-framework: Go CLI with 7 deterministic quality gates for spec-first development."
logo: "/logos/projects/my-framework-symbol.svg"
stack: ["Go 1.26", "TOML", "Markdown", "GitHub Actions"]
repoUrl: "https://github.com/LukeSantossz/my-framework"
demoUrl: "https://huggingface.co/spaces/Luke254/my-framework-demo"
featured: true
order: 5
---
