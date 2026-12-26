import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Layers,
  LayoutGrid,
  Palette,
  ClipboardCheck,
  History,
  Sun,
  Moon,
  Sparkles,
  X,
  Box,
  ArrowRight,
} from "lucide-react";
import {
  WorkspaceShell,
  Navigation,
  Panel,
  Metrics,
  Status,
  Modal,
  RecordTable,
  Briefing,
  SearchResults,
  EvidencePanel,
  Receipt,
  ActivityLog,
  Confirmation,
  AssistantPanel,
} from "../src/components.jsx";
import "./gallery.css";
const links = [
  ["Overview", LayoutGrid],
  ["Foundations", Palette],
  ["Review queue", ClipboardCheck],
  ["Receipts", History],
];
const components = [
  ["Navigation", "Shell and search", "Overview"],
  ["Review", "Evidence panel", "Review queue"],
  ["Activity", "Decision history", "Receipts"],
];
const examples = [
  ["RF-01", "Packing list", 10, 100],
  ["RF-02", "Delivery slip", 8, 8],
  ["RF-03", "Order form", 12, 12],
];
const ids = examples.map((r) => r[0]);
const index = links
  .map(([id]) => ({ id, primary: id, secondary: "Gallery" }))
  .concat(examples.map(([id, secondary]) => ({ id, primary: id, secondary })));
function Gallery() {
  const [view, set] = useState("Overview"),
    [overlay, show] = useState(""),
    [compact, collapse] = useState(false),
    [dark, theme] = useState(false),
    [query, search] = useState(""),
    [events, record] = useState([]),
    [id, select] = useState(ids[0]),
    [chat, update] = useState([]);
  const go = (target) => {
    show("");
    if (ids.includes(target)) {
      select(target);
      target = "Review queue";
    }
    set(target);
    window.scrollTo(0, 0);
    requestAnimationFrame(() =>
      document.querySelector("h1").focus({ preventScroll: true }),
    );
  };
  const find = () => {
    search("");
    show("Search gallery");
  };
  useEffect(() => {
    document.documentElement.dataset.mode = dark ? "dark" : "light";
  }, [dark]);
  useEffect(() => {
    function key(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (overlay !== "Confirm") find();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [overlay]);
  const approved = (key) =>
    events.some((e) => e.id === key && e.action === "Approved");
  const fixed = (key) =>
    events.some((e) => e.id === key && e.action === "Corrected");
  const [, title, source, entry] = examples.find((x) => x[0] === id);
  const proposed = fixed(id) ? source : entry;
  const pending = source !== proposed;
  function commit(action) {
    if (
      approved(id) ||
      (pending ? action !== "Corrected" : action !== "Approved")
    )
      return;
    record([...events, { id, action, time: new Date().toLocaleTimeString() }]);
    show("");
  }
  const queue = examples.map(([key, name, original, value]) => ({
    id: key,
    primary: key,
    secondary: name,
    status:
      original !== value && !fixed(key) ? (
        <Status tone="warn">Check</Status>
      ) : (
        <Status>{approved(key) ? "Approved" : "Ready"}</Status>
      ),
  }));
  function ask(question) {
    const body = /approve|cancel|correct|change|send|delete/i.test(question)
      ? "Read only. Use the review controls to change this example."
      : /record|selected|quantity|difference/i.test(question)
        ? id +
          " · " +
          title +
          ". Source " +
          source +
          ", entry " +
          proposed +
          ". " +
          (pending
            ? "Resolve the difference before approval."
            : approved(id)
              ? "Approved locally."
              : "Ready for review.")
        : /receipt|activity/i.test(question)
          ? events.length +
            " local decisions. Open Receipts for the recorded actions."
          : "Ask about the selected record or receipt count.";
    update([...chat.slice(-9), { question, body, id }]);
  }
  return (
    <WorkspaceShell
      name="Surface"
      logo={<Layers />}
      environment="Gallery · v0.1.0"
      environmentIcon={<Box />}
      {...{ links, compact, collapse, go, find }}
      selected={view}
      menu={() => show("Navigation")}
      placeholder="Search components and examples…"
      tools={
        <>
          <button
            aria-label="Ask assistant"
            onClick={() => show("Gallery assistant")}
          >
            <Sparkles />
            <span>Ask assistant</span>
          </button>
          <button
            className="primary upload"
            aria-label="Toggle theme"
            onClick={() => theme(!dark)}
          >
            {dark ? <Sun /> : <Moon />}
            <span>{dark ? "Light" : "Dark"} mode</span>
          </button>
        </>
      }
    >
      <main>
        <h1 tabIndex={-1}>
          {view === "Overview" ? "Component gallery" : view}
        </h1>
        <div className="gallery">
          {view === "Overview" && (
            <>
              <Briefing
                title="Review workspace"
                description="Try a decision with synthetic records."
                values={[
                  ["Records", 3],
                  ["Open", ids.filter((k) => !approved(k)).length],
                  ["Approved", ids.filter(approved).length],
                ]}
                action="Explore review"
                onAction={() => go("Review queue")}
              />
              <div className="split">
                <Panel
                  title="Workspace patterns"
                  action={
                    <button className="link" onClick={() => go("Foundations")}>
                      Tokens <ArrowRight />
                    </button>
                  }
                >
                  <RecordTable
                    columns={["Pattern", "Component", "Try"]}
                    rows={components.map(([primary, secondary, target], i) => ({
                      id: target,
                      primary,
                      secondary,
                      status: (
                        <Status tone={i === 1 ? "warn" : i === 2 ? "alt" : ""}>
                          {["Search", "Inspect", "History"][i]}
                        </Status>
                      ),
                    }))}
                    onSelect={(k) => (k === "Overview" ? find() : go(k))}
                  />
                </Panel>
                <Panel title="Selected example">
                  <h3>
                    {id} · {title}
                  </h3>
                  <Metrics
                    values={[
                      ["Source", source],
                      ["Proposed", proposed],
                      ["Difference", Math.abs(source - proposed)],
                    ]}
                  />
                  <button className="primary" onClick={() => go(id)}>
                    View evidence <ArrowRight />
                  </button>
                </Panel>
              </div>
            </>
          )}
          {view === "Foundations" && (
            <Panel title="Semantic colors">
              <p>Switch themes to compare the same controls and roles.</p>
              <div className="palette">
                {[
                  "Action",
                  "Text",
                  "Selected",
                  "Canvas",
                  "Review",
                  "Paper",
                ].map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </div>
              <h3>Typography and spacing</h3>
              <p>
                Inter pairs compact headings with tabular figures. The shell
                uses a 232 px navigation rail and a 76 px toolbar at desktop
                size.
              </p>
              <div className="actions">
                <Status>Ready</Status>
                <Status tone="warn">Review</Status>
                <Status tone="alt">Changed</Status>
                <button disabled>Unavailable</button>
                <button className="primary" onClick={() => go("Review queue")}>
                  Inspect a record
                </button>
              </div>
            </Panel>
          )}
          {view === "Review queue" && (
            <>
              <div className="split">
                <Panel title="Example records">
                  <RecordTable
                    columns={["Record", "Source", "State"]}
                    rows={queue}
                    onSelect={go}
                  />
                </Panel>
                <ActivityLog
                  title={id + " · Activity"}
                  events={[
                    [title, "Synthetic example"],
                    ...events
                      .filter((e) => e.id === id)
                      .map((e) => [e.action, e.time]),
                    ...(approved(id)
                      ? []
                      : [
                          [
                            pending
                              ? "Quantity mismatch"
                              : "Awaiting confirmation",
                            "No external action",
                            pending ? "warn" : "waiting",
                          ],
                        ]),
                  ]}
                />
              </div>
              <EvidencePanel
                title="Source and proposal"
                document={
                  <pre>
                    {title +
                      " · " +
                      id +
                      "\nSource quantity " +
                      source +
                      "\nProposed quantity " +
                      proposed}
                  </pre>
                }
                review={
                  <div>
                    <p>
                      {pending
                        ? "Correct the example before approval."
                        : approved(id)
                          ? "Approved in this tab only."
                          : "A separate confirmation is required."}
                    </p>
                    {!approved(id) && (
                      <button
                        className="primary"
                        onClick={() =>
                          pending ? commit("Corrected") : show("Confirm")
                        }
                      >
                        {pending ? "Use source quantity" : "Review approval"}
                      </button>
                    )}
                  </div>
                }
              />
            </>
          )}
          {view === "Receipts" && (
            <Panel title="Local decisions">
              {events.length === 0 ? (
                <p>
                  No actions recorded. Open Review queue to try a correction or
                  approval.
                </p>
              ) : (
                events.map((e, i) => (
                  <Receipt
                    key={i}
                    record={e.id}
                    result={e.action}
                    time={e.time}
                    open={() => go(e.id)}
                  />
                ))
              )}
            </Panel>
          )}
        </div>
        <footer>
          <span>BARROS Surface · Temporary examples · Reload to reset</span>
          <a href="https://github.com/Apotheosys1982/barros-surface">GitHub</a>
          <a href="https://barros-claimsforge.netlify.app/">ClaimsForge</a>
          <a href="/notices.txt">Notices</a>
        </footer>
      </main>
      {overlay === "Confirm" ? (
        <Confirmation
          title="Confirm example approval"
          onCancel={() => show("")}
          confirmLabel="Confirm approval"
          onConfirm={() => commit("Approved")}
        >
          <p>
            {id} · {proposed} units. This creates a temporary receipt only.
          </p>
        </Confirmation>
      ) : (
        overlay && (
          <Modal
            title={overlay}
            onClose={() => show("")}
            kind={overlay === "Gallery assistant" ? "drawer" : ""}
            closeIcon={<X />}
          >
            {overlay === "Navigation" && (
              <Navigation links={links} current={view} onSelect={go} />
            )}
            {overlay === "Search gallery" && (
              <SearchResults
                label="Search"
                placeholder="Find a view or example"
                query={query}
                search={search}
                results={index.filter((r) =>
                  (r.primary + " " + r.secondary)
                    .toLowerCase()
                    .includes(query.trim().toLowerCase()),
                )}
                open={go}
                empty="No matching example."
              />
            )}
            {overlay === "Gallery assistant" && (
              <AssistantPanel
                description="Local, read-only example. Each reply reflects the state when asked."
                conversation={chat}
                suggestions={["Explain selected record", "Count receipts"]}
                placeholder="Ask about this example"
                onAsk={ask}
                links={(item) => (
                  <button className="link" onClick={() => go(item.id)}>
                    View {item.id}
                  </button>
                )}
              />
            )}
          </Modal>
        )
      )}
    </WorkspaceShell>
  );
}
createRoot(document.getElementById("root")).render(<Gallery />);
