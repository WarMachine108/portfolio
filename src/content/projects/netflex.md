---
title: NetFlex
subtitle: Custom C++17 TCP application-layer protocol with 8-byte binary framing and live Win32 byte inspection
category: Networking · Protocol
pos: P2
stripe: yellow
period: Nov 2026
stack:
  - C++17
  - Winsock2
  - Win32 API
  - Multithreading
repoUrl: https://github.com/WarMachine108/Netflex-Application-level-protocol
order: 3
summary: Implemented a custom protocol over TCP with an 8-byte NF header, 65,536-byte payload cap, mutex-protected worker queues, RAII sockets, and a live frame inspector.
---

## What It Is

I built **NetFlex** ([GitHub](https://github.com/WarMachine108/Netflex-Application-level-protocol)) to implement a custom application-layer protocol over raw TCP in C++17. Along with the standalone console `client.cpp` and `server.cpp`, I wrote a native Windows desktop app (`NetFlex.exe`) that runs both terminals side by side and includes a live byte inspector displaying the exact 8-byte headers sent over the wire.

```text
4E 46  |  01  |  01  | 00 00 00 05 | 48 65 6C 6C 6F
  NF      v1     Text     len = 5          "Hello"
└────────────── 8-byte Header ─────┘ └─ <= 65,536 B ─┘
```

## Why I Used This Stack

- **C++17 + Winsock2 (`src/protocol.h/.cpp`, `src/network.h/.cpp`):** Building directly on Winsock instead of HTTP or an RPC library meant I had to design message boundaries, handle partial `send()`/`recv()` loops myself, and manage socket lifetimes explicitly.
- **Win32 API (`src/desktop.cpp`, `src/desktop_session.h/.cpp`):** Keeps the entire desktop app self-contained with zero external GUI frameworks, compiling with `build.ps1` under MinGW-w64 GCC into a single executable.

## Key Decisions I Made

1. **Fixed 8-byte header + big-endian length:** Since TCP is just an unstructured byte stream, one `send()` doesn't equal one `recv()`. I prefixed every frame with a 2-byte `NF` (`0x4E 0x46`) marker, 1-byte version (`0x01`), 1-byte message type (`Text`, `Ping`, `Pong`, `Goodbye`, `Error`), and a 4-byte big-endian length capped at **65,536 bytes**.
2. **Mutex-protected worker queues (`desktop_session.h/.cpp`):** Both client and server run on dedicated worker threads over a real `127.0.0.1:54000` TCP socket. The Win32 UI pushes user commands onto a mutex-guarded queue, wakes the worker via condition variable, and polls updates every `40 ms` so socket I/O never blocks the interface.
3. **RAII socket ownership & frame capture:** I wrapped Winsock handles with RAII cleanup so sockets close cleanly on exit or error, and captured the latest 256 completed frames (with hex previews) so you can replay any message in the inspector.

## Challenges & Scope Limits

- **Partial reads and bad headers:** Every incoming header is validated against the `NF` marker, protocol version, and 65,536-byte limit before allocating payload space, rejecting malformed or truncated frames immediately.
- **Intentional scope boundaries:** I scoped this version to IPv4 localhost (`127.0.0.1:54000`), single-session reconnects, and blocking socket reads without receive timeouts or TLS so the focus stayed strictly on binary framing and thread synchronization.
