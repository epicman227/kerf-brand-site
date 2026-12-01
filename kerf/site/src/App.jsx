import React, { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL, BOOK_URL, BOOK_IS_PLACEHOLDER, FORM_ENDPOINT, INVITE_ENDPOINT, HERO_VIDEO, PRICING, FOUNDING_PAGE, FAQ_PAGE } from "./content.js";
import { submitLead, validate } from "./form.js";

const MARK = typeof __KERF_MARK__ !== "undefined" ? __KERF_MARK__ : "";
const MARK_MONO = typeof __KERF_MARK_MONO__ !== "undefined" ? __KERF_MARK_MONO__ : "";
const reduced = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- primitives ---------- */

function Mark({ size = 30, mono = false }) {
  return <span className={`mark ${mono ? "mono" : ""}`} style={{ width: size, height: size }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: mono ? MARK_MONO : MARK }} />;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

function Magnetic({ className, href, children, ...rest }) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (reduced() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.18}px, ${(e.clientY - (r.top + r.height / 2)) * 0.28}px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ""; };
  return <a ref={ref} href={href} className={className} onMouseMove={onMove} onMouseLeave={onLeave} {...rest}>{children}</a>;
}

// The one filled button on the page is the reply ask (heartwood). Everything else is a ghost button.
function Ask({ className = "btn btn-primary", children, onClick }) {
  return <Magnetic className={className} href={BOOK_URL} target="_blank" rel="noopener" onClick={onClick}>{children}</Magnetic>;
}

function Band({ id, hue, children, className = "" }) {
  return (
    <section id={id} className={`band ${className}`} style={hue ? { "--hue": hue } : undefined}>
      <div className="wrap">{children}</div>
    </section>
  );
}

/* ---------- nav ---------- */

function Nav({ home = true }) {
  const [open, setOpen] = useState(false);
  const [p, setP] = useState(0);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? window.scrollY / max : 0);
      setSolid(window.scrollY > 24);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const pre = home ? "" : "index.html";
  const links = [[`${pre}#suite`, "The suite"], [`${pre}#quo`, "Quo"], ["pricing.html", "Pricing"], ["founding.html", "Founding customers"], [`${pre}#faq`, "FAQ"]];
  return (
    <header className={`nav ${solid ? "solid" : ""}`} id="top">
      <div className="progress" style={{ transform: `scaleX(${p})` }} />
      <div className="wrap nav-in">
        <a href={home ? "#top" : "index.html"} className="brand" aria-label="Kerf home"><Mark size={32} /><span>kerf</span></a>
        <nav className="nav-links" aria-label="Primary">{links.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
        <button className={`burger ${open ? "x" : ""}`} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
      </div>
      <div className={`sheet ${open ? "open" : ""}`}>
        {links.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
        <a href={`${pre}#contact`} onClick={() => setOpen(false)}>Reply for a look</a>
      </div>
    </header>
  );
}

/* ---------- hero ---------- */

function HeroFilm() {
  // Poster is built in the page: the wordmark on the ground, Kerf green through the mark.
  const [sound, setSound] = useState(false);
  const vref = useRef(null);
  const poster = (
    <div className="poster" role="img" aria-label="kerf">
      <Mark size={88} mono /><span>kerf</span>
    </div>
  );
  if (!HERO_VIDEO) return <div className="film" data-reveal>{poster}</div>;
  const still = reduced();
  return (
    <div className="film" data-reveal>
      {still ? poster : (
        <video ref={vref} src={HERO_VIDEO.src} poster={HERO_VIDEO.poster} muted={!sound} autoPlay playsInline loop controls={false} />
      )}
      {!still && <button className="linkbtn" onClick={() => { setSound(true); if (vref.current) { vref.current.currentTime = 0; vref.current.muted = false; vref.current.play(); } }}>Watch with sound</button>}
    </div>
  );
}

function Hero({ page }) {
  const words = page.headline.join(" ").split(" ");
  const secondStart = page.headline[0].split(" ").length;
  return (
    <section className="hero">
      <div className="wrap hero-in">
        <p className="eyebrow">{page.eyebrow}</p>
        <h1 className="display">
          {words.map((w, i) => (
            <React.Fragment key={i}>
              <span className={`w ${i >= secondStart ? "grad" : ""}`} style={{ animationDelay: `${120 + i * 90}ms` }}>{w}</span>
              {i === secondStart - 1 ? <br /> : " "}
            </React.Fragment>
          ))}
        </h1>
        <p className="lead" data-reveal>{page.sub}</p>
        <div className="cta-row" data-reveal>
          <Ask>Book a 15-minute call</Ask>
          <a className="btn btn-ghost" href="#suite">See the suite</a>
        </div>
        <HeroFilm />
        <p className="tagline">{page.tagline}</p>
      </div>
    </section>
  );
}

/* ---------- sections ---------- */

function Suite({ s }) {
  return (
    <Band id="suite" hue="#C98BDC">
      <div className="sec-head" data-reveal><p className="eyebrow">{s.eyebrow}</p><h2>{s.heading}</h2><p className="lead">{s.lead}</p></div>
      {s.groups.map(([g, items]) => (
        <div key={g} className="group">
          <h3 className="group-t" data-reveal>{g}</h3>
          <ul className="cards">
            {items.map(([t, b], i) => (
              <li key={t} className="card" data-reveal style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
                <h3>{t}</h3><p>{b}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Band>
  );
}

function Quo({ q }) {
  return (
    <Band id="quo" hue="#66B8E8">
      <div className="split">
        <div data-reveal><p className="eyebrow">{q.eyebrow}</p><h2>{q.heading}</h2></div>
        <div data-reveal style={{ transitionDelay: "100ms" }}>
          {q.body.map((p, i) => <p key={i} className="lead">{p}</p>)}
          <p className="callout">{q.two}</p>
        </div>
      </div>
    </Band>
  );
}

function Crm({ c }) {
  return (
    <Band id="crm" hue="#929DF5">
      <div className="split">
        <div data-reveal><p className="eyebrow">{c.eyebrow}</p><h2>{c.heading}</h2></div>
        <div data-reveal style={{ transitionDelay: "100ms" }}>
          <p className="lead">{c.body}</p>
          <div className="chips">{c.names.map((n) => <span key={n} className="chip">{n}</span>)}</div>
        </div>
      </div>
    </Band>
  );
}

function Cost({ c }) {
  return (
    <Band id="cost" hue="#9FB4CF">
      <div className="sec-head" data-reveal><p className="eyebrow">{c.eyebrow}</p><h2>{c.heading}</h2></div>
      <div className="ledger" data-reveal>
        {c.rows.map(([a, b, n]) => (
          <div key={a} className="ledger-row"><span className="l-a">{a}</span><b className="l-b">{b}</b><span className="l-n">{n}</span></div>
        ))}
      </div>
      <p className="lead" data-reveal>{c.body}</p>
      <p className="fine" data-reveal>{c.fine}</p>
    </Band>
  );
}

function Founding({ f }) {
  return (
    <Band id="founding" hue="#BFAD90">
      <div className="split">
        <div data-reveal><p className="eyebrow">{f.eyebrow}</p><h2>{f.heading}</h2></div>
        <div data-reveal style={{ transitionDelay: "100ms" }}><p className="lead">{f.body}</p></div>
      </div>
    </Band>
  );
}

function Week({ w }) {
  return (
    <Band id="week" hue="#B5CB6A">
      <div className="sec-head" data-reveal><p className="eyebrow">{w.eyebrow}</p><h2>{w.heading}</h2></div>
      <ol className="steps">
        {w.steps.map(([t, b], i) => (
          <li key={t} className="card" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span><h3>{t}</h3><p>{b}</p>
          </li>
        ))}
      </ol>
      <p className="callout" data-reveal>{w.note}</p>
    </Band>
  );
}

function Faq({ f }) {
  const [open, setOpen] = useState(0);
  return (
    <Band id="faq" hue="#BFAD90">
      <div className="faq-in">
        <div data-reveal><p className="eyebrow">{f.eyebrow}</p><h2>{f.heading}</h2></div>
        <div className="qs" data-reveal>
          {f.items.map(([q, a], i) => (
            <div key={q} className={`q ${open === i ? "open" : ""}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><span>{q}</span><i /></button>
              <div className="a"><div>{a.map((p, j) => <p key={j}>{p}</p>)}</div></div>
            </div>
          ))}
        </div>
      </div>
    </Band>
  );
}

function Screens({ shots }) {
  if (!shots || !shots.length) return null; // slot stays empty until KERA-526 captures exist
  return (
    <Band id="screens" hue="#C98BDC">
      <div className="shots">{shots.map((s) => <figure key={s.src}><img src={s.src} alt={s.alt} loading="lazy" /></figure>)}</div>
    </Band>
  );
}

function Walkthrough({ w }) {
  if (!w) return null;
  return (
    <Band id="walkthrough" hue="#C98BDC">
      <div className="sec-head" data-reveal><p className="eyebrow">{w.eyebrow}</p><h2>{w.heading}</h2><p className="lead">{w.lead}</p></div>
      <ol className="walk">
        {w.steps.map((st, i) => (
          <li key={st.file} className="walk-step" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{st.title}</h3>
            <p>{st.body}</p>
            <picture>
              <source media="(min-width: 700px)" srcSet={`walkthrough/${st.file}-1440.webp`} width="1440" height="900" />
              <img src={`walkthrough/${st.file}-390.webp`} width="780" height="1688" alt={st.alt} />
            </picture>
          </li>
        ))}
      </ol>
    </Band>
  );
}

function InviteForm({ f }) {
  const [status, setStatus] = useState("idle");
  const submit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    if (![data.name, data.company, data.phone].every((v) => String(v || "").trim()) || !validate(data)) return setStatus("invalid");
    setStatus("sending");
    try {
      const res = await fetch(INVITE_ENDPOINT, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
      setStatus(res.ok ? "sent" : "error");
    } catch (_) { setStatus("error"); }
  };
  return (
    <form className="form" data-reveal style={{ transitionDelay: "120ms" }} onSubmit={submit} noValidate>
      {status === "sent" ? (
        <div className="thanks" role="status"><strong>{f.success}</strong></div>
      ) : (
        <>
          <label>Name<input required name="name" autoComplete="name" /></label>
          <label>Company<input required name="company" autoComplete="organization" /></label>
          <label>Phone<input required name="phone" type="tel" autoComplete="tel" /></label>
          <label>Email<input required name="email" type="email" autoComplete="email" /></label>
          <label>How many trucks?<select name="trucks" defaultValue=""><option value="" disabled>Choose one</option>{f.trucks.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label>Do you use Quo?<select name="quo" defaultValue=""><option value="" disabled>Choose one</option>{f.quo.map((x) => <option key={x}>{x}</option>)}</select></label>
          <input name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
          <button className="btn btn-ghost" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending" : f.submit}</button>
          {status === "invalid" && <p className="fine" role="alert">Check your name, company, phone and email.</p>}
          {status === "error" && <p className="fine" role="alert">{f.failure}</p>}
        </>
      )}
    </form>
  );
}

function CaseStudy({ c, page }) {
  return (
    <>
      <Nav home={false} />
      <main id="main" tabIndex={-1}>
        <section className="hero case-hero" style={{ "--hue": "#4FBF86" }}><div className="wrap">
          <p className="draft-flag">{c.draftNote}</p>
          <p className="eyebrow">{c.eyebrow}</p>
          <h1>{c.headline[0]} <span className="grad">{c.headline[1]}</span></h1>
          <p className="lead">{c.sub}</p>
          <p className="fine">{c.tagline}</p>
        </div></section>
        {c.sections.map((s) => (
          <Band key={s.id} id={s.id} hue={s.hue}>
            <div className="split">
              <div data-reveal><p className="eyebrow">{s.eyebrow}</p><h2>{s.heading}</h2></div>
              <div data-reveal>{s.body.map((p, i) => <p key={i} className="lead">{p}</p>)}</div>
            </div>
          </Band>
        ))}
        <Band id="not-said" hue="#BFAD90">
          <div className="split">
            <div data-reveal><p className="eyebrow">{c.notSaid.eyebrow}</p><h2>{c.notSaid.heading}</h2></div>
            <div data-reveal><p className="lead">{c.notSaid.body}</p></div>
          </div>
        </Band>
        <section className="close" id="invite"><div className="wrap contact-in">
          <div data-reveal><p className="eyebrow">{c.invite.eyebrow}</p><h2>{c.invite.heading}</h2><p className="lead">{c.invite.note}</p></div>
          <InviteForm f={c.invite} />
        </div></section>
      </main>
      <Footer page={page} />
    </>
  );
}

function Contact({ page }) {
  const [status, setStatus] = useState("idle");
  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setStatus(await submitLead(FORM_ENDPOINT, Object.fromEntries(new FormData(e.target).entries())));
  };
  return (
    <section className="close" id="contact">
      <div className="wrap contact-in">
        <div data-reveal>
          <h2>{page.close.heading}</h2>
          <p className="lead">{page.close.sub}</p>
          <Ask>{page.close.ask}</Ask>
          {BOOK_IS_PLACEHOLDER && <p className="fine">Booking link is a placeholder until Connor supplies the real one.</p>}
          <p className="fine">{page.form.note}</p>
        </div>
        <form className="form" data-reveal style={{ transitionDelay: "120ms" }} onSubmit={submit} noValidate>
          {status === "sent" ? (
            <div className="thanks" role="status"><strong>{page.form.success}</strong></div>
          ) : (
            <>
              <label>Name<input required name="name" autoComplete="name" /></label>
              <label>Company<input required name="company" autoComplete="organization" /></label>
              <label>Phone<input required name="phone" type="tel" autoComplete="tel" /></label>
              <label>Email<input required name="email" type="email" autoComplete="email" /></label>
              <label>What do you estimate in?
                <select name="system" defaultValue="">
                  <option value="" disabled>Choose one</option>
                  {page.form.systems.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <input name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
              <button className="btn btn-ghost" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending" : "Send"}</button>
              {(status === "error" || status === "invalid") && <p className="fine" role="alert">{status === "invalid" ? "Check your name, company, phone and email." : page.form.failure}</p>}
            </>
          )}
        </form>
      </div>
    </section>
  );
}


function Teaser({ t }) {
  return (
    <Band id="plans" hue="#9FB4CF">
      <div className="split">
        <div data-reveal><p className="eyebrow">{t.eyebrow}</p><h2>{t.heading}</h2></div>
        <div data-reveal style={{ transitionDelay: "100ms" }}>
          <p className="lead">{t.body}</p>
          <div className="chips">{t.links.map(([n, h]) => <a key={n} className="chip" href={h}>{n}</a>)}</div>
        </div>
      </div>
    </Band>
  );
}

function List({ items }) {
  return <ul className="ticks">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}

function PricingPage({ pg, pricing }) {
  const plan = pricing && pricing.plan;
  if (!plan) {
    return (
      <>
        <Nav home={false} />
        <main id="main" tabIndex={-1}>
          <section className="band" style={{ "--hue": "#9FB4CF" }}>
            <div className="wrap">
              <div className="sec-head">
                <p className="eyebrow">{pg.eyebrow}</p>
                <h1 className="display">Pricing is being finalized.</h1>
                <p className="lead">Book a 15-minute call and we will talk it through.</p>
                <Ask>Book a 15-minute call</Ask>
                <p className="fine"><a className="textlink standalone" href="founding.html">See the founding customer page</a></p>
              </div>
            </div>
          </section>
        </main>
        <Footer page={{ footer: "Kerf. Built by an arborist, for arborists." }} />
      </>
    );
  }
  return (
    <>
      <Nav home={false} />
      <main id="main" tabIndex={-1}>
        <section className="band" style={{ "--hue": "#9FB4CF" }}>
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">{pg.eyebrow}</p>
              <h1 className="display">{pg.heading}</h1>
              <p className="lead">{pg.sub}</p>
              <p className="fine">{pg.tagline}</p>
              {plan ? <p className="draftbar" role="note">{pg.draftBanner}</p> : <p className="callout">{pg.pendingNote}</p>}
            </div>
          </div>
        </section>
        <Band hue="#BFAD90">
          <div className="sec-head" data-reveal><h2>{pg.foundingHeading}</h2><p className="lead">{pg.foundingLead}</p></div>
          <ul className="cards four">{pg.founding.map(([t, b], n) => <li key={t} className="card" data-reveal style={{ transitionDelay: `${n * 70}ms` }}><h3>{t}</h3><p>{b}</p></li>)}</ul>
          <p className="callout" data-reveal>{pg.foundingNote}</p>
        </Band>
        {plan && (
          <Band hue="#9FB4CF">
            <div className="sec-head" data-reveal><h2>{pg.draftPricesHeading}</h2><p className="lead">{pg.draftPricesNote}</p></div>
            <div className="plan card" data-reveal>
              <p className="eyebrow">DRAFT</p>
              <p className="price"><b>{plan.price}</b> <span>{plan.per}</span></p>
              <p className="plan-n">{plan.setup}. DRAFT.</p>
              <p className="plan-n">{plan.term}</p>
            </div>
          </Band>
        )}
        <Band hue="#C98BDC">
          <div className="split">
            <div data-reveal><h2>{pg.includedHeading}</h2><List items={pg.included} /><p className="callout">{pg.recordNote}</p></div>
            <div data-reveal style={{ transitionDelay: "100ms" }}><h2>{pg.notIncludedHeading}</h2><List items={pg.notIncluded} /></div>
          </div>
        </Band>
        <Band hue="#B5CB6A">
          <div className="split">
            <div data-reveal>
              <h2>{pg.shopHeading}</h2>
              <p className="lead">{pg.shopLead}</p>
              {pricing && pricing.shop && <p className="plan-n"><b>{pricing.shop.setup}. {pricing.shop.monthly}.</b> DRAFT.</p>}
              <List items={pg.shop} />
              <p className="fine">{pg.shopNote}</p>
            </div>
            <div data-reveal style={{ transitionDelay: "100ms" }}><h2>{pg.openHeading}</h2><List items={pg.open} /></div>
          </div>
        </Band>
        <Band hue="#66B8E8">
          <div className="split">
            <div data-reveal><h2>{pg.quoHeading}</h2><p className="lead">{pg.quoBody}</p></div>
            <div data-reveal style={{ transitionDelay: "100ms" }}><h2>{pg.lookHeading}</h2>{pg.lookBody.map((p, n) => <p key={n} className="lead">{p}</p>)}</div>
          </div>
        </Band>
        <section className="close">
          <div className="wrap" data-reveal>
            <h2>Want the walk-through?</h2>
            <p className="lead">{pg.more}</p>
            <Ask>Book a 15-minute call</Ask>
            <p className="fine"><a className="textlink standalone" href="founding.html">See the founding customer terms</a></p>
          </div>
        </section>
      </main>
      <Footer page={{ footer: "Kerf. Built by an arborist, for arborists." }} />
    </>
  );
}

function FaqPage({ pg }) {
  return (
    <>
      <Nav home={false} />
      <main id="main" tabIndex={-1}>
        <section className="band" style={{ "--hue": "#BFAD90" }}>
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">{pg.eyebrow}</p>
              <h1 className="display">{pg.heading}</h1>
              <p className="lead">{pg.sub}</p>
              <p className="fine">{pg.tagline}</p>
            </div>
          </div>
        </section>
        <Faq f={{ eyebrow: "Twelve answers", heading: "Plain words, no prices", items: pg.items }} />
        <section className="close">
          <div className="wrap" data-reveal>
            <h2>Want to see it?</h2>
            <p className="lead">Pricing is being finalized.</p>
            <Ask>Book a 15-minute call</Ask>
            <p className="fine"><a className="textlink standalone" href="pricing.html">See the pricing page</a></p>
          </div>
        </section>
      </main>
      <Footer page={{ footer: "Kerf. Built by an arborist, for arborists." }} />
    </>
  );
}

function FoundingPage({ pg }) {
  const [shown, setShown] = useState(false);
  const submit = (e) => { e.preventDefault(); setShown(true); }; // not wired: no fetch, nothing saved or sent
  return (
    <>
      <Nav home={false} />
      <main id="main" tabIndex={-1}>
        <section className="band" style={{ "--hue": "#BFAD90" }}>
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow">{pg.eyebrow}</p>
              <h1 className="display">{pg.heading}</h1>
              <p className="lead">{pg.sub}</p>
            </div>
            <h2 data-reveal>{pg.getHeading}</h2>
            <ul className="cards four">{pg.get.map(([t, b], i) => <li key={t} className="card" data-reveal style={{ transitionDelay: `${i * 70}ms` }}><h3>{t}</h3><p>{b}</p></li>)}</ul>
          </div>
        </section>
        <Band hue="#B5CB6A">
          <div className="split">
            <div data-reveal>
              <h2>{pg.askHeading}</h2>
              <ul className="cards two">{pg.ask.map(([t, b]) => <li key={t} className="card"><h3>{t}</h3><p>{b}</p></li>)}</ul>
              <p className="callout">{pg.askNote}</p>
            </div>
            <div data-reveal style={{ transitionDelay: "100ms" }}>
              <h2>{pg.fitHeading}</h2>
              <List items={pg.fit} />
            </div>
          </div>
        </Band>
        <Band hue="#66B8E8">
          <div className="sec-head" data-reveal><h2>{pg.nextHeading}</h2></div>
          <ol className="steps">{pg.next.map(([t, b], i) => <li key={t} className="card" data-reveal style={{ transitionDelay: `${i * 90}ms` }}><span className="num">{String(i + 1).padStart(2, "0")}</span><h3>{t}</h3><p>{b}</p></li>)}</ol>
        </Band>
        <section className="close" id="contact">
          <div className="wrap contact-in">
            <div data-reveal><h2>{pg.form.heading}</h2><p className="draftbar" role="note">{pg.form.note}</p></div>
            <form className="form" data-reveal style={{ transitionDelay: "120ms" }} onSubmit={submit} noValidate>
              <label>Name<input name="name" autoComplete="name" /></label>
              <label>Company<input name="company" autoComplete="organization" /></label>
              <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
              <label>Email<input name="email" type="email" autoComplete="email" /></label>
              <label>How many trucks?
                <select name="trucks" defaultValue=""><option value="" disabled>Choose one</option>{pg.form.trucks.map((x) => <option key={x}>{x}</option>)}</select>
              </label>
              <label>What do you estimate in?
                <select name="system" defaultValue=""><option value="" disabled>Choose one</option>{["QuoteIQ", "Something else"].map((x) => <option key={x}>{x}</option>)}</select>
              </label>
              <label>Are you on Quo?
                <select name="quo" defaultValue=""><option value="" disabled>Choose one</option>{pg.form.quo.map((x) => <option key={x}>{x}</option>)}</select>
              </label>
              <button className="btn btn-ghost" type="submit">{pg.form.submit}</button>
              {shown && <p className="fine" role="status">{pg.form.notConnected}</p>}
            </form>
          </div>
        </section>
      </main>
      <Footer page={{ footer: "Kerf. Built by an arborist, for arborists." }} />
    </>
  );
}

function Footer({ page, base = "" }) {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="brand"><Mark size={26} /><span>kerf</span></div>
        <p>{page.footer}</p>
        <nav aria-label="Footer"><a href={`${base}index.html#suite`}>The suite</a><a href={`${base}pricing.html`}>Pricing</a><a href={`${base}founding.html`}>Founding customers</a><a href={`${base}faq.html`}>FAQ</a><a href={`${base}guides.html`}>Guides</a><a href={`${base}case.html`}>Saw and Order</a><a href={`${base}privacy.html`}>Privacy</a><a href={`${base}terms.html`}>Terms</a></nav>
        <small>© 2026 Kerf · <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></small>
      </div>
    </footer>
  );
}

function Legal({ doc }) {
  return (
    <>
      <header className="nav solid" id="top"><div className="wrap nav-in"><a href="index.html" className="brand" aria-label="Kerf home"><Mark size={32} /><span>kerf</span></a></div></header>
      <main id="main" tabIndex={-1}>
        <section className="band" style={{ "--hue": "#BFAD90" }}><div className="wrap" style={{ maxWidth: 720 }}>
          <p className="eyebrow">{doc.eyebrow}</p>
          <h1>{doc.title}</h1>
          <p className="callout" role="note">{doc.draft}</p>
          {doc.sections.map(([h, ps]) => <section key={h}><h2>{h}</h2>{ps.map((p, i) => <p key={i} className="lead">{p}</p>)}</section>)}
          <p><a className="textlink standalone" href="index.html">Back to the site</a></p>
        </div></section>
      </main>
      <Footer page={{ footer: "Kerf. Built by an arborist, for arborists." }} />
    </>
  );
}

function Inline({ x }) {
  const out = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0, m, i = 0;
  while ((m = re.exec(x))) {
    if (m.index > last) out.push(x.slice(last, m.index));
    out.push(m[1] ? <a key={i++} className="textlink" href={m[2]}>{m[1]}</a> : <strong key={i++}>{m[3]}</strong>);
    last = re.lastIndex;
  }
  if (last < x.length) out.push(x.slice(last));
  return <>{out}</>;
}

function GuideShell({ base, children }) {
  return (
    <>
      <header className="nav solid" id="top"><div className="wrap nav-in"><a href={`${base}index.html`} className="brand" aria-label="Kerf home"><Mark size={32} /><span>kerf</span></a></div></header>
      <main id="main" tabIndex={-1}>
        <section className="band" style={{ "--hue": "#BFAD90" }}><div className="wrap" style={{ maxWidth: 720 }}>{children}</div></section>
      </main>
      <Footer page={{ footer: "Kerf. Built by an arborist, for arborists." }} base={base} />
    </>
  );
}

function GuidesIndex({ posts, base }) {
  return (
    <GuideShell base={base}>
      <p className="eyebrow">Guides</p>
      <h1>Guides for tree care owners</h1>
      {posts.map((p) => <section key={p.slug}><h2><a href={`guides/${p.slug}.html`}>{p.title}</a></h2><p className="lead">{p.description}</p></section>)}
      <p><a className="textlink standalone" href="index.html">Back to the site</a></p>
    </GuideShell>
  );
}

function PostPage({ post, base }) {
  return (
    <GuideShell base={base}>
      <p className="eyebrow"><a href={`${base}guides.html`}>Guides</a></p>
      <h1>{post.title}</h1>
      {post.blocks.map((b, i) => b.t === "h2" ? <h2 key={i}>{b.x}</h2>
        : b.t === "p" ? <p key={i} className="lead"><Inline x={b.x} /></p>
        : b.t === "ul" ? <ul key={i}>{b.items.map((x, j) => <li key={j}><Inline x={x} /></li>)}</ul>
        : <ol key={i}>{b.items.map((x, j) => <li key={j}><Inline x={x} /></li>)}</ol>)}
      <p><a className="textlink standalone" href={`${base}guides.html`}>More guides</a></p>
    </GuideShell>
  );
}

export default function App({ page, legal, pricing, caseStudy, view = "index", posts = [], post = null, base = "" }) {
  useReveal();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="bg" aria-hidden="true"><i className="glow" /><i className="rings" /><i className="grain" /><i className="film-grain" /></div>
      {view === "guides" ? (post ? <PostPage post={post} base={base} /> : <GuidesIndex posts={posts} base={base} />) : view === "pricing" ? <PricingPage pg={PRICING} pricing={pricing} /> : view === "faq" ? <FaqPage pg={FAQ_PAGE} /> : view === "founding" ? <FoundingPage pg={FOUNDING_PAGE} /> : legal ? <Legal doc={legal} /> : caseStudy ? <CaseStudy c={caseStudy} page={page} /> : (
        <>
          <Nav />
          <main id="main" tabIndex={-1}>
            <Hero page={page} />
            <Suite s={page.suite} />
            <Quo q={page.quo} />
            <Crm c={page.crm} />
            {pricing && pricing.cost && <Cost c={pricing.cost} />}
            {pricing && pricing.founding && <Founding f={pricing.founding} />}
            <Teaser t={page.teaser} />
            <Week w={page.week} />
            <Faq f={page.faq} />
            <Walkthrough w={page.walkthrough} />
            <Screens shots={page.screens} />
            <Contact page={page} />
          </main>
          <Footer page={page} />
        </>
      )}
    </>
  );
}
