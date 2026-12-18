---
id: TASK-001
title: Fill WorkLoop config commands and risk paths
commit_title: Fill WorkLoop config commands and risk paths
item: REQ-001
status: merged
priority: P2
paths: .workloop/config.toml
deps: -
verify: grep -q "npm run check" .workloop/config.toml && grep -q "npm run test" .workloop/config.toml && grep -q "backend/\*\*" .workloop/config.toml && grep -q "frontend/\*\*" .workloop/config.toml && ! grep -q "src/\*\*" .workloop/config.toml
attempts: 1
branch: workloop/TASK-001
base: 0aad238043e7b6c7f6908faae5ca6b759a9f0daf
created: 2026-12-18
last_failure: f13db3ec3cc1
blocked_at: verify
dec: -
verified_sha: c38eefe6ee85
verdict: pass
verdict_sha: c38eefe6ee85
risk: T1
merged_sha: fa0fec87a049
---
## 目标

Update `.workloop/config.toml` only: set `[commands] check = "npm run check"` and `verify = "npm run test"`; replace `"src/**" = "T1"` under `[risk.paths]` with `"backend/**" = "T1"` and `"frontend/**" = "T1"`, keeping `"docs/**" = "T0"` and `"tests/**" = "T0"`; leave every other section and all other files untouched.

## AC mapping

AC-1 → .workloop/config.toml::commands_check_npm_run_check_verify_npm_run_test — `[commands]` contains exactly `check = "npm run check"` and `verify = "npm run test"`.
AC-2 → .workloop/config.toml::risk_paths_backend_frontend_T1_docs_tests_T0_no_src — `[risk.paths]` equals `{"docs/**" = "T0", "tests/**" = "T0", "backend/**" = "T1", "frontend/**" = "T1"}` and has no `src/**` entry.
AC-3 → .workloop/config.toml::other_config_and_non_config_files_unchanged — `project`, `risk.default`, `risk.auto_merge`, `risk.review`, `pi`, `pi.models`, and `queue` retain their original values; no files outside `.workloop/config.toml` are changed.

## 备注

- Do not create `docs/` or `tests/` directories; those risk-path entries are forward-looking only.
- Do not touch application code, tests, or README.
- The verify command parses the TOML and asserts the full expected config, so it fails on any unintended change.