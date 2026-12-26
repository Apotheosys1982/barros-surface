import React, { useEffect, useRef, useId } from "react";
import "./tokens.css";
import "./workspace.css";
export function Panel({ title, action, children, className = "" }) {
  return (
    <section className={"panel " + className}>
      {title && (
        <div className="row">
          <h2>{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
export function Status({ tone = "", children }) {
  return <span className={"status " + tone}>{children}</span>;
}
export function Metrics({ values }) {
  return (
    <dl className="metrics">
      {values.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Modal({ title, onClose, children, kind = "", closeIcon }) {
  const ref = useRef(null),
    id = useId();
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    el.querySelector("input")?.focus();
    return () => el.close();
  }, []);
  return (
    <dialog
      className={kind}
      aria-labelledby={id}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-body">
        <div className="row">
          <h2 id={id}>{title}</h2>
          <button className="icon" aria-label="Close" onClick={onClose}>
            {closeIcon || "×"}
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function Navigation({ links, current, onSelect, compact }) {
  return (
    <nav aria-label="Workspace">
      {links.map(([name, Icon, hint]) => (
        <button
          key={name}
          aria-label={name}
          title={compact ? name : undefined}
          aria-current={name === current ? "page" : undefined}
          onClick={() => onSelect(name)}
        >
          <Icon />
          {!compact && (
            <>
              {name}
              {hint && <small>{hint}</small>}
            </>
          )}
        </button>
      ))}
    </nav>
  );
}

import "./patterns.css";
import {
  ChevronRight,
  ArrowRight,
  Circle,
  CheckCircle2,
  TriangleAlert,
  X,
  Send,
  PanelLeft,
  Menu,
  Search,
} from "lucide-react";
export function WorkspaceShell({
  name,
  logo,
  links,
  selected,
  go,
  compact,
  collapse,
  environment,
  environmentIcon,
  menu,
  find,
  placeholder,
  tools,
  children,
}) {
  return (
    <div className={"shell" + (compact ? " compact" : "")}>
      <aside>
        <div className="brand">
          {logo}
          <span>{name}</span>
        </div>
        <Navigation
          links={links}
          current={selected}
          onSelect={go}
          compact={compact}
        />
        <div className="side-end">
          {environmentIcon}
          <span>{environment}</span>
          <button
            className="icon"
            aria-label={compact ? "Expand navigation" : "Collapse navigation"}
            onClick={() => collapse(!compact)}
          >
            <PanelLeft />
          </button>
        </div>
      </aside>
      <header>
        <button
          className="icon menu"
          aria-label="Open navigation"
          onClick={() => menu()}
        >
          <Menu />
        </button>
        <strong className="small-brand">{name}</strong>
        <button className="search" aria-label="Search workspace" onClick={find}>
          <Search />
          <span>{placeholder}</span>
          <kbd>⌘ K</kbd>
        </button>
        {tools}
      </header>
      {children}
    </div>
  );
}
export function Briefing({ title, description, values, action, onAction }) {
  return (
    <section className="brief">
      <h2>{title}</h2>
      <p>{description}</p>
      <Metrics values={values} />
      <button className="primary" onClick={onAction}>
        {action}
        <ArrowRight />
      </button>
    </section>
  );
}
export function RecordTable({
  columns,
  rows,
  onSelect,
  empty = "No records.",
}) {
  return rows.length ? (
    <>
      <div className="order-row labels">
        {columns.map((k) => (
          <span key={k}>{k}</span>
        ))}
      </div>
      {rows.map(({ id, primary, secondary, status }) => (
        <button className="order-row" key={id} onClick={() => onSelect(id)}>
          <strong>{primary}</strong>
          <span>{secondary}</span>
          {status}
          <ChevronRight />
        </button>
      ))}
    </>
  ) : (
    <p>{empty}</p>
  );
}
export function EvidencePanel({ title, document, review }) {
  return (
    <Panel title={title}>
      <div className="evidence-grid">
        {document}
        {review}
      </div>
    </Panel>
  );
}
export function SearchResults({
  label,
  placeholder,
  query,
  search,
  results,
  open,
  empty,
}) {
  return (
    <>
      <input
        autoFocus
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={query}
        onChange={(e) => search(e.target.value)}
      />
      {results.length === 0 && <p>{empty}</p>}
      {results.map(({ id, primary, secondary }) => (
        <button className="record" key={id} onClick={() => open(id)}>
          <strong>{primary}</strong>
          <span>{secondary}</span>
          <ChevronRight />
        </button>
      ))}
    </>
  );
}
export function Receipt({ record, result, time, open }) {
  return (
    <button className="record" onClick={open}>
      <strong>{record}</strong>
      <span>{result}</span>
      <small>{time}</small>
      <ChevronRight />
    </button>
  );
}
export function Confirmation({
  title,
  onCancel,
  onConfirm,
  busy,
  confirmLabel,
  children,
}) {
  return (
    <Modal title={title} onClose={onCancel} closeIcon={<X />}>
      {children}
      <div className="actions">
        <button onClick={onCancel}>Cancel</button>
        <button className="primary" disabled={busy} onClick={onConfirm}>
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
export function ActivityLog({ title, events }) {
  return (
    <Panel title={title}>
      <ol className="events" aria-live="polite">
        {events.map(([name, info, tone], i) => (
          <li key={i}>
            {tone === "waiting" ? (
              <Circle />
            ) : tone === "warn" ? (
              <TriangleAlert />
            ) : (
              <CheckCircle2 />
            )}
            <div>
              <strong>{name}</strong>
              {info && <small>{info}</small>}
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

export function AssistantPanel({
  description,
  conversation,
  suggestions,
  placeholder,
  onAsk,
  links,
}) {
  const [question, write] = React.useState("");
  const bottom = useRef(null);
  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "nearest" });
  }, [conversation]);
  function respond(value) {
    if (value.trim()) {
      onAsk(value.trim());
      write("");
    }
  }
  return (
    <>
      <p>{description}</p>
      <div className="chat" role="log" aria-label="Replies">
        {conversation.map((item, i) => (
          <div key={i}>
            <strong>{item.question}</strong>
            <p>{item.body}</p>
            {links?.(item)}
          </div>
        ))}
        <span ref={bottom} />
      </div>
      <div className="suggestions">
        {suggestions.map((q) => (
          <button key={q} onClick={() => respond(q)}>
            {q}
          </button>
        ))}
      </div>
      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault();
          respond(question);
        }}
      >
        <input
          aria-label="Question"
          autoComplete="off"
          maxLength={180}
          placeholder={placeholder}
          value={question}
          onChange={(e) => write(e.target.value)}
        />
        <button
          className="primary"
          aria-label="Ask"
          disabled={!question.trim()}
        >
          <Send />
        </button>
      </form>
    </>
  );
}
