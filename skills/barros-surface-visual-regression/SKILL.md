---
name: barros-surface-visual-regression
description: Compare an updated BARROS interface with the accepted visual checkpoint.
---

# Compare an updated BARROS interface with the accepted visual checkpoint

## Prerequisites

Record the approved commit, browser, device scale, fonts, theme, fixture and viewport. Use the [Surface v0.1.0 contract](https://github.com/Apotheosys1982/barros-surface/blob/v0.1.0/ARCHITECTURE.md) or the corresponding contract for the consumer’s approved version.

## Procedure

Run the gallery and consumer with SHOTS set to separate output directories. Wait for fonts. Compare the same viewport at pixel level and inspect changes to hierarchy, art, typography and focus. Account explicitly for timestamps and random test identifiers.

## Required evidence

Keep original and candidate capture hashes, differing bounds and reviewed exceptions.

## Failure conditions and limits

Reject unexplained movement, clipped content or replacing the baseline with an unreviewed render.
