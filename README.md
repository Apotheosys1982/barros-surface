# BARROS Surface

[![v0.1.0](docs/badges/version.svg)](https://github.com/Apotheosys1982/barros-surface/releases/tag/v0.1.0)
[![Live gallery](docs/badges/demo.svg)](https://barros-surface.netlify.app/)
[![Light and dark](docs/badges/themes.svg)](src/tokens.css)
[![10 engineering skills](docs/badges/skills.svg)](AGENTS.md)

**The presentation standard for BARROS professional applications.** Share navigation, typography and review controls while each application keeps its own records, intelligence and authority.

**[Open the component gallery](https://barros-surface.netlify.app/)** · [Try ClaimsForge](https://barros-claimsforge.netlify.app/) · [Read the contract](ARCHITECTURE.md) · [Explore the eight product workspaces](ADOPTION.md)

![Surface gallery with navigation, a briefing, workspace patterns and selected evidence](docs/screenshots/desktop.png)

## Try the decision boundary

Open **Explore review**. The first packing list shows 10 units beside a proposed 100. Use the source quantity, cancel approval and inspect **Receipts**. Return to the example and confirm. Only the confirmed decision adds an approval receipt. Try asking the assistant to approve the example and check that the count stays unchanged.

These synthetic examples run in one tab. Reloading clears the decisions. See the [evidence view](docs/screenshots/review.png), [mobile layout](docs/screenshots/mobile.png) and [dark foundations](docs/screenshots/dark.png).

## Choose a starting point

- Use the [CSS tokens](src/tokens.css) to keep an application’s existing framework.
- Use [14 React components](src/components.jsx) for a dedicated workspace. The [gallery source](gallery/index.jsx) demonstrates selection, keyboard search, evidence inspection and distinct approval and receipt states.
- Start an implementation or migration with [the engineering procedures](AGENTS.md). RealtyForge is the structural reference. ClaimsForge v0.6.0 is the first qualified consumer.

## Run locally

With Node 22 and npm 10, from the tagged checkout run

```sh
npm ci --ignore-scripts
npm run build
npm start
```

Open [127.0.0.1:4186](http://127.0.0.1:4186). Run `npm test` in another shell with Chrome available. Stop the server with Control+C.

[Verification](BLACKBOX.md) · [Recovery](RECOVERY.md) · [Changelog](CHANGELOG.md) · [Evaluation license](LICENSE) · [Notices](NOTICE.md)

## Public presentation

[Open Surface](https://barros-surface.netlify.app/) · [Install identity and release notes](presentation/RELEASE.md)

[![Public preview for Surface](presentation/files/barros-card-871b4c82e1.jpg)](https://barros-surface.netlify.app/)

[Five release checks and portfolio galleries](PRESENTATION.md)
