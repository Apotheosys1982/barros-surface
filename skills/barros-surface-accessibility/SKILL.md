---
name: barros-surface-accessibility
description: Check accessible BARROS components, focus behavior and semantic contrast.
---

# Check accessible BARROS components, focus behavior and semantic contrast

## Prerequisites

Identify keyboard entry points, controls, status messages and both themes. Use the [Surface v0.1.0 contract](https://github.com/Apotheosys1982/barros-surface/blob/v0.1.0/ARCHITECTURE.md) or the corresponding contract for the consumer’s approved version.

## Procedure

Run node tests/contrast.mjs in Surface. Use only the keyboard for search, record selection, dismissal and approval cancellation. Verify names, visible focus, readable labels, status text and live announcements in markup. Check zoom and actual assistive technology when available.

## Required evidence

Record tested pairs, browser, focus outcomes and any untested technology.

## Failure conditions and limits

Reject color-only decisions, unreachable controls and broken Escape. A contrast test alone cannot establish conformance.
