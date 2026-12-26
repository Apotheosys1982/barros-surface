---
name: barros-surface-compliance
description: Audit a BARROS consumer against the Surface component contract.
---

# Audit a BARROS consumer against the Surface component contract

## Prerequisites

Locate the application’s pinned Surface revision and approved deviations. Use the [Surface v0.1.0 contract](https://github.com/Apotheosys1982/barros-surface/blob/v0.1.0/ARCHITECTURE.md) or the corresponding contract for the consumer’s approved version.

## Procedure

Verify each file against the authoritative manifest. Map views to shared controls, document overrides and trace activity labels to actual runtime events. Check responsive behavior, semantic states and the license boundary.

## Required evidence

List reused, adapted and omitted controls with evidence and the owning component for each gap.

## Failure conditions and limits

Fail a compliance claim on hash drift, invented telemetry or an untested consumer.
