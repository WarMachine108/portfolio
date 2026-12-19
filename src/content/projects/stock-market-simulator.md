---
title: Stock Market Simulator
subtitle: Java 21 paper trading app refactored into Maven, decimal arithmetic, and atomic JSON recovery
category: Desktop · FinTech
pos: P3
stripe: cobalt
period: Nov 2025 – Nov 2026
stack:
  - Java 21
  - JavaFX
  - Maven Wrapper
  - JUnit
  - GitHub Actions
repoUrl: https://github.com/WarMachine108/Stock-market-simulator
order: 4
summary: Built a JavaFX paper trading app using Yahoo Finance quotes, decimal monetary arithmetic, recoverable atomic JSON saves, and 40 JUnit regression tests in CI.
---

## What It Is

I built **Stock Market Simulator** ([GitHub](https://github.com/WarMachine108/Stock-market-simulator)), a Java 21 + JavaFX desktop app for virtual INR and USD paper trading. It fetches live quotes and historical charts from Yahoo Finance in the background, previews orders with a 60-second price lock window, tracks weighted-average cost basis, and persists holdings locally.

## Why I Used This Stack

- **Java 21 + JavaFX (`AppUI.java`, `Graphing.java`, `Launcher.java`):** Clean strongly typed domain classes paired with built-in desktop charting (`1D` hourly and `1M` daily exchange-local views).
- **Maven Wrapper (`mvnw`, `pom.xml`) + GitHub Actions:** Replaced manual classpath JAR setup so anyone can build and run the JUnit regression suite across platforms with one command.

## Key Decisions I Made

1. **Separated domain models from early UI code:** My first prototype mixed networking, JSON parsing, and UI logic in loose files alongside a checked-in `gson` JAR. I moved the project onto Maven Wrapper and split responsibilities cleanly into `Money.java`, `Quote.java`, `PriceHistory.java`, `MarketData.java`, `StockAPI.java`, `User.java`, and `AppPaths.java`.
2. **Decimal arithmetic & single-path balance updates:** In early builds, buying and selling from the UI could desync cash balances and cost basis, and floating-point math introduced rounding drift. I introduced `Money.java` for decimal monetary math and routed every buy/sell action through `User` before committing state.
3. **Crash-safe atomic saves & honest offline mode:** Saves write to a temporary file in the same folder and atomically replace `data/portfolio.json` before updating in-memory holdings, moving unreadable legacy files into `data/recovery/`. I also kept offline `--demo` mode (`DemoMarketData.java`) strictly isolated so live mode never silently fakes prices when Yahoo Finance fails.

## Challenges & Fixes

- **Failing saves, stale quotes, and corrupt JSON:** I wrote **40 JUnit tests** (`UserTest.java`, `MarketDataTest.java`, `UiSmokeCheck.java`) using temp directories and a local HTTP stub to lock down invalid trades, failed disk writes, legacy `Userinfo.txt` imports, corrupt save files, and stale/missing API quotes.
