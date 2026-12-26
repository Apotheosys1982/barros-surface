---
name: barros-surface-recovery
description: Release and independently reconstruct a Surface-based candidate.
---

# Release and independently reconstruct a Surface-based candidate

## Prerequisites

Confirm the exact approval scope, prior tags, dependency licenses and clean source inventory. Use the [Surface v0.1.0 contract](https://github.com/Apotheosys1982/barros-surface/blob/v0.1.0/ARCHITECTURE.md) or the corresponding contract for the consumer’s approved version.

## Procedure

Install with the lockfile in an isolated checkout. Verify the manifest and build. Run local and live tests. Retrieve the tagged tree, tarball, bundle and checksums without credentials. Compare every source digest and deployed asset, keeping host transforms explicit.

## Required evidence

Record both Git identities, asset digests, cache use, rollback reference and outstanding acceptance items.

## Failure conditions and limits

Stop on source drift, unexpected uploads, missing notices or a failed behavioral gate. Never publish private logs.
