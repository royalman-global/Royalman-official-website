import React, { useEffect, useRef, useState } from "react";
import { HiX, HiPaperAirplane } from "react-icons/hi";
import { products } from "../../Data/products";
import { WHATSAPP_LINK } from "../../Data/contact";

// Ready answers from this website's own data, shown at once without asking the assistant.
const quick = {
  "Website prices": "One-page website ₦35,000. Website, email, Google Maps and WhatsApp ₦55,000. School website ₦150,000. Online stores and apps: we give you a quote.",
  "SEO prices": "SEO setup ₦20,000. Monthly SEO ₦10,000 a month. Google Maps listing ₦8,000.",
  "Download our apps": products.map((p) => `${p.name}: ${p.download.url}`).join("\n"),
};

const token = () => {
  let t = localStorage.getItem("chat-token");
  if (!t) {
    t = Array.from(crypto.getRandomValues(new Uint8Array(24)), (b) => b.toString(16).padStart(2, "0")).join("");
    localStorage.setItem("chat-token", t);
  }
  return t;
};

const call = async (route, body) => {
  const res = await fetch(`/api/chat${route}`, {
    method: body ? "POST" : "GET",
    headers: { "x-chat-token": token(), ...(body ? { "content-type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "something went wrong");
  return data;
};

const linkify = (text) => text.split(/((?:https?:\/\/|royalmancloud\.com)[^\s]*[^\s.,)])/g).map((part, i) =>
  i % 2 ? <a key={i} href={part.startsWith("http") ? part : `https://${part}`} target="_blank" rel="noreferrer" className="break-all underline">{part}</a> : part);

const Bubble = ({ mine, children }) => (
  <div className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 leading-6 ${mine ? "ml-auto bg-brandTwo text-white" : "bg-paper"}`}>{children}</div>
);

const ChatPanel = ({ onClose }) => {
  const [server, setServer] = useState([]);
  const [local, setLocal] = useState([]);
  const [text, setText] = useState("");
  const [pending, setPending] = useState("");
  const [error, setError] = useState("");
  const [human, setHuman] = useState(false);
  const [person, setPerson] = useState({ name: "", contact: "" });
  const end = useRef(null);
  const busy = useRef(false);

  // Fetch once, then keep checking so replies from the team appear.
  useEffect(() => {
    const load = () => !busy.current && !document.hidden && call("").then((d) => setServer(d.messages)).catch(() => {});
    load();
    const timer = setInterval(load, 6000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [server, local, pending, error, human]);

  const send = async (route, body, shown) => {
    busy.current = true;
    setError("");
    setPending(shown);
    try {
      setServer((await call(route, body)).messages);
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    } finally {
      busy.current = false;
      setPending("");
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const body = text.trim();
    if (!body || pending) return;
    setText("");
    if (!(await send("/messages", { body, page: window.location.pathname }, body))) setText(body);
  };

  const askPerson = async (e) => {
    e.preventDefault();
    if (await send("/human", person, "Please connect me to a person.")) setHuman(false);
  };

  const field = "w-full rounded-full border border-line px-4 py-2.5";

  return (
    <div role="dialog" aria-label="Chat with us" className="fixed inset-x-3 bottom-3 z-40 flex h-[75vh] max-h-[36rem] flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-2xl sm:left-auto sm:w-96">
      <div className="flex items-center justify-between bg-brandTwo px-5 py-4 text-white">
        <div>
          <p className="font-display text-lg font-bold">Ada from Royalman</p>
          <p className="text-sm text-white/75">AI assistant. A person can take over.</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close chat" className="p-1 text-2xl"><HiX /></button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
        <Bubble>Hello! Ask me about websites, SEO, domains, hosting or our apps.</Bubble>
        <div className="flex flex-wrap gap-2">
          {Object.keys(quick).map((q) => (
            <button key={q} type="button" onClick={() => setLocal((l) => [...l, q])} className="rounded-full border border-brandTwo px-3 py-1.5 text-sm font-semibold text-brandTwo hover:bg-brandTwo hover:text-white">{q}</button>
          ))}
        </div>
        {local.map((q, i) => (
          <React.Fragment key={i}>
            <Bubble mine>{q}</Bubble>
            <Bubble>{linkify(quick[q])}</Bubble>
          </React.Fragment>
        ))}
        {server.map((m) => <Bubble key={m.id} mine={m.role === "customer"}>{m.role === "staff" && <strong className="block text-sm">{m.author}</strong>}{linkify(m.body)}</Bubble>)}
        {pending && <><Bubble mine>{pending}</Bubble><Bubble>Typing…</Bubble></>}
        {error && <p role="alert" className="text-sm text-red-700">{error}. You can <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="underline">message us on WhatsApp</a> instead.</p>}
        {human && (
          <form onSubmit={askPerson} className="space-y-2 rounded-2xl border border-line p-3">
            <input required minLength={2} maxLength={80} placeholder="Your name" aria-label="Your name" className={field} value={person.name} onChange={(e) => setPerson({ ...person, name: e.target.value })} />
            <input required minLength={5} maxLength={120} placeholder="WhatsApp number or email" aria-label="WhatsApp number or email" className={field} value={person.contact} onChange={(e) => setPerson({ ...person, contact: e.target.value })} />
            <button type="submit" className="btn-main w-full !py-2">Send to the team</button>
          </form>
        )}
        <div ref={end} />
      </div>

      <div className="border-t border-line p-3">
        <form onSubmit={submit} className="flex gap-2">
          <input value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} placeholder="Type your question" aria-label="Type your question" className={field} />
          <button type="submit" aria-label="Send" disabled={!!pending} className="rounded-full bg-brandOne px-4 text-xl disabled:opacity-50"><HiPaperAirplane className="rotate-90" /></button>
        </form>
        <div className="mt-2 flex justify-between text-sm">
          <button type="button" onClick={() => setHuman(!human)} className="link">Talk to a person</button>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="link">WhatsApp</a>
        </div>
      </div>
    </div>
  );
};

export default ChatPanel;
