import {useEffect, useRef, useState} from "react";
import {chatConfig, profile} from "../portfolio.js";
import Icon from "./Icon.jsx";
import "./ChatWidget.css";

const STORAGE_KEY = "rw-chat-history";
const GREETING = {
  role: "assistant",
  content: `Hi! I'm ${profile.shortName}'s AI assistant. Ask me about his experience, projects, publications or fit for your role.`,
  greeting: true
};

/** Reads the NDJSON stream from /api/chat, calling onEvent per line. */
async function streamChat(messages, onEvent, signal) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({messages}),
    signal
  });
  if (!res.ok || !res.body) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "The assistant is unavailable right now.");
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = "";
  for (;;) {
    const {value, done} = await reader.read();
    if (done) break;
    buf += decoder.decode(value, {stream: true});
    let i;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i).trim();
      buf = buf.slice(i + 1);
      if (line) onEvent(JSON.parse(line));
    }
  }
}

function linkify(text) {
  return text.split(/(https?:\/\/[^\s)]+)/g).map((part, i) =>
    /^https?:\/\//.test(part)
      ? <a key={i} href={part} target="_blank" rel="noreferrer">{part.replace(/^https?:\/\//, "")}</a>
      : part
  );
}

export default function ChatWidget({open, setOpen}) {
  const [messages, setMessages] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || [GREETING]; } catch { return [GREETING]; }
  });
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [usage, setUsage] = useState(null);
  const [blocked, setBlocked] = useState(false);
  const listRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages)); }, [messages]);
  useEffect(() => { listRef.current?.scrollTo({top: listRef.current.scrollHeight}); }, [messages, open]);
  useEffect(() => () => abortRef.current?.abort(), []);
  // The hero carries its own "Ask the assistant" button, so the floating one waits until the work index is passed.
  const [heroInView, setHeroInView] = useState(true);
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) { setHeroInView(false); return; }
    const io = new IntersectionObserver(([e]) => setHeroInView(e.isIntersecting), {rootMargin: "0px 0px -20% 0px"});
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  async function ask(text) {
    const q = text.trim();
    if (!q || busy || blocked) return;
    const history = [...messages, {role: "user", content: q}];
    setMessages([...history, {role: "assistant", content: ""}]);
    setInput("");
    setBusy(true);
    const appendToLast = chunk => setMessages(m => {
      const copy = m.slice();
      const last = copy[copy.length - 1];
      copy[copy.length - 1] = {...last, content: last.content + chunk};
      return copy;
    });
    abortRef.current = new AbortController();
    try {
      // The greeting is UI-only; the API expects the conversation to start with the visitor.
      const payload = history.filter(m => !m.greeting && m.content).map(({role, content}) => ({role, content}));
      await streamChat(payload, ev => {
        if (ev.type === "text") appendToLast(ev.text);
        else if (ev.type === "done") setUsage({spent: ev.spentUsd, cap: ev.capUsd});
        else if (ev.type === "error") {
          appendToLast(ev.message);
          if (ev.code === "user_cap" || ev.code === "ip_cap") setBlocked(true);
        }
      }, abortRef.current.signal);
    } catch (e) {
      if (e.name !== "AbortError") appendToLast(e.message || "The assistant could not answer. Check your connection and try again, or email Rohan.");
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    abortRef.current?.abort();
    setMessages([GREETING]);
  }

  return (
    <>
      <button type="button" className={`chat-fab${open || heroInView ? " hidden" : ""}`} onClick={() => setOpen(true)} aria-label="Open AI assistant">
        <Icon name="chat" size={18} /> Ask about Rohan
      </button>
      {open && (
        <div className="chat-panel" role="dialog" aria-label={`Chat with ${profile.shortName}'s AI assistant`}>
          <header className="chat-head">
            <button type="button" className="chat-head-btn" onClick={reset} aria-label="Start a new conversation">New</button>
            <div className="chat-head-id">
              <strong>Ask about {profile.shortName}</strong>
              <span>Answers from this portfolio</span>
            </div>
            <button type="button" className="chat-head-btn chat-done" onClick={() => setOpen(false)} aria-label="Close chat">Close</button>
          </header>
          <div className="chat-list" ref={listRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role}`}>
                {m.content ? linkify(m.content) : <span className="typing"><i /><i /><i /></span>}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="chat-suggestions">
                {chatConfig.suggestedQuestions.map(q => (
                  <button type="button" key={q} onClick={() => ask(q)}>{q}</button>
                ))}
              </div>
            )}
          </div>
          <form className="chat-form" onSubmit={e => { e.preventDefault(); ask(input); }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={blocked ? "Limit reached. Please email Rohan." : "Ask a question…"}
              maxLength={1500}
              disabled={busy || blocked}
              aria-label="Your question"
            />
            <button type="submit" className="chat-send" disabled={busy || blocked || !input.trim()} aria-busy={busy}>Send</button>
          </form>
          <p className="chat-foot">
            AI answers can be imperfect; confirm details with Rohan.
            {usage && <span className="chat-usage">Used ${usage.spent.toFixed(2)} of ${usage.cap.toFixed(2)}</span>}
          </p>
        </div>
      )}
    </>
  );
}
