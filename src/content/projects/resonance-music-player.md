---
title: Resonance Music Player
subtitle: C++17 terminal audio player with FTXUI, BASS playback, custom AVL sorting, and atomic metadata storage
category: Systems · Audio TUI
pos: P4
stripe: silver
period: Oct 2025 – Nov 2026
stack:
  - C++17
  - FTXUI
  - BASS Audio
  - CMake
  - Ninja
repoUrl: https://github.com/WarMachine108/Music-player
order: 5
summary: Built a Windows C++17 terminal player combining dual AVL sorting, hash-map lookup, linked playlists, BASS FFT spectrum, and atomic metadata saves.
---

## What It Is

I built **Resonance** ([GitHub](https://github.com/WarMachine108/Music-player)), a Windows x64 terminal music player in C++17 using **FTXUI** and the **BASS** audio engine. It supports offline playback, pause/resume, seeking, sorting by title/duration/recency, non-interrupting filtering, a live audio FFT spectrum, and background downloads via `yt-dlp` and `ffmpeg`.

## Why I Used This Stack

- **C++17 + Custom Data Structures (`preprocessing.hpp`, `maker.hpp`):** I wired a **hash map** (`ID → metadata`) for O(1) lookup, **title and duration AVL trees** for O(log n) sorted views, a **vector** for insertion order, and a **doubly linked list** for O(1) next/previous track traversal.
- **FTXUI + BASS (`ui.hpp`, `bassplayer.hpp`):** Renders a mouse-and-keyboard terminal UI (`120×40` layout) and real-time FFT spectrum straight from audio playback data.
- **CMake + Ninja (`CMakeLists.txt`, `CMakePresets.json`):** Replaced manual `g++` commands with reproducible Windows MinGW builds that fetch FTXUI v6.1.9 automatically and copy BASS/MinGW runtime DLLs next to `music_player.exe`.

## Key Decisions I Made

1. **Reproducible CMake builds & clean downloader setup:** Early versions used raw compiler commands and checked local MP3s and `buffer.txt` into the repo. I removed local media artifacts, set up `CMakePresets.json` (`windows-mingw`), and wrote `scripts/setup-downloader.ps1` to download `yt-dlp` and `Deno` with SHA-256 verification.
2. **Staged downloads & process-tree cancellation (`downloader.hpp`, `process.hpp`):** Background downloads stage inside `.downloads/` and commit to the library only after completion. Hitting `Esc` or quitting cancels the Windows subprocess tree cleanly so orphaned downloaders aren't left running.
3. **Atomic metadata storage (`storage.hpp`):** Before updating `Info_files/info.json`, saves write a backup (`info.json.bak`), swap through a temporary file atomically, check for stale concurrent writes, and refuse to silently overwrite malformed JSON until repaired (`F5` reloads external edits).

## Challenges & Fixes

- **Sorting/filtering without breaking active playback:** Rebuilding sorted views preserves the active track, playback offset, and pause state, while live filtering narrows only the visible list so `N`/`P` navigation continues following the full playlist.
- **Locked audio files during deletion:** Deleting a song commits the metadata update first and emits a warning if Windows still holds a lock on the underlying MP3 file, keeping the library index consistent.
