import { useState, useEffect } from "react";
import { ArrowUpRight, Copy, Send } from "lucide-react";
import { PERSONAL_INFO as me } from "./data/portfolioData";
export function Activity() {
  const [repos, set] = useState<
    { name: string; html_url: string; pushed_at: string }[]
  >([]);
  useEffect(() => {
    const c = new AbortController();
    fetch(
      "https://api.github.com/users/Abdullahjaved15/repos?sort=pushed&per_page=100",
      { signal: c.signal },
    )
      .then((r) => r.json())
      .then((a) => {
        const publicWork = ["Queue-and-Appointment-Management", "Expiry-Warranty-Tracker", "GlobalMart-E-commerce"];
        if (Array.isArray(a)) set(a.filter(r => publicWork.includes(r.name)));
      })
      .catch(() => {});
    return () => c.abort();
  }, []);
  return (
    <article className="activity">
      <a href={me.github}>
        GitHub activity & contributions <ArrowUpRight />
      </a>
      {repos.map((r) => (
        <a key={r.name} className="result" href={r.html_url}>
          {r.name}
          <small>Updated {r.pushed_at?.slice(0, 10)}</small>
        </a>
      ))}
    </article>
  );
}
export function Contact() {
  const [status, set] = useState("");
  const [copied, copy] = useState("");
  return (
    <section id="contact" className="bio">
      <div>
        <div className="label">Contact</div>
        <h2>Let’s talk</h2>
        <p>
          Have a project in mind or a role to discuss? Tell me what you’re
          working on.
        </p>
        <a href={"mailto:" + me.email}>{me.email}</a>{" "}
        <button
          aria-label="Copy email"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(me.email);
              copy("Copied");
            } catch {
              copy("Please select the email manually");
            }
          }}
        >
          {copied || <Copy />}
        </button>
        <p>
          <a href={"tel:" + me.phone}>{me.phone}</a>
        </p>
        <div className="buttons">
          <a href={me.whatsapp}>WhatsApp ↗</a>
          <a href={me.linkedin}>LinkedIn ↗</a>
          <a href={me.github}>GitHub ↗</a>
        </div>
      </div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const f = e.currentTarget,
            data = new FormData(f);
          if (data.get("botcheck") || status === "Sending…") return;
          data.set("access_key", "9509af40-9f5f-4609-89ff-69b0c0a8a8d7");
          data.set("subject", "Portfolio inquiry · " + data.get("topic"));
          set("Sending…");
          try {
            const r = await fetch("https://api.web3forms.com/submit", {
              method: "POST",
              body: data,
            });
            if (!r.ok || !(await r.json()).success) throw Error();
            set("Message sent. Thank you!");
            f.reset();
          } catch {
            set("Unable to send. Please try again or email me directly.");
          }
        }}
      >
        <input
          type="checkbox"
          name="botcheck"
          hidden
          tabIndex={-1}
          aria-hidden="true"
        />
        <label>
          Name
          <input required name="name" autoComplete="name" maxLength={100} />
        </label>
        <label>
          Email
          <input type="email" required name="email" autoComplete="email" />
        </label>
        <label>
          Subject
          <input name="topic" maxLength={120} />
        </label>
        <label>
          Message
          <textarea required name="message" maxLength={4000} rows={4} />
        </label>
        <button className="btn" disabled={status === "Sending…"}>
          Send message <Send />
        </button>
        <div role="status">{status}</div>
      </form>
    </section>
  );
}
