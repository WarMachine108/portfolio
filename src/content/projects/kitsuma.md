---
title: KITSUMA
subtitle: Hierarchy-based version control system combining C++17 Myers three-way merging with PostgreSQL workflows
category: Systems · VCS
pos: P1
stripe: red
period: Feb 2026 – Nov 2026
stack:
  - C++17
  - Python 3
  - PostgreSQL
  - Myers Diff
  - unittest
repoUrl: https://github.com/WarMachine108/KITSUMA
order: 2
summary: Built a hierarchy-based mini-git using PostgreSQL permission/review schemas, Python workspaces, a C++17 Myers-diff merge engine, and 10,000 randomized C++ tests.
---

## What It Is

I built **KITSUMA** ([GitHub](https://github.com/WarMachine108/KITSUMA)) as a hierarchy-based terminal version control system for structured teams. An admin creates a project container, assigns contributors to specific folders, and defines a ranked review chain (`rank 1 → rank 2 → folder head`) so edits flow up the hierarchy and get merged cleanly at the folder-head level.

```text
alice (rank 1) ─▶ [pending] ─▶ bob (rank 2) ─▶ head (rank 3)
                                                   │
                                          C++ Myers 3-way merge
                                        (base vs sub vs shared)
```

## Why I Used This Stack

- **C++17 (`update.cpp`, `kitsuma.cpp`, `cli_bridge.hpp`):** I put the Myers-diff three-way merge engine (`base` vs `submitted` vs `current`) and the compiled CLI launcher in C++17 for deterministic text diffing and process control.
- **Python 3 (`kitsuma/cli.py`, `kitsuma/core.py`, `kitsuma/db.py`):** Handles user commands, local workspace metadata, permission checks, ordered review forwarding, and `psycopg2` transactions.
- **PostgreSQL (`kitsumadb.sql`):** Stores hashed passwords (`pgcrypto` bcrypt), containers, folder hierarchies, file revisions, and pending submissions inside atomic database transactions.

## Key Decisions I Made

1. **Consolidated separate prototype tools into one launcher:** My first prototype split commands across standalone C++ files (`run.cpp`, `add.cpp`, `define.cpp`) and passed temporary text files through a `not_merged/` folder. I replaced those with a single `kitsuma.exe` entrypoint, added `cli_bridge.hpp` to safely quote Windows arguments without shell commands, and organized the Python side into `kitsuma/cli.py`, `kitsuma/core.py`, and `kitsuma/db.py`.
2. **Base-revision tracking for safe three-way merges:** Every submission records the author's original base revision and snapshot. When the folder head runs `merge`, `update.exe` compares that base against both the submission and the current shared version—and cancels the save if another merge bumps the shared revision mid-review.
3. **10,000 randomized merge tests + disposable PostgreSQL suite:** I wrote `tests/merge_tests.cpp` to fuzz 10,000 randomized diff/merge cases (plus delete-vs-edit and cancelled-merge checks), and built `scripts/test_local.py` + `tests/test_project.py` to spin up a temporary localhost PostgreSQL instance, test permissions, rollback, local-edit protection on `pull`, and Windows paths with spaces, then tear it down cleanly.

## Challenges & Fixes

- **Brittle workspace state and merge collisions:** Early versions relied on flat `load.py` and shared temp text files that easily broke or collided. Moving to per-workspace JSON state, pre-built `build/kitsuma.exe` + `build/update.exe` binaries, and PostgreSQL transactions made multi-user submissions predictable.
- **Database credential & table hygiene:** In `kitsumadb.sql` I enabled row-level security without public API policies so tables stay out of public Data API access, moved connection strings to `.env.example`, and rotated early prototype credentials.
