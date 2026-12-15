import { useState, useEffect, useMemo } from "react";
import { Phone, Mail, Send, Gift, Check, ArrowUpRight, Facebook, Instagram, Linkedin } from "lucide-react";

/* ---------- EDIT THESE EACH CAMPAIGN ---------- */
const OFFER_END = new Date("2026-12-24T23:59:59+05:30"); // entries close
const ANNOUNCE_DATE = "26 December"; // winners contacted by
const OFFER_PRICE = "Rs. 19,000";
const REGULAR_FROM = "Rs. 30,000";
const WA_NUMBER = "94707780749";
const ACCESS_KEY = "084024ca-3131-47ba-bb06-99d940d71645"; // Web3Forms
/* ---------------------------------------------- */

const PHONE_RE = /^(?:94|0)?7\d{8}$/; // Sri Lankan mobile
const GOALS = ["Orders on WhatsApp", "Appointments / bookings", "Show products or services"];
const TYPES = ["Shop / selling products", "Service (salon, clinic, tours, rentals…)", "Restaurant / cafe / home food", "Other business"];

const inp =
  "w-full bg-white border-2 border-[#000047]/15 rounded-xl px-4 py-3.5 text-sm font-medium focus:outline-none focus:border-[#c8102e] transition-colors placeholder-[#000047]/35";
const lbl = "block text-sm font-bold mb-2";

function useCountdown(end) {
  const calc = () => Math.max(0, end - Date.now());
  const [ms, setMs] = useState(calc);
  useEffect(() => {
    const t = setInterval(() => setMs(calc()), 1000);
    return () => clearInterval(t);
  }, []);
  const s = Math.floor(ms / 1000);
  return { ms, d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

function Snow() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        left: (i * 37) % 100,
        size: 3 + ((i * 7) % 7),
        dur: 9 + ((i * 5) % 10),
        delay: -((i * 3) % 14),
        op: 0.35 + (i % 5) * 0.13,
      })),
    []
  );
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snow"
          style={{ left: `${f.left}%`, width: f.size, height: f.size, opacity: f.op, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s` }}
        />
      ))}
    </div>
  );
}

function Santa() {
  const star = "M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6Z";
  return (
    <svg viewBox="0 0 100 100" className="w-full overflow-visible" aria-hidden="true">
      {[[12, 24, 0], [90, 20, 0.5], [8, 62, 1], [93, 68, 0.25]].map(([x, y, d]) => (
        <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
          <path className="sparkle" d={star} fill="#ffd600" style={{ animationDelay: `${d}s` }} />
        </g>
      ))}
      {/* dangling legs */}
      <g className="legs"><rect x="34" y="78" width="12" height="16" rx="5" fill="#e5233f" /><rect x="32" y="90" width="16" height="9" rx="3.5" fill="#1a1a2e" /></g>
      <g className="legs r"><rect x="54" y="78" width="12" height="16" rx="5" fill="#e5233f" /><rect x="52" y="90" width="16" height="9" rx="3.5" fill="#1a1a2e" /></g>
      {/* body */}
      <rect x="30" y="52" width="40" height="30" rx="14" fill="#e5233f" />
      <rect x="30" y="66" width="40" height="6" fill="#1a1a2e" />
      <rect x="45" y="64" width="10" height="10" rx="2" fill="#ffd600" />
      <rect x="24" y="54" width="10" height="20" rx="5" fill="#e5233f" />
      <circle cx="29" cy="74" r="5" fill="#fff" />
      {/* waving arm */}
      <g className="wave">
        <rect x="68" y="44" width="10" height="22" rx="5" fill="#e5233f" />
        <circle cx="73" cy="42" r="6.5" fill="#fff" />
      </g>
      {/* face */}
      <circle cx="50" cy="36" r="16" fill="#ffd6b0" />
      <circle cx="41" cy="41" r="3" fill="#ff9a9a" opacity=".65" />
      <circle cx="59" cy="41" r="3" fill="#ff9a9a" opacity=".65" />
      <ellipse className="blink" cx="44" cy="34" rx="1.8" ry="2.3" fill="#000047" />
      <ellipse className="blink" cx="56" cy="34" rx="1.8" ry="2.3" fill="#000047" />
      <path d="M34 40 Q32 70 50 74 Q68 70 66 40 Q60 54 50 54 Q40 54 34 40Z" fill="#fff" />
      <path d="M46 57 Q50 61 54 57" stroke="#c8102e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M39 44 Q50 36 61 44 Q55 52 50 47 Q45 52 39 44Z" fill="#fff" />
      <circle cx="50" cy="41" r="3.2" fill="#f08a8a" />
      {/* hat */}
      <path d="M33 30 Q32 8 52 5 Q70 10 66 30Z" fill="#e5233f" />
      <rect x="31" y="26" width="38" height="9" rx="4.5" fill="#fff" />
      <g className="pom"><circle cx="68" cy="11" r="5.5" fill="#fff" /></g>
    </svg>
  );
}

export default function ContactPage() {
  const [f, setF] = useState({ name: "", phone: "", business: "", type: "", page: "", notes: "", agree: false });
  const [goals, setGoals] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const t = useCountdown(OFFER_END);
  const closed = t.ms === 0;

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const toggleGoal = (g) => setGoals(goals.includes(g) ? goals.filter((x) => x !== g) : [...goals, g]);
  const openWA = (text) => window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");

  const submit = async (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.business.trim()) return setError("Add your name and business name to continue.");
    if (!PHONE_RE.test(f.phone.replace(/[\s-]/g, "").replace(/^\+/, ""))) return setError("Enter a valid Sri Lankan mobile number, like 0707780749.");
    if (!f.agree) return setError("Tick the box to accept the offer terms.");
    setError("");
    setLoading(true);
    const data = new FormData(e.target); // includes the hidden spam trap
    data.append("access_key", ACCESS_KEY);
    data.append("subject", `Christmas offer entry: ${f.business}`);
    data.append("from_name", "MindClick Christmas Offer");
    data.append("goals", goals.join(", ") || "Not selected");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) setDone(true);
      else setError(json.message || "Something went wrong. Try again or message us on WhatsApp.");
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const box = (n, l) => (
    <div className="bg-white/10 border border-white/20 rounded-xl w-16 sm:w-20 py-2.5 text-center">
      <div key={`${l}${n}`} className="tick text-2xl sm:text-3xl font-bold tabular-nums" style={{ fontFamily: "'Sugo Display', sans-serif" }}>{String(n).padStart(2, "0")}</div>
      <div className="text-[11px] text-white/70">{l}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-[#000047]">
      <style>{`
        .snow{position:absolute;top:-12px;border-radius:9999px;background:#fff;box-shadow:0 0 6px rgba(255,255,255,.9);animation:snowfall linear infinite}
        @keyframes snowfall{to{transform:translate3d(36px,105vh,0)}}
        @keyframes wave{from{transform:rotate(-26deg)}to{transform:rotate(24deg)}}
        @keyframes blink{0%,90%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
        @keyframes pom{from{transform:translate(0,0)}to{transform:translate(3px,5px)}}
        @keyframes mailin{from{transform:translateY(46px) scale(.4) rotate(-24deg);opacity:0}70%{transform:translateY(-6px) scale(1.1) rotate(4deg);opacity:1}to{transform:none;opacity:1}}
        .wave{transform-box:fill-box;transform-origin:50% 100%;animation:wave .6s ease-in-out infinite alternate}
        .blink{transform-box:fill-box;transform-origin:50% 50%;animation:blink 4s infinite}
        @keyframes legswing{from{transform:rotate(14deg)}to{transform:rotate(-14deg)}}
        @keyframes sparkle{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1)}}
        @keyframes pop{0%,8%{transform:scale(0)}16%,70%{transform:scale(1)}80%,100%{transform:scale(0)}}
        .legs{transform-box:fill-box;transform-origin:50% 0;animation:legswing .9s ease-in-out infinite alternate}
        .legs.r{animation-direction:alternate-reverse}
        .sparkle{transform-box:fill-box;transform-origin:center;animation:sparkle 1.6s ease-in-out infinite}
        .bubble{transform-origin:100% 100%;animation:pop 5s ease-in-out infinite}
        .pom{animation:pom .8s ease-in-out infinite alternate}
        .mail-in{animation:mailin .9s cubic-bezier(.2,.8,.3,1) both}
        @keyframes bob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-7px) rotate(2deg)}}
        @keyframes twinkle{0%,100%{opacity:1}50%{opacity:.3}}
        @keyframes sway{0%,100%{transform:rotate(0deg)}50%{transform:rotate(4deg)}}
        @keyframes wiggle{0%,55%,100%{transform:rotate(0)}65%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}85%{transform:rotate(-8deg)}}
        @keyframes ring{0%{box-shadow:0 0 0 0 rgba(200,16,46,.5)}70%,100%{box-shadow:0 0 0 14px rgba(200,16,46,0)}}
        @keyframes tick{from{transform:translateY(-6px);opacity:.4}to{transform:none;opacity:1}}
                .santa-bob{animation:bob 2.2s ease-in-out infinite}
        .bulb{width:10px;height:14px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;filter:drop-shadow(0 0 5px rgba(255,255,255,.75));animation:twinkle 1.8s ease-in-out infinite}
        .tag-sway{transform-origin:42px 0;animation:sway 4.5s ease-in-out infinite}
        .gift-wiggle{transform-origin:50% 90%;animation:wiggle 3s ease-in-out infinite}
        .cta-pulse{animation:ring 2.2s ease-out infinite}
        .tick{animation:tick .35s ease-out}
        @media (prefers-reduced-motion:reduce){.snow{display:none}.mail-in,.wave,.blink,.legs,.bubble,.sparkle,.pom,.santa-bob,.bulb,.tag-sway,.gift-wiggle,.cta-pulse,.tick{animation:none}}
      `}</style>

      {/* HERO */}
      <section className="relative bg-[#000047] text-white pt-28 pb-14 overflow-hidden">
        <Snow />
        <div aria-hidden="true" className="absolute top-0 inset-x-0 flex justify-between px-2 border-t border-white/25">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} className="bulb" style={{ background: ["#c8102e", "#ffd600", "#2fb36b", "#ffffff"][i % 4], animationDelay: `${(i % 6) * 0.3}s` }} />
          ))}
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 bg-[#c8102e] rounded-full px-4 py-1.5 text-sm font-bold mb-5">
              <Gift className="w-4 h-4 gift-wiggle" /> Christmas gift for 3 businesses
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-5" style={{ fontFamily: "'Sugo Display', sans-serif" }}>
              A complete business website for just {OFFER_PRICE}
            </h1>
            <ul className="space-y-2 text-white/90 text-base mb-7">
              {["Your own .lk domain, registered for you", "Free hosting for the first year", "Customers order or book straight on your WhatsApp"].map((x) => (
                <li key={x} className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 mt-0.5 shrink-0 text-[#ffd600]" /> {x}
                </li>
              ))}
            </ul>
            {closed ? (
              <p className="font-bold text-[#ffd600]">Entries are closed. Message us on WhatsApp to hear about the next offer.</p>
            ) : (
              <div>
                <p className="text-sm text-white/70 mb-2">Entries close in</p>
                <div className="flex gap-2.5">{box(t.d, "days")}{box(t.h, "hours")}{box(t.m, "mins")}{box(t.s, "secs")}</div>
              </div>
            )}
          </div>

          {/* price tag */}
          <div className="lg:col-span-5 flex lg:justify-end mt-16 lg:mt-0">
            <div className="relative bg-[#ffd600] text-[#000047] rounded-3xl px-8 py-7 tag-sway shadow-xl max-w-sm w-full">
              <span className="absolute -top-3 left-8 w-5 h-5 rounded-full bg-[#000047] ring-4 ring-white/80" />
              <div aria-hidden="true" className="absolute -top-[96px] right-6 w-28 pointer-events-none">
                <span className="bubble absolute -left-16 top-1 bg-white text-[#c8102e] text-xs font-bold px-2.5 py-1 rounded-full shadow">Ho ho ho!</span>
                <Santa />
              </div>
              <p className="text-sm font-bold">Gift price for 3 selected businesses</p>
              <p className="text-5xl font-bold my-1" style={{ fontFamily: "'Sugo Display', sans-serif" }}>{OFFER_PRICE}</p>
              <p className="text-sm font-medium">Our packages normally start from {REGULAR_FROM}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid lg:grid-cols-12 gap-10 items-start">
        {/* FORM */}
        <div className="lg:col-span-7">
          {done ? (
            <div className="border-2 border-[#0e5a3a] rounded-3xl p-8 bg-[#0e5a3a]/5">
              <div className="mail-in w-12 h-12 rounded-full bg-[#0e5a3a] text-white flex items-center justify-center mb-4"><Mail className="w-6 h-6" /></div>
              <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Sugo Display', sans-serif" }}>Letter sent, {f.name.split(" ")[0]}! 🎅</h2>
              <p className="mb-5 text-[#000047]/80">
                We’ll review every entry and contact the 3 winners on WhatsApp by {ANNOUNCE_DATE}. To confirm your entry now, say hi to us on WhatsApp.
              </p>
              <button
                onClick={() => openWA(`Hi MindClick! I just entered the Christmas offer 🎄\nName: ${f.name}\nBusiness: ${f.business}\nPlease confirm my entry.`)}
                className="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3.5 rounded-xl"
              >
                Confirm my entry on WhatsApp <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="border-2 border-[#000047] rounded-3xl p-6 sm:p-8 relative">
              <div className="absolute top-0 left-8 right-8 h-1 bg-[#c8102e]" />
              <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: "'Sugo Display', sans-serif" }}>Dear Santa, my business needs a website</h2>
              <p className="text-sm text-[#000047]/70 mb-7">Write your letter below. It takes about a minute, and we only use these details to contact you about this offer.</p>

              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />

              <div className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className={lbl} htmlFor="name">Your name</label>
                    <input id="name" name="name" value={f.name} onChange={set("name")} placeholder="Nimal Perera" className={inp} />
                  </div>
                  <div>
                    <label className={lbl} htmlFor="phone">WhatsApp number</label>
                    <input id="phone" name="whatsapp" type="tel" inputMode="tel" value={f.phone} onChange={set("phone")} placeholder="077 123 4567" className={inp} />
                  </div>
                </div>

                <div>
                  <label className={lbl} htmlFor="business">Business name</label>
                  <input id="business" name="business_name" value={f.business} onChange={set("business")} placeholder="Nimal Bakers" className={inp} />
                </div>

                <div>
                  <label className={lbl} htmlFor="type">What kind of business is it?</label>
                  <select id="type" name="business_type" value={f.type} onChange={set("type")} className={inp}>
                    <option value="">Choose one</option>
                    {TYPES.map((x) => <option key={x}>{x}</option>)}
                  </select>
                </div>

                <div>
                  <label className={lbl} htmlFor="page">Facebook or Instagram page link <span className="font-normal text-[#000047]/50">(write “No page” if you don’t have one)</span></label>
                  <input id="page" name="business_page" value={f.page} onChange={set("page")} placeholder="facebook.com/nimalbakers" className={inp} />
                </div>

                <div>
                  <p className={lbl}>What should your website do? <span className="font-normal text-[#000047]/50">(pick any)</span></p>
                  <div className="flex flex-wrap gap-2">
                    {GOALS.map((g) => (
                      <button
                        type="button"
                        key={g}
                        aria-pressed={goals.includes(g)}
                        onClick={() => toggleGoal(g)}
                        className={`px-4 py-2 rounded-full text-sm font-bold border-2 transition-colors ${goals.includes(g) ? "bg-[#0e5a3a] border-[#0e5a3a] text-white" : "border-[#000047]/15 hover:border-[#0e5a3a]"}`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={lbl} htmlFor="notes">In one or two lines, what do you sell and who are your customers?</label>
                  <textarea id="notes" name="about_business" rows="3" value={f.notes} onChange={set("notes")} className={`${inp} resize-none`} placeholder="Birthday cakes and short eats for customers in Kandy" />
                </div>

                <label className="flex items-start gap-3 text-xs leading-relaxed text-[#000047]/75 cursor-pointer">
                  <input type="checkbox" checked={f.agree} onChange={set("agree")} className="mt-0.5 w-4 h-4 accent-[#c8102e] shrink-0" />
                  <span>
                    I understand 3 businesses will be chosen from eligible entries (real, running businesses). The {OFFER_PRICE} price covers the website, .lk domain registration and 1-year hosting. A .lk domain needs a NIC or business registration, and renewal costs apply after the first year.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={loading || closed}
                  className={`w-full bg-[#c8102e] hover:bg-[#a60d26] text-white font-bold py-4 rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-2 ${!loading && !closed ? "cta-pulse" : ""}`}
                >
                  {loading ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><span>{closed ? "Entries closed" : "Send my letter to Santa"}</span><Gift className="w-4 h-4 gift-wiggle" /></>}
                </button>
                {error && <p role="alert" className="text-sm font-bold text-[#c8102e] bg-[#c8102e]/5 border border-[#c8102e]/20 rounded-xl p-3 text-center">{error}</p>}
              </div>
            </form>
          )}
        </div>

        {/* SIDEBAR */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="border-2 border-[#000047]/10 rounded-3xl p-6 sm:p-7">
            <h3 className="text-lg font-bold mb-4" style={{ fontFamily: "'Sugo Display', sans-serif" }}>How the draw works</h3>
            <ol className="space-y-4 text-sm">
              {[
                ["Send your details", "Fill in the form above."],
                ["We check entries", "We look at your page and shortlist real, running businesses."],
                ["3 winners get a call", `We contact them on WhatsApp by ${ANNOUNCE_DATE}.`],
              ].map(([h, p], i) => (
                <li key={h} className="flex gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#0e5a3a] text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                  <span><b>{h}.</b> {p}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-[#25D366] text-white rounded-3xl p-6 sm:p-7">
            <h3 className="text-lg font-bold mb-1" style={{ fontFamily: "'Sugo Display', sans-serif" }}>Prefer to chat?</h3>
            <p className="text-sm text-white/90 mb-5">Message us directly on WhatsApp and we’ll answer your questions about the offer.</p>
            <button
              onClick={() => openWA("Hello MindClick, I have a question about the Christmas offer.")}
              className="inline-flex items-center gap-2 bg-[#000047] hover:bg-white hover:text-[#000047] text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors"
            >
              Open WhatsApp <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="border-2 border-[#000047]/10 rounded-3xl p-6 sm:p-7 space-y-4">
            <a href="mailto:contact@themindclick.com" className="flex items-center gap-3 text-sm font-bold hover:opacity-70"><Mail className="w-4 h-4" /> contact@themindclick.com</a>
            <a href="tel:+94707780749" className="flex items-center gap-3 text-sm font-bold hover:opacity-70"><Phone className="w-4 h-4" /> +94 70 77 80749</a>
            <div className="flex gap-3 pt-1">
              {[
                [Facebook, "https://www.facebook.com/share/1DDoTxshhE/?mibextid=wwXIfr", "Facebook"],
                [Instagram, "https://www.instagram.com/themindclick.com_?igsh=dGJpcXptbW9mdWFl", "Instagram"],
                [Linkedin, "https://www.linkedin.com/company/themindclick/", "LinkedIn"],
              ].map(([Icon, href, label]) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl bg-[#000047]/5 hover:bg-[#000047] hover:text-white flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <p className="text-xs text-[#000047]/60">Follow us on Facebook to see the winners when we announce them.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
