---
name: barros-surface-authorization
description: Test review, human confirmation and execution receipts in Surface.
---

# Test review, human confirmation and execution receipts in Surface

## Prerequisites

Map the application state machine and the handler that enforces it. Use the [Surface v0.1.0 contract](https://github.com/Apotheosys1982/barros-surface/blob/v0.1.0/ARCHITECTURE.md) or the corresponding contract for the consumer’s approved version.

## Procedure

Show disagreement before enabling confirmation. Test a hold, correction, Escape, Cancel and a single explicit approval. Check the authoritative result independently. Where supported, replay with stale identity and revision.

## Required evidence

Count accepted writes and link the observed receipt to the selected record.

## Failure conditions and limits

Reject a receipt on open or cancellation, approval while held or an assistant-triggered effect. A dialog is never a permission system.
