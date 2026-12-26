# Surface v0.1.0 · Presentation contract

The public source of truth is this release’s [four-file manifest](manifest.json). The accepted ClaimsForge checkpoint d4fb40659e02196f98564fb299875d7248156191 implements the RealtyForge visual direction. Surface extracts the common controls. ClaimsForge v0.6.0 includes a verified snapshot so that a Surface outage cannot interrupt local review. No shared identity, model, router, business registry, approval service or database is required.

## Use the foundation

For plain HTML or a native adapter, start with [tokens.css](src/tokens.css). Semantic foregrounds pair with surfaces and switch with `data-mode="dark"` on the document root. [Workspace](src/workspace.css) and [pattern](src/patterns.css) styles are global for a dedicated document. Scope them before embedding in another application. Keep product CSS last. Importing [components.jsx](src/components.jsx) brings in all three sheets. The adapter expects a JSX bundler, React 19 and Lucide React. No npm publication is required.

Inter is the gallery typeface with a system fallback. Use 15 px body text, tabular figures, 44 px standard controls, an 8 px control radius and 14 px panels. Lucide line icons normally use 20 px and 1.75 stroke. Keep text or an accessible name on every action. A 232 px desktop rail collapses to icons or gives way to a menu at 1080 px. Multi-panel views stack at 860 px. Reduce spacing at 650 px. See the CSS for the exact fluid values.

## Component contracts

| Pattern | Inputs | Responsibility |
| --- | --- | --- |
| WorkspaceShell, Navigation | Brand, environment, route labels and icons, selection and callbacks | Host supplies current route, toolbar, responsive menu and focus target. |
| SearchResults | Labeled query, authorized matches and selected ID handler | Host filters the visible records and handles the empty state. Ctrl or Command + K opens search. |
| Briefing, Metrics | Labeled values, description, linked action | Show observed values. Never render a missing observation as a zero. |
| Panel, Status | Title, content, action and semantic text | Color reinforces the textual state. Use warn for review and alt for secondary differences. |
| RecordTable | Three labels, stable row IDs, display fields and status | Each row is a keyboard-operable selection button. For complex data grids use a native table. Queue membership and ordering belong to the caller. |
| EvidencePanel | Document and review slots | The consumer supplies original evidence, page controls, uncertainty and validation. |
| AssistantPanel | Question callback, answer snapshots, links and suggested questions | Provides a composer and log. The consumer resolves each request and controls evidence access. |
| ActivityLog, Receipt | Events with tone and detail, record, outcome, time and selection callback | Show completed steps only after observed results. A proposal is never a receipt. |
| Modal, Confirmation | Title, dismiss callback, explicit confirmation and busy state | Dismissal cancels. Recheck scope, identity and revision in the application before effects. |

### Reusable example

```jsx
import { Briefing, Status } from "./surface/components.jsx";

export function ReviewSummary({ records, openQueue }) {
  const open = records.filter(r => r.needsReview);
  return <Briefing title="Review briefing" description="Current workspace"
    values={[["Records", records.length], ["Open", open.length]]}
    action="Review queue" onAction={openQueue} />;
}
export const Hold = () => <Status tone="warn">Review required</Status>;
```

The [executable example](gallery/index.jsx) consumes all fourteen exports. The first record has a local quantity mismatch. The gallery checks the correction before enabling confirmation, appends a local event on approval and derives the receipt count from that array. On reload the synthetic state disappears. Selecting evidence in the assistant navigates to a record. The deterministic reply handles a request to explain the selected record or count receipts. Unknown questions get guidance, and attempted writes are denied. The gallery has no document intake or private service access. Use [ClaimsForge](https://barros-claimsforge.netlify.app/) for OCR.

## Accessibility and domain artwork

Use a named dialog with keyboard dismissal, predictable focus, visible focus rings, textual statuses and meaningful row labels. Check actual navigation, zoom and reading order. Test normal text at 4.5:1 or higher, large text and essential visual indicators at 3:1 or higher. Do not infer screen-reader or device acceptance from the color script. See the [accessibility procedure](skills/barros-surface-accessibility/SKILL.md).

Provide a rights-cleared decorative background through `--brief-art: url(./illustration.webp)`. Keep the text area quiet, the subject toward the right and the illustration legible under the mobile fade. Use relevant subject matter for each domain. No buttons, private records, metrics or instructions belong in the image. The port engraving illustrates operations in the gallery and ClaimsForge.
