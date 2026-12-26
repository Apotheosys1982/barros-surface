# BARROS Surface v0.1.0 · Verification

**December 26, 2026** · [Live evaluation](https://barros-surface.netlify.app/) · [Results and served hashes](BLACKBOX.json) · [Recovery](RECOVERY.md)

Chrome exercised the public deployment and a local build. Layout checks covered 320, 360, 390, 650, 768, 1024, 1081 and 1440 CSS pixels. Capture checks wait for the briefing artwork to decode. Physical iPhone and screen-reader acceptance remain open.

Both themes passed nine specified contrast pairs each. The lowest measured ratio was 5.50 in light mode and 6.93 in dark mode. These measurements cover the tested token pairs. They do not certify the accessibility of an entire application.

The gallery exercised navigation, keyboard search, blocked approval, contextual assistance, correction, cancellation, explicit confirmation, two local receipts and reset on reload. The ten agent procedures passed specification validation. Consumer-specific execution remains a separate qualification.

## Reconstruction

From repository root, use `npm ci --ignore-scripts` and `npm run build`. With Chrome installed, run `DEMO_URL=https://barros-surface.netlify.app npm test`. Tests use fictional records. Clean local checkouts reused the npm cache. A cold installation requires registry access.

Compared all 6 served files to the build after removing the Netlify hosting comment from HTML. Checked response policy separately and required 404 for five restricted paths. Release assets carry the final source identity. The runtime checkpoint in the receipt predates test capture and documentation updates.
