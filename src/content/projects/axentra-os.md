---
title: AXENTRA OS — CDC Data Pipeline
subtitle: Database Engineer Intern · Multi-stage ingestion from Shopify webhooks to ClickHouse analytics
category: Experience · Data Pipeline
pos: P1
stripe: red
period: May 2026 – Aug 2026
stack:
  - Django
  - PostgreSQL
  - Debezium
  - Kafka
  - ClickHouse
  - Docker Compose
  - Prometheus
  - Grafana
order: 1
summary: Built a Shopify order webhook receiver in Django feeding a PostgreSQL → Debezium → Kafka → ClickHouse CDC pipeline with Prometheus and Grafana monitoring.
---

## What It Is

During my internship at **AXENTRA OS**, I built an end-to-end Change Data Capture (CDC) pipeline to separate transactional Shopify order ingestion (OLTP) from analytical queries (OLAP), and researched how to scale it for multi-tenant analytics.

```text
Shopify Webhook
      │
      ▼
Django Receiver ──▶ PostgreSQL (Logical Replication / WAL)
                          │
                          ▼
                   Debezium Connector (initial snapshot + CDC)
                          │
                          ▼
                        Kafka
                          │
                          ▼
                     ClickHouse ◀── Prometheus ──▶ Grafana
```

## Why I Used This Stack

- **Django + PostgreSQL (OLTP ingestion):** I used Django to validate and ingest incoming Shopify webhooks into PostgreSQL, where unique constraints on the Shopify order ID keep order state consistent.
- **Debezium + Kafka (CDC):** Rather than writing directly to ClickHouse inside webhook handlers or running analytical queries on PostgreSQL, I wired Debezium to stream PostgreSQL WAL changes into Kafka topics.
- **ClickHouse (OLAP analytics):** Gives fast columnar aggregations across order histories without adding load to the transactional database.
- **Docker Compose + Prometheus + Grafana:** Kept the multi-service stack reproducible locally with persistent storage, health checks, and ClickHouse metrics dashboards.

## Key Decisions I Made

1. **Idempotent webhook upserts by Shopify order ID:** Webhook delivery can retry or arrive more than once. Upserting records by unique Shopify order ID prevented duplicate rows while preserving both extracted order attributes and the raw JSON payload.
2. **Initial snapshot + logical replication in Debezium:** Configuring Debezium with an initial snapshot let historical rows and live WAL change events flow through the same Kafka pipeline without manual backfill scripts.
3. **Explicit container health checks and persistent volumes:** With PostgreSQL, Kafka, Debezium, and ClickHouse booting together in Docker Compose, I added health checks and named volumes so offsets and ingested state survived container restarts.
4. **Multi-tenant scaling research:** I researched Citus-based PostgreSQL sharding paired with ClickHouse CDC, proposing materialized-view rollups, Redis caching, and tenant-aware query access.

## Challenges I Ran Into

- **Handling evolving webhook payloads:** Storing the raw JSON payload alongside structured order columns ensured I could inspect or re-extract fields later without re-fetching webhooks.
- **Startup ordering across containers:** Making sure Debezium waited until PostgreSQL logical replication slots and Kafka brokers passed health checks prevented silent connector startup failures.
