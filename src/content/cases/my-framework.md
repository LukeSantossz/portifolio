---
title: "my-framework"
projectId: "my-framework"
kind: "Personal"
lead: "A Go command-line tool, mf, that checks AI coding agents against written development standards."
problem: "Writing development standards is easy. Getting an AI coding agent to read them, follow them and be checked against them is harder."
context: "my-framework is a personal project released under the MIT license, and v0.8.0 is the current release. It has two parts: a single Go binary, mf, and versioned Markdown standards. The standards can also be used on their own, as a submodule, without the binary."
whatIBuilt: "I built mf and the standards it reads. The binary runs three review roles, internal, cross-provider and pull request, and each role is a chain of backends chosen in configuration. Seven deterministic gates check the repository without calling a model: spec, commit, branch, docs, records, agents and design. The gates run in CI, in a pre-push hook and in a commit-msg hook, and all three fail closed: a gate that cannot find its runner says so and stops."
stack: ["Go 1.26", "TOML", "Markdown", "GitHub Actions"]
howItWorks:
  steps:
    - "On commit, the commit-msg hook checks the message, and refuses it if the subject does not follow the allowed types."
    - "On push, the pre-push hook runs mf check, which runs the seven gates."
    - "If any gate fails, the push stops and the failing gate is named."
    - "If all gates pass, the cross-provider review can run, and CI runs the same gates again. The pull request is then reviewed by the pull request role."
results: "v0.8.0 ships as stamped binaries for five platforms (Linux, macOS and Windows) under one SHA256SUMS file, and mf check runs all seven gates against the repository itself on a fresh clone. CI tests it on Linux, macOS and Windows, building real repositories on disk and running real git. The framework is adopted in 5 of my own repositories."
links:
  - label: "Demo"
    url: "https://huggingface.co/spaces/Luke254/my-framework-demo"
    external: true
    note: 'The demo is a static page with recorded output from mf v0.8.0: mf version, a passing mf check and a failing gate. It does not run the binary.'
  - label: "Repo"
    url: "https://github.com/LukeSantossz/my-framework"
    external: true
whatNext: 'mf init sets up the harness in a repository, but it does not write the .github templates or workflows, which are still copied by hand. The fingerprint table that would let the cross-provider review report "verified" is still empty.'
---
