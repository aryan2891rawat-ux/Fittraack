import { useState, useEffect, useCallback, useRef } from "react";

// ─── Global CSS ───────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800;900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600;700&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --bg:#0f0900; --s1:#1a0e00; --s2:#1f1200; --card:#1a1000;
    --border:#2e1c08; --b2:#3a2410;
    --green:#ff6b00; --gdim:rgba(255,107,0,0.08); --gglow:rgba(255,107,0,0.25);
    --blue:#ff9a3c; --bdim:rgba(255,154,60,0.08); --bglow:rgba(255,154,60,0.22);
    --orange:#ff8c42; --pink:#ff4f8b; --yellow:#ffd166; --red:#ff5252; --purple:#a78bfa;
    --text:#fff4e8; --muted:#a8896a; --muted2:#5c4530;
  }
  html{scroll-behavior:smooth;}
  body{background:var(--bg);color:var(--text);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;font-family:'Inter',sans-serif;min-height:100vh;overflow-x:hidden;}
  ::-webkit-scrollbar{width:4px;} ::-webkit-scrollbar-track{background:var(--s1);} ::-webkit-scrollbar-thumb{background:var(--green);border-radius:3px;}
  @keyframes fadeUp{from{opacity:0;transform:translateY(18px);}to{opacity:1;transform:translateY(0);}}
  @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
  @keyframes spin{to{transform:rotate(360deg);}}
  @keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.3;}}
  @keyframes blink{0%,100%{opacity:1;}50%{opacity:0;}}
  @keyframes pop{0%{transform:scale(0.9);opacity:0;}70%{transform:scale(1.03);}100%{transform:scale(1);opacity:1;}}
  @keyframes slideDown{from{opacity:0;transform:translateY(-8px);}to{opacity:1;transform:translateY(0);}}
  @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}
  @keyframes glow{0%,100%{box-shadow:0 0 20px var(--gglow);}50%{box-shadow:0 0 44px var(--gglow),0 0 90px rgba(255,107,0,0.12);}}
  @keyframes gradMove{0%{background-position:0% 50%;}100%{background-position:200% 50%;}}
  @keyframes marquee{from{transform:translateX(0);}to{transform:translateX(-50%);}}
  @keyframes orb{0%,100%{transform:translate(0,0) scale(1);}50%{transform:translate(30px,-20px) scale(1.12);}}
  .fade-up{animation:fadeUp 0.5s ease both;}
  .fade-in{animation:fadeIn 0.3s ease forwards;}
  .pop{animation:pop 0.3s ease forwards;}
  .slide-down{animation:slideDown 0.25s ease forwards;}

  input,select,textarea{font-family:'Inter',sans-serif;}
  .inp{
    width:100%;background:var(--s1);border:1.5px solid var(--b2);
    border-radius:11px;color:var(--text);font-size:15px;padding:12px 15px;outline:none;
    transition:border-color 0.2s,box-shadow 0.2s,background 0.2s;appearance:none;
  }
  .inp:focus{border-color:var(--green);box-shadow:0 0 0 3px var(--gdim);background:var(--s2);}
  .inp::placeholder{color:var(--muted2);}
  select.inp{background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1l5 5 5-5' fill='none' stroke='%23ff9a3c' stroke-width='2' stroke-linecap='round'/></svg>");background-repeat:no-repeat;background-position:right 14px center;padding-right:38px!important;}
  .inp option{background:var(--s1);}

  .btn{
    background:linear-gradient(135deg,var(--green),#ff9a3c);color:#fff;border:none;
    border-radius:12px;font-family:'Inter',sans-serif;font-size:15px;font-weight:700;
    padding:13px 22px;cursor:pointer;transition:transform 0.15s,box-shadow 0.15s,opacity 0.15s;
  }
  .btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 10px 28px var(--gglow);}
  .btn:disabled{opacity:0.45;cursor:not-allowed;transform:none;}
  .btn-sm{padding:9px 16px;font-size:13px;border-radius:10px;}
  .btn-ghost{
    background:var(--s1);color:var(--muted);border:1.5px solid var(--b2);
    border-radius:11px;font-family:'Inter',sans-serif;font-size:14px;font-weight:600;
    padding:10px 18px;cursor:pointer;transition:all 0.18s;
  }
  .btn-ghost:hover{border-color:var(--green);color:var(--text);}

  .seg{display:flex;background:var(--s1);border-radius:11px;padding:4px;border:1.5px solid var(--border);}
  .seg-b{
    flex:1;padding:8px 6px;background:transparent;border:none;border-radius:8px;
    color:var(--muted);font-family:'Inter',sans-serif;font-size:13px;font-weight:600;
    cursor:pointer;transition:all 0.18s;white-space:nowrap;
  }
  .seg-b.on{background:var(--green);color:#fff;}

  .card{background:var(--card);border:1.5px solid var(--border);border-radius:18px;padding:20px;}
  .card-sm{background:var(--card);border:1.5px solid var(--border);border-radius:14px;padding:14px;}
  .glass{background:rgba(26,16,0,0.65);backdrop-filter:blur(18px);border:1.5px solid rgba(255,140,66,0.18);border-radius:24px;}

  .grad-text{
    background:linear-gradient(90deg,#fff,var(--green),var(--yellow),var(--green),#fff);
    background-size:200% auto;-webkit-background-clip:text;background-clip:text;
    -webkit-text-fill-color:transparent;animation:gradMove 6s linear infinite;
  }

  .nav-item{
    flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;
    padding:10px 4px;background:transparent;border:none;cursor:pointer;
    color:var(--muted);font-family:'Inter',sans-serif;font-size:10px;font-weight:600;
    transition:color 0.2s,transform 0.2s;
  }
  .nav-item:hover{transform:translateY(-2px);}
  .nav-item.on{color:var(--green);}
  .nav-icon{font-size:19px;line-height:1;}

  .del-btn{
    width:26px;height:26px;border-radius:7px;background:transparent;border:1.5px solid var(--b2);
    color:var(--muted);cursor:pointer;font-size:13px;display:flex;align-items:center;justify-content:center;
    transition:all 0.18s;flex-shrink:0;line-height:1;
  }
  .del-btn:hover{background:rgba(255,82,82,0.1);border-color:var(--red);color:var(--red);}

  .food-suggestion{padding:12px 15px;cursor:pointer;border-bottom:1px solid var(--border);transition:background 0.15s;display:flex;flex-direction:column;gap:4px;}
  .food-suggestion:hover{background:var(--s2);}
  .food-suggestion:last-child{border-bottom:none;}
  .macro-pill{display:inline-flex;align-items:center;gap:5px;background:var(--s1);border:1px solid var(--b2);border-radius:100px;padding:4px 10px;font-size:12px;}
  .typing-cur{display:inline-block;width:2px;height:0.9em;background:var(--green);margin-left:2px;vertical-align:middle;animation:blink 0.9s infinite;}
  .flag-card{display:flex;align-items:flex-start;gap:12px;padding:12px 14px;border-radius:12px;border:1.5px solid;}

  .landing-hero{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:100px 20px 40px;text-align:center;position:relative;overflow:hidden;}
  .landing-grid{
    position:absolute;inset:0;
    background-image:linear-gradient(rgba(255,107,0,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,107,0,0.05) 1px,transparent 1px);
    background-size:42px 42px;
    mask-image:radial-gradient(ellipse 80% 70% at 50% 50%,black 30%,transparent 100%);
    -webkit-mask-image:radial-gradient(ellipse 80% 70% at 50% 50%,black 30%,transparent 100%);
  }
  .orb{position:absolute;border-radius:50%;filter:blur(50px);animation:orb 12s ease-in-out infinite;pointer-events:none;}
  .feature-card{background:var(--card);border:1.5px solid var(--border);border-radius:18px;padding:22px;transition:all 0.3s;cursor:default;}
  .feature-card:hover{border-color:var(--green);transform:translateY(-5px);box-shadow:0 20px 44px rgba(255,107,0,0.12);}
  .ml-model-card{background:var(--s1);border:1.5px solid var(--b2);border-radius:14px;padding:18px;transition:all 0.25s;}
  .ml-model-card:hover{border-color:rgba(255,107,0,0.45);background:var(--s2);}
  .marquee{overflow:hidden;mask-image:linear-gradient(90deg,transparent,black 12%,black 88%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,black 12%,black 88%,transparent);}
  .marquee-track{display:flex;gap:12px;width:max-content;animation:marquee 28s linear infinite;}
  .chip{white-space:nowrap;background:var(--gdim);border:1px solid var(--gglow);color:var(--blue);border-radius:100px;padding:8px 18px;font-size:13px;font-weight:600;}
  details.faq{background:var(--card);border:1.5px solid var(--border);border-radius:14px;padding:16px 18px;transition:border-color 0.2s;}
  details.faq[open]{border-color:var(--green);}
  details.faq summary{cursor:pointer;font-weight:700;font-size:14px;list-style:none;display:flex;justify-content:space-between;align-items:center;}
  details.faq summary::-webkit-details-marker{display:none;}
  details.faq summary::after{content:"+";color:var(--green);font-size:20px;font-weight:400;}
  details.faq[open] summary::after{content:"–";}
  details.faq p{margin-top:10px;color:var(--muted);font-size:13px;line-height:1.7;}
  h1,h2{letter-spacing:-0.02em;}
`;
if (!document.getElementById("ftp-css")) {
  const sel = document.createElement("style");
  sel.id = "ftp-css";
  sel.textContent = css;
  document.head.appendChild(sel);
}

// ─── Storage (per-user scoped) ────────────────────────────────────────────────
let UID = "";
const setUID = (u) => { UID = u; };
const RAW = {
  get: (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del: (k) => { try { localStorage.removeItem(k); } catch {} },
};
const LS = {
  get: (k, d) => RAW.get(`ftp:${UID}:${k}`, d),
  set: (k, v) => RAW.set(`ftp:${UID}:${k}`, v),
};

// ─── Auth (accounts stored on this device, passwords hashed with PBKDF2) ──────
const enc = new TextEncoder();
const toHex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
const newSalt = () => toHex(crypto.getRandomValues(new Uint8Array(16)));
const normEmail = (e) => e.trim().toLowerCase();
async function hashPw(pw, salt) {
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(salt), iterations: 100000, hash: "SHA-256" }, key, 256);
  return toHex(bits);
}
const LEGACY = [["ftp_profile", "profile"], ["ftp_weights", "weights"], ["ftp_food", "food"], ["ftp_water", "water"], ["ftp_coach", "coach"], ["ftp_mealplan", "mealplan"], ["ftp_workout", "workout"]];

const Auth = {
  users: () => RAW.get("ftp_users", {}),
  current() {
    const e = RAW.get("ftp_session", null);
    const u = e && Auth.users()[e];
    return u ? { email: e, name: u.name } : null;
  },
  async signup(name, email, pw) {
    email = normEmail(email);
    const users = Auth.users();
    if (users[email]) throw new Error("An account with this email already exists. Try logging in.");
    const first = Object.keys(users).length === 0;
    const salt = newSalt();
    users[email] = { name: name.trim(), salt, hash: await hashPw(pw, salt), created: Date.now() };
    RAW.set("ftp_users", users);
    if (first) {
      // carry over data saved before accounts existed
      LEGACY.forEach(([oldK, newK]) => {
        const v = RAW.get(oldK, null);
        if (v !== null) { RAW.set(`ftp:${email}:${newK}`, v); RAW.del(oldK); }
      });
    }
    RAW.set("ftp_session", email);
    return { email, name: users[email].name };
  },
  async login(email, pw) {
    email = normEmail(email);
    const u = Auth.users()[email];
    if (!u) throw new Error("No account found for this email. Create one first.");
    if ((await hashPw(pw, u.salt)) !== u.hash) throw new Error("Wrong password. Please try again.");
    RAW.set("ftp_session", email);
    return { email, name: u.name };
  },
  logout() { RAW.del("ftp_session"); },
  deleteAccount(email) {
    const users = Auth.users();
    delete users[email];
    RAW.set("ftp_users", users);
    Object.keys(localStorage).filter((k) => k.startsWith(`ftp:${email}:`)).forEach((k) => localStorage.removeItem(k));
    RAW.del("ftp_session");
  },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const ymd = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const today = () => ymd(new Date());
const fmtDate = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
const greeting = () => { const h = new Date().getHours(); return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening"; };

function calcMeta(p) {
  let w = parseFloat(p.weight), h = parseFloat(p.height), age = parseInt(p.age);
  if (p.weightUnit === "lbs") w *= 0.453592;
  if (p.heightUnit === "in") h *= 2.54;
  if (!w || !h || !age) return null;
  const bmr = p.gender === "male" ? 10 * w + 6.25 * h - 5 * age + 5 : 10 * w + 6.25 * h - 5 * age - 161;
  const mult = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, veryActive: 1.9 };
  const tdee = Math.round(bmr * (mult[p.activity] || 1.55));
  let cals = { lose: Math.round(tdee - 500), maintain: tdee, gain: Math.round(tdee + 350) }[p.goal] || tdee;
  if (p.goal === "lose") {
    const floor = Math.min(p.gender === "male" ? 1500 : 1200, tdee); // never cut below a safe minimum
    cals = Math.max(cals, floor);
    if (w / (h / 100) ** 2 < 18.5) cals = tdee; // underweight: no deficit
  }
  const protein = Math.round(w * (p.goal === "gain" ? 2.2 : 1.8));
  const fat = Math.round((cals * 0.28) / 9);
  const carbs = Math.round((cals - protein * 4 - fat * 9) / 4);
  const fiber = p.gender === "male" ? 38 : 25;
  const sodium = 2300;
  const sugar = Math.round((cals * 0.05) / 4);
  const bmi = +(w / (h / 100) ** 2).toFixed(1);
  const bmiCat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese";
  const bmiColor = bmi < 18.5 ? "var(--blue)" : bmi < 25 ? "var(--green)" : bmi < 30 ? "var(--orange)" : "var(--red)";
  const water = +(w * 0.033).toFixed(1);
  return { cals, tdee, protein, fat, carbs, fiber, sodium, sugar, bmi, bmiCat, bmiColor, weightKg: w, water };
}

const SEEN = new Set();
function useTypewriter(text) {
  const [out, setOut] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!text) { setOut(""); setDone(false); return; }
    if (SEEN.has(text)) { setOut(text); setDone(true); return; }
    setOut(""); setDone(false);
    const step = Math.max(2, Math.ceil(text.length / 350));
    let i = 0;
    const iv = setInterval(() => {
      i += step;
      setOut(text.slice(0, i));
      if (i >= text.length) { clearInterval(iv); SEEN.add(text); setDone(true); }
    }, 14);
    return () => clearInterval(iv);
  }, [text]);
  return { out, done };
}

// ─── Groq API helper ──────────────────────────────────────────────────────────
async function callGroq(prompt, systemPrompt = "", opts = {}) {
  const apiKey = process.env.REACT_APP_GROQ_KEY;
  if (!apiKey) throw new Error("REACT_APP_GROQ_KEY is not set. Add it to your Netlify environment variables.");

  const messages = [];
  if (systemPrompt) messages.push({ role: "system", content: systemPrompt });
  messages.push({ role: "user", content: prompt });

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: "openai/gpt-oss-20b",
      messages,
      temperature: 0.7,
      max_tokens: opts.maxTokens || 2000, // reasoning models spend tokens "thinking" first
      reasoning_effort: "low",
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const msg = err?.error?.message || `HTTP ${res.status}`;
    if (res.status === 429) throw new Error("Rate limit reached. Please wait a minute and try again.");
    if (res.status === 401) throw new Error("Invalid Groq API key. Check REACT_APP_GROQ_KEY in Netlify.");
    throw new Error(msg);
  }

  const data = await res.json();
  const out = data?.choices?.[0]?.message?.content || "";
  if (!out.trim()) throw new Error("The AI returned an empty response. Please try again.");
  return out;
}

// ─── Small shared UI ──────────────────────────────────────────────────────────
function Bold({ text }) {
  return <>{text.split(/\*\*(.+?)\*\*/g).map((s, i) => (i % 2 ? <strong key={i} style={{ color: "var(--text)" }}>{s}</strong> : s))}</>;
}

function RichText({ text, color = "var(--green)", done = true }) {
  return (
    <div style={{ fontSize: 14, lineHeight: 1.85, color: "var(--muted)", whiteSpace: "pre-wrap" }}>
      {text.split(/^(##.+)$/m).map((p, i) =>
        p.startsWith("##") ? (
          <div key={i} style={{ color, fontFamily: "Outfit", fontWeight: 700, fontSize: 15, margin: "18px 0 6px" }}>{p.replace(/^##\s*/, "")}</div>
        ) : <Bold key={i} text={p} />
      )}
      {!done && <span className="typing-cur" style={{ background: color }} />}
    </div>
  );
}

function Spinner({ color = "var(--green)", size = 18 }) {
  return <div style={{ width: size, height: size, border: "2px solid var(--b2)", borderTopColor: color, borderRadius: "50%", animation: "spin 0.8s linear infinite", flexShrink: 0 }} />;
}

function ErrorBox({ children }) {
  return <div style={{ background: "rgba(255,82,82,0.1)", border: "1.5px solid rgba(255,82,82,0.3)", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "var(--red)", lineHeight: 1.6 }}>{children}</div>;
}

function Logo({ size = 17 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
      <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--green)", animation: "pulse 2s infinite", boxShadow: "0 0 10px var(--green)" }} />
      <span style={{ fontFamily: "Outfit", fontWeight: 900, fontSize: size, color: "var(--green)", letterSpacing: "-0.02em" }}>FitTrack AI</span>
    </div>
  );
}

// ─── Charts ───────────────────────────────────────────────────────────────────
function LineChart({ data, color = "var(--green)", height = 100, label = "c" }) {
  if (!data || data.length < 2)
    return <div style={{ height, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted)", fontSize: 13 }}>Log at least 2 days to see your chart</div>;
  const vals = data.map((d) => d.v);
  const mn = Math.min(...vals), mx = Math.max(...vals), range = mx - mn || 1;
  const W = 520, H = height;
  const px = (i) => (i / (data.length - 1)) * W;
  const py = (v) => H - ((v - mn) / range) * (H * 0.8) - H * 0.1;
  const path = data.map((d, i) => `${i === 0 ? "M" : "L"}${px(i).toFixed(1)},${py(d.v).toFixed(1)}`).join(" ");
  const area = path + ` L${W},${H} L0,${H} Z`;
  return (
    <div style={{ overflowX: "auto" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", minWidth: 200, display: "block" }}>
        <defs>
          <linearGradient id={`lg${label}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 0.5, 1].map((t) => (
          <line key={t} x1={0} y1={py(mn + t * range)} x2={W} y2={py(mn + t * range)} stroke="var(--b2)" strokeWidth={1} strokeDasharray="4 4" />
        ))}
        <path d={area} fill={`url(#lg${label})`} />
        <path d={path} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        {data.map((d, i) => <circle key={i} cx={px(i)} cy={py(d.v)} r={i === data.length - 1 ? 5 : 3} fill={color} />)}
      </svg>
    </div>
  );
}

function BarChart({ data, color, target, height = 90 }) {
  if (!data || data.length === 0)
    return <div style={{ height, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted)", fontSize: 13 }}>No data yet</div>;
  const mx = Math.max(...data.map((d) => d.v), target || 0, 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height }}>
      {data.slice(-14).map((d, i) => {
        const h = Math.max(4, (d.v / mx) * (height - 20));
        const over = target && d.v > target * 1.1;
        return (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
            <div style={{ width: "100%", height: h, borderRadius: "4px 4px 0 0", background: over ? "var(--orange)" : color, transition: "height 0.6s ease" }} />
            <span style={{ fontSize: 8, color: "var(--muted)", fontFamily: "JetBrains Mono" }}>{fmtDate(d.date)}</span>
          </div>
        );
      })}
    </div>
  );
}

function MacroBar({ label, current, target, color, unit = "g", showGrams = true }) {
  const pct = Math.min(100, target > 0 ? Math.round((current / target) * 100) : 0);
  const over = current > target * 1.05;
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(() => setW(pct), 100); return () => clearTimeout(t); }, [pct]);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <div style={{ width: 9, height: 9, borderRadius: 3, background: color, flexShrink: 0 }} />
          <span style={{ fontSize: 13, fontWeight: 500 }}>{label}</span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {showGrams && <span style={{ fontFamily: "JetBrains Mono", fontSize: 12, color: over ? "var(--orange)" : color }}>{current}{unit}</span>}
          <span style={{ fontFamily: "JetBrains Mono", fontSize: 11, color: "var(--muted)" }}>/ {target}{unit}</span>
          <span style={{ fontFamily: "JetBrains Mono", fontSize: 11, color: over ? "var(--orange)" : "var(--muted2)", minWidth: 34, textAlign: "right" }}>{pct}%</span>
        </div>
      </div>
      <div style={{ background: "var(--b2)", borderRadius: 5, height: 7, overflow: "hidden" }}>
        <div style={{ width: `${w}%`, height: "100%", borderRadius: 5, background: over ? "var(--orange)" : color, transition: "width 0.9s cubic-bezier(.22,1,.36,1)", boxShadow: over ? "0 0 8px rgba(255,140,66,0.4)" : `0 0 6px ${color}50` }} />
      </div>
    </div>
  );
}

function Ring({ pct, color, size = 70, stroke = 6, label, sub }) {
  const r = (size - stroke) / 2, circ = 2 * Math.PI * r;
  const [off, setOff] = useState(circ);
  useEffect(() => { const t = setTimeout(() => setOff(circ * (1 - Math.min(1, pct / 100))), 200); return () => clearTimeout(t); }, [pct, circ]);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--b2)" strokeWidth={stroke} />
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s cubic-bezier(.22,1,.36,1)" }} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 13, fontFamily: "JetBrains Mono", fontWeight: 700, color, lineHeight: 1 }}>{Math.round(pct)}%</span>
        </div>
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 12, fontWeight: 600, color }}>{label}</div>
        {sub && <div style={{ fontSize: 10, color: "var(--muted)" }}>{sub}</div>}
      </div>
    </div>
  );
}

function StreakRing({ streak }) {
  const max = 30, pct = Math.min(1, streak / max);
  const size = 100, stroke = 8, r = (size - stroke) / 2, circ = 2 * Math.PI * r;
  const [off, setOff] = useState(circ);
  useEffect(() => { const t = setTimeout(() => setOff(circ * (1 - pct)), 200); return () => clearTimeout(t); }, [pct, circ]);
  const color = streak >= 21 ? "var(--yellow)" : streak >= 7 ? "var(--green)" : streak >= 3 ? "var(--blue)" : "var(--muted)";
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--b2)" strokeWidth={stroke} />
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s cubic-bezier(.22,1,.36,1)" }} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 26, fontFamily: "JetBrains Mono", fontWeight: 700, color, lineHeight: 1 }}>{streak}</span>
          <span style={{ fontSize: 9, color: "var(--muted)", marginTop: 2 }}>day streak</span>
        </div>
      </div>
      <span style={{ fontSize: 12, color, fontWeight: 600 }}>
        {streak === 0 ? "Start now!" : streak < 3 ? "Keep going!" : streak < 7 ? "Great 🔥" : streak < 14 ? "On fire! 🔥🔥" : "Legend 👑"}
      </span>
    </div>
  );
}

function NutrientFlags({ weekAvg, targets }) {
  if (!weekAvg || !targets) return null;
  const flags = [];
  const W = "rgba(255,140,66,0.08)";
  if (weekAvg.protein < targets.protein * 0.8) flags.push({ icon: "⚠️", color: "var(--orange)", bg: W, label: "Low Protein", msg: `Avg ${weekAvg.protein}g vs ${targets.protein}g target. Add more chicken, eggs, paneer or Greek yogurt.` });
  if (weekAvg.carbs > targets.carbs * 1.2) flags.push({ icon: "📊", color: "var(--orange)", bg: W, label: "High Carbs", msg: `Avg ${weekAvg.carbs}g vs ${targets.carbs}g target. Swap some refined carbs for vegetables.` });
  if (weekAvg.fat > targets.fat * 1.2) flags.push({ icon: "🧈", color: "var(--orange)", bg: W, label: "High Fat", msg: `Avg ${weekAvg.fat}g vs ${targets.fat}g target. Watch portion sizes of oils and nuts.` });
  if (weekAvg.fiber < targets.fiber * 0.7) flags.push({ icon: "🥦", color: "var(--blue)", bg: "rgba(255,154,60,0.08)", label: "Low Fiber", msg: `Avg ${weekAvg.fiber}g vs ${targets.fiber}g goal. Add more vegetables, legumes, and whole grains.` });
  if (weekAvg.sodium > targets.sodium * 0.9) flags.push({ icon: "🧂", color: "var(--red)", bg: "rgba(255,82,82,0.08)", label: "High Sodium", msg: `Avg ${weekAvg.sodium}mg is near the ${targets.sodium}mg limit. Reduce processed foods and sauces.` });
  if (weekAvg.protein >= targets.protein * 0.9 && weekAvg.carbs <= targets.carbs * 1.1) flags.push({ icon: "✅", color: "var(--green)", bg: "rgba(255,107,0,0.07)", label: "Macros on track", msg: "Your protein and carbs are well balanced. Keep it up!" });
  if (flags.length === 0) return null;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {flags.map((f, i) => (
        <div key={i} className="flag-card" style={{ background: f.bg, borderColor: f.color + "40" }}>
          <span style={{ fontSize: 18, flexShrink: 0 }}>{f.icon}</span>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: f.color, marginBottom: 3 }}>{f.label}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>{f.msg}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function DonutChart({ protein, carbs, fat, size = 120 }) {
  const total = protein * 4 + carbs * 4 + fat * 9 || 1;
  const segs = [{ pct: ((protein * 4) / total) * 100, color: "var(--green)" }, { pct: ((carbs * 4) / total) * 100, color: "var(--blue)" }, { pct: ((fat * 9) / total) * 100, color: "var(--yellow)" }];
  const r = (size - 16) / 2, circ = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--b2)" strokeWidth={14} />
        {segs.map((s, i) => {
          const dash = (s.pct / 100) * circ;
          const el = <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={s.color} strokeWidth={14} strokeDasharray={`${dash} ${circ - dash}`} strokeDashoffset={-offset} />;
          offset += dash;
          return el;
        })}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: "JetBrains Mono", fontSize: 12, fontWeight: 700, lineHeight: 1 }}>{Math.round(total)}</span>
        <span style={{ fontSize: 9, color: "var(--muted)" }}>kcal</span>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// FOOD SEARCH
// ════════════════════════════════════════════════════════════════════════════════
function FoodSearch({ onAdd }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [serving, setServing] = useState("1");
  const debounceRef = useRef(null);
  const reqRef = useRef(0);
  const [searchErr, setSearchErr] = useState("");

  async function searchFood(q) {
    const id = ++reqRef.current; setSearchErr("");
    if (!q.trim() || q.length < 3) { setResults(null); return; }
    setLoading(true);
    try {
      const text = await callGroq(
        `Return ONLY a valid JSON array (no markdown, no extra text) of up to 5 common food matches for: "${q}"\n\nEach item must have these exact fields:\n{"name":"Food name","serving":"1 serving (Xg)","calories":0,"protein":0,"carbs":0,"fat":0,"fiber":0,"sugar":0,"sodium":0}\n\nAll numeric values must be integers. Use realistic nutrition data per serving. Return only the JSON array.`,
        "You are a nutrition database assistant. Always respond with valid JSON only, no markdown, no explanation.",
        { maxTokens: 1800 }
      );
      const m = text.match(/\[[\s\S]*\]/);
      if (id === reqRef.current) setResults(m ? JSON.parse(m[0]) : []);
    } catch (e) { if (id === reqRef.current) { setResults(null); setSearchErr(e.message); } }
    setLoading(false);
  }

  const handleChange = (e) => {
    const v = e.target.value;
    setQuery(v);
    setSelected(null);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => searchFood(v), 900);
  };
  const handleSelect = (food) => { reqRef.current++; setSelected(food); setResults(null); setQuery(food.name); };
  const s = parseFloat(serving) || 1;
  const handleAdd = () => {
    if (!selected) return;
    const k = (x) => Math.round((x || 0) * s);
    onAdd({ name: selected.name, serving: selected.serving, servings: s, calories: k(selected.calories), protein: k(selected.protein), carbs: k(selected.carbs), fat: k(selected.fat), fiber: k(selected.fiber), sugar: k(selected.sugar), sodium: k(selected.sodium) });
    setQuery(""); setSelected(null); setServing("1");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, position: "relative" }}>
      <div style={{ position: "relative" }}>
        <input className="inp" placeholder="🔍 Search food (e.g. banana, grilled chicken, oats)..." value={query} onChange={handleChange} style={{ paddingRight: 44 }} />
        {loading && <div style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)" }}><Spinner size={16} /></div>}
      </div>
      {results && results.length > 0 && (
        <div className="slide-down" style={{ background: "var(--s2)", border: "1.5px solid var(--b2)", borderRadius: 12, overflow: "hidden", zIndex: 50 }}>
          {results.map((food, i) => (
            <div key={i} className="food-suggestion" onClick={() => handleSelect(food)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{food.name}</span>
                <span style={{ fontFamily: "JetBrains Mono", fontSize: 13, color: "var(--green)" }}>{food.calories} kcal</span>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <span className="macro-pill"><span style={{ color: "var(--green)" }}>P</span> {food.protein}g</span>
                <span className="macro-pill"><span style={{ color: "var(--blue)" }}>C</span> {food.carbs}g</span>
                <span className="macro-pill"><span style={{ color: "var(--yellow)" }}>F</span> {food.fat}g</span>
                <span style={{ fontSize: 11, color: "var(--muted)", alignSelf: "center" }}>{food.serving}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      {results && results.length === 0 && !loading && <div style={{ fontSize: 13, color: "var(--muted)", padding: "8px 4px" }}>No results — try a different search term</div>}
      {searchErr && <ErrorBox>{searchErr}</ErrorBox>}
      {selected && (
        <div className="pop" style={{ background: "var(--gdim)", border: "1.5px solid var(--gglow)", borderRadius: 14, padding: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{selected.name}</div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>{selected.serving}</div>
            </div>
            <div style={{ fontFamily: "JetBrains Mono", fontSize: 20, fontWeight: 700, color: "var(--green)" }}>{Math.round(selected.calories * s)} kcal</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 14 }}>
            {[["Protein", "protein", "var(--green)", "g"], ["Carbs", "carbs", "var(--blue)", "g"], ["Fat", "fat", "var(--yellow)", "g"], ["Fiber", "fiber", "var(--purple)", "g"], ["Sugar", "sugar", "var(--pink)", "g"], ["Sodium", "sodium", "var(--orange)", "mg"]].map(([l, k, c, u]) => (
              <div key={l} style={{ background: "var(--s1)", borderRadius: 9, padding: "8px 10px" }}>
                <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 3 }}>{l}</div>
                <div style={{ fontFamily: "JetBrains Mono", fontSize: 14, fontWeight: 700, color: c }}>{Math.round((selected[k] || 0) * s)}<span style={{ fontSize: 10, fontWeight: 400 }}>{u}</span></div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ display: "flex", flex: 1, alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 13, color: "var(--muted)", whiteSpace: "nowrap" }}>Servings:</span>
              <input className="inp" type="number" step="0.5" min="0.5" value={serving} onChange={(e) => setServing(e.target.value)} style={{ padding: "10px 12px", fontSize: 14 }} />
            </div>
            <button className="btn btn-sm" onClick={handleAdd} style={{ whiteSpace: "nowrap" }}>+ Add to Log</button>
          </div>
        </div>
      )}
      {!selected && <ManualEntry onAdd={onAdd} />}
    </div>
  );
}

function ManualEntry({ onAdd }) {
  const empty = { name: "", calories: "", protein: "", carbs: "", fat: "", fiber: "", sugar: "", sodium: "" };
  const [open, setOpen] = useState(false);
  const [f, setF] = useState(empty);
  const u = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const n = (k) => parseInt(f[k]) || 0;
  const handleAdd = () => {
    if (!f.name || !f.calories) return;
    onAdd({ name: f.name, serving: "custom", servings: 1, calories: n("calories"), protein: n("protein"), carbs: n("carbs"), fat: n("fat"), fiber: n("fiber"), sugar: n("sugar"), sodium: n("sodium") });
    setF(empty); setOpen(false);
  };
  return (
    <div>
      <button className="btn-ghost" style={{ width: "100%", fontSize: 13 }} onClick={() => setOpen((o) => !o)}>{open ? "▲ Hide manual entry" : "✏️ Enter manually instead"}</button>
      {open && (
        <div className="slide-down" style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 10 }}>
          <input className="inp" placeholder="Food name *" value={f.name} onChange={(e) => u("name", e.target.value)} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[["calories", "Calories (kcal) *"], ["protein", "Protein (g)"], ["carbs", "Carbs (g)"], ["fat", "Fat (g)"], ["fiber", "Fiber (g)"], ["sugar", "Sugar (g)"], ["sodium", "Sodium (mg)"]].map(([k, l]) => (
              <input key={k} className="inp" type="number" placeholder={l} value={f[k]} onChange={(e) => u(k, e.target.value)} style={{ fontSize: 13 }} />
            ))}
          </div>
          <button className="btn btn-sm" disabled={!f.name || !f.calories} onClick={handleAdd}>+ Add Food</button>
        </div>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// LANDING PAGE
// ════════════════════════════════════════════════════════════════════════════════
function LandingPage({ onSignup, onLogin, onAbout }) {
  const features = [
    { icon: "🥗", title: "Smart Nutrition Tracking", desc: "Search any food with AI and log it in seconds. Calories, macros, fiber, sugar and sodium — all in one clean daily view." },
    { icon: "🤖", title: "AI Nutrition Coach", desc: "Get coaching built from your real numbers: what you ate this week, where you're off target, and the one change that matters most." },
    { icon: "🍽️", title: "7-Day Meal Plans", desc: "Tell it your diet style and what to avoid. Get a full week of meals matched to your calorie and macro targets." },
    { icon: "💪", title: "Workout Recommender", desc: "Plans shaped by your level, equipment, schedule and goal — warm-up, sets, reps, rest and recovery included." },
    { icon: "📊", title: "Nutrient Intelligence", desc: "Rule-based flags watch your 7-day averages and warn you about low protein, high sodium, low fiber and more." },
    { icon: "🔥", title: "Streaks & Progress", desc: "Daily streaks, BMI, weight charts and progress rings keep you honest and keep you coming back." },
  ];
  const steps = [
    ["01", "Create your account", "Sign up with an email and password. Takes under a minute."],
    ["02", "Set your targets", "Enter your body stats and goal. We calculate your daily calories and macros."],
    ["03", "Track and improve", "Log meals, weight and water. Let the AI coach and planners do the thinking."],
  ];
  const faqs = [
    ["Where is my data stored?", "On your own device, inside your browser. FitTrack AI has no server database. AI features send only what each request needs (a food search, or your goal, targets and weekly averages) to Groq to generate a reply."],
    ["Is it free?", "Yes. The AI features run through the Groq API, which can occasionally rate-limit — if that happens, wait a minute and retry."],
    ["How are my targets calculated?", "With the Mifflin-St Jeor equation for BMR, scaled by your activity level and adjusted for your goal."],
  ];
  const chips = ["AI food search", "Macro tracking", "Weekly meal plans", "Workout plans", "AI coaching", "Streaks", "Water tracker", "BMI & weight charts", "Nutrient flags"];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", overflowX: "hidden" }}>
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(15,9,0,0.82)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--border)", padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Logo />
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-ghost" style={{ padding: "8px 14px", fontSize: 13 }} onClick={onAbout}>About</button>
          <button className="btn-ghost" style={{ padding: "8px 16px", fontSize: 13 }} onClick={onLogin}>Log in</button>
          <button className="btn btn-sm" onClick={onSignup}>Sign up</button>
        </div>
      </div>

      <div className="landing-hero">
        <div className="landing-grid" />
        <div className="orb" style={{ top: "12%", left: "6%", width: 320, height: 320, background: "radial-gradient(circle,rgba(255,107,0,0.18),transparent 70%)" }} />
        <div className="orb" style={{ bottom: "10%", right: "6%", width: 280, height: 280, background: "radial-gradient(circle,rgba(255,209,102,0.12),transparent 70%)", animationDelay: "-6s" }} />

        <div className="fade-up" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 26, background: "var(--gdim)", border: "1px solid var(--gglow)", borderRadius: 100, padding: "7px 18px", animation: "float 4s ease-in-out infinite" }}>
          <span style={{ fontSize: 14 }}>✦</span>
          <span style={{ color: "var(--green)", fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", fontFamily: "Outfit" }}>AI-POWERED FITNESS & NUTRITION</span>
        </div>

        <h1 className="grad-text fade-up" style={{ fontFamily: "Outfit", fontWeight: 900, fontSize: "clamp(40px,9vw,84px)", lineHeight: 0.98, marginBottom: 22, maxWidth: 780, letterSpacing: "-0.03em" }}>
          Eat smarter.<br />Train harder.<br />Track everything.
        </h1>

        <p className="fade-up" style={{ color: "var(--muted)", fontSize: 18, maxWidth: 520, margin: "0 auto 38px", lineHeight: 1.75 }}>
          One calm dashboard for your meals, macros, workouts and progress — with an AI coach that reads your real data and tells you exactly what to fix.
        </p>

        <div className="fade-up" style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <button className="btn" style={{ fontSize: 16, padding: "16px 34px", animation: "glow 3s ease-in-out infinite" }} onClick={onSignup}>✦ Create free account</button>
          <button className="btn-ghost" style={{ fontSize: 15, padding: "16px 26px" }} onClick={onLogin}>I already have an account</button>
        </div>

        <div style={{ display: "flex", gap: 34, marginTop: 54, flexWrap: "wrap", justifyContent: "center" }}>
          {[["7", "Nutrients tracked"], ["7-day", "AI meal plans"], ["Local", "Logs stored on-device"]].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "JetBrains Mono", fontSize: 30, fontWeight: 700, color: "var(--green)" }}>{v}</div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <Gallery />
      <div className="marquee" style={{ padding: "10px 0 30px" }}>
        <div className="marquee-track">
          {[...chips, ...chips].map((c, i) => <span key={i} className="chip">{c}</span>)}
        </div>
      </div>

      <div style={{ maxWidth: 940, margin: "0 auto", padding: "40px 20px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 11, color: "var(--green)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 10 }}>Everything you need</div>
          <h2 style={{ fontFamily: "Outfit", fontWeight: 900, fontSize: "clamp(26px,5vw,42px)", lineHeight: 1.1 }}>Built for real, lasting results</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: 16 }}>
          {features.map((f) => (
            <div key={f.title} className="feature-card">
              <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 15, marginBottom: 8 }}>{f.title}</div>
              <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 940, margin: "0 auto", padding: "40px 20px" }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 11, color: "var(--blue)", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 10 }}>How it works</div>
          <h2 style={{ fontFamily: "Outfit", fontWeight: 900, fontSize: "clamp(24px,5vw,36px)" }}>Up and running in three steps</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 16 }}>
          {steps.map(([n, t, d]) => (
            <div key={n} className="glass" style={{ padding: 24, borderRadius: 18 }}>
              <div className="grad-text" style={{ fontFamily: "JetBrains Mono", fontSize: 34, fontWeight: 700, marginBottom: 8 }}>{n}</div>
              <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{t}</div>
              <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>{d}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "40px 20px" }}>
        <h2 style={{ fontFamily: "Outfit", fontWeight: 900, fontSize: 28, textAlign: "center", marginBottom: 24 }}>Questions, answered</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {faqs.map(([q, a]) => (
            <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 620, margin: "0 auto 60px", padding: "20px 20px 0", textAlign: "center" }}>
        <div className="glass" style={{ padding: "42px 30px" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🚀</div>
          <h2 style={{ fontFamily: "Outfit", fontWeight: 900, fontSize: 28, marginBottom: 10 }}>Ready to start?</h2>
          <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 24, lineHeight: 1.7 }}>Create your account, set your goal, and log your first meal today.</p>
          <button className="btn" style={{ fontSize: 16, padding: "15px 36px" }} onClick={onSignup}>✦ Get started free</button>
        </div>
      </div>

      <div style={{ textAlign: "center", padding: "0 20px 40px", color: "var(--muted2)", fontSize: 12 }}>
        FitTrack AI · Logs stored on your device · AI requests go to Groq
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// AUTH PAGE (login + signup)
// ════════════════════════════════════════════════════════════════════════════════
function AuthPage({ mode, setMode, onBack, onAuthed }) {
  const [f, setF] = useState({ name: "", email: "", pw: "", pw2: "" });
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const signup = mode === "signup";
  const u = (k, v) => { setF((p) => ({ ...p, [k]: v })); setErr(""); };
  const score = [f.pw.length >= 8, /[a-z]/.test(f.pw) && /[A-Z]/.test(f.pw), /\d/.test(f.pw), /[^A-Za-z0-9]/.test(f.pw)].filter(Boolean).length;
  const strength = [["Too weak", "var(--red)"], ["Weak", "var(--red)"], ["Okay", "var(--orange)"], ["Good", "var(--yellow)"], ["Strong", "var(--green)"]][f.pw ? score : 0];

  async function submit() {
    if (busy) return;
    if (signup && !f.name.trim()) return setErr("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) return setErr("Enter a valid email address.");
    if (f.pw.length < 6) return setErr("Password must be at least 6 characters.");
    if (signup && f.pw !== f.pw2) return setErr("Passwords don't match.");
    setBusy(true);
    try {
      onAuthed(signup ? await Auth.signup(f.name, f.email, f.pw) : await Auth.login(f.email, f.pw));
    } catch (e) {
      setErr(e.message);
      setBusy(false);
    }
  }
  const onEnter = (e) => e.key === "Enter" && submit();

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20, position: "relative", overflow: "hidden" }}>
      <div className="landing-grid" />
      <div className="orb" style={{ top: "8%", left: "10%", width: 300, height: 300, background: "radial-gradient(circle,rgba(255,107,0,0.16),transparent 70%)" }} />
      <div style={{ width: "100%", maxWidth: 430, position: "relative" }}>
        <button className="btn-ghost" style={{ marginBottom: 22, fontSize: 13 }} onClick={onBack}>← Back</button>
        <div className="glass fade-up" style={{ padding: "34px 28px" }}>
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <Logo size={20} />
            <h1 style={{ fontFamily: "Outfit", fontWeight: 900, fontSize: 27, margin: "18px 0 6px" }}>{signup ? "Create your account" : "Welcome back"}</h1>
            <p style={{ color: "var(--muted)", fontSize: 13 }}>{signup ? "Start tracking in under a minute." : "Log in to pick up where you left off."}</p>
          </div>

          <div className="seg" style={{ marginBottom: 20 }}>
            <button className={`seg-b ${!signup ? "on" : ""}`} onClick={() => { setMode("login"); setErr(""); }}>Log in</button>
            <button className={`seg-b ${signup ? "on" : ""}`} onClick={() => { setMode("signup"); setErr(""); }}>Sign up</button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {signup && <Fld label="Your name"><input className="inp" placeholder="Aryan" value={f.name} onChange={(e) => u("name", e.target.value)} onKeyDown={onEnter} autoComplete="name" /></Fld>}
            <Fld label="Email"><input className="inp" type="email" placeholder="you@email.com" value={f.email} onChange={(e) => u("email", e.target.value)} onKeyDown={onEnter} autoComplete="email" /></Fld>
            <Fld label="Password">
              <div style={{ position: "relative" }}>
                <input className="inp" type={show ? "text" : "password"} placeholder="At least 6 characters" value={f.pw} onChange={(e) => u("pw", e.target.value)} onKeyDown={onEnter} autoComplete={signup ? "new-password" : "current-password"} style={{ paddingRight: 48 }} />
                <button type="button" onClick={() => setShow((s) => !s)} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: 16 }} title={show ? "Hide" : "Show"}>{show ? "🙈" : "👁️"}</button>
              </div>
              {signup && f.pw && (
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 4 }}>
                  <div style={{ flex: 1, height: 5, background: "var(--b2)", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ width: `${(score / 4) * 100}%`, height: "100%", background: strength[1], transition: "all 0.3s" }} />
                  </div>
                  <span style={{ fontSize: 11, color: strength[1], fontWeight: 600, minWidth: 54, textAlign: "right" }}>{strength[0]}</span>
                </div>
              )}
            </Fld>
            {signup && <Fld label="Confirm password"><input className="inp" type={show ? "text" : "password"} placeholder="Repeat password" value={f.pw2} onChange={(e) => u("pw2", e.target.value)} onKeyDown={onEnter} autoComplete="new-password" /></Fld>}

            {err && <ErrorBox>{err}</ErrorBox>}

            <button className="btn" style={{ width: "100%", marginTop: 4 }} onClick={submit} disabled={busy}>
              {busy ? "⏳ Please wait…" : signup ? "✦ Create account" : "✦ Log in"}
            </button>
          </div>

          <div style={{ marginTop: 22, padding: 14, background: "var(--s1)", borderRadius: 12, border: "1px solid var(--b2)", fontSize: 12, color: "var(--muted)", lineHeight: 1.7 }}>
            <strong style={{ color: "var(--text)" }}>Privacy:</strong> accounts and data are stored only in this browser (passwords are salted and hashed, never saved in plain text). Use the same device and browser to log back in.
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// ABOUT PAGE
// ════════════════════════════════════════════════════════════════════════════════
function AboutPage({ onBack }) {
  const models = [
    ["Deep Neural Network (DNN)", "🧠", "var(--green)", "Calorie & Macro Prediction", "A multi-layer feedforward network that predicts macro breakdowns (protein, carbs, fats, fiber, sodium) from a food description.", "Input → 4 hidden layers (ReLU) → Output regression"],
    ["Collaborative Filtering", "🤝", "var(--blue)", "Meal Recommendations", "Matrix factorization on user-meal interaction patterns to surface meals that match similar users' preferences and your macros.", "User-item matrix → SVD → Latent factors"],
    ["LSTM", "📈", "var(--purple)", "Trend Forecasting", "Recurrent network that captures temporal patterns in nutrition and weight logs to forecast trajectory and flag drift early.", "Sequential log input → LSTM cells → Dense output"],
    ["Random Forest", "🌳", "var(--orange)", "Nutrient Flag Classification", "Ensemble of decision trees that classifies 7-day nutrient averages into safe, borderline, or risky zones.", "Feature vector → 200 trees → Majority vote"],
    ["Content-Based Filtering", "🔍", "var(--pink)", "Food Search & Matching", "TF-IDF vectors of food names combined with nutrient-profile similarity to rank food matches against your targets.", "Text + nutrient vector → Cosine similarity → Ranking"],
    ["K-Means Clustering", "⚡", "var(--yellow)", "User Segmentation", "Unsupervised clustering of users by activity and dietary patterns into fitness personas for tailored benchmarks.", "K=8 clusters → Centroid assignment → Persona label"],
  ];
  const phases = [
    ["1. Business Understanding", "🎯", "Define fitness goals and translate them into measurable calorie, macro and activity targets."],
    ["2. Data Understanding", "🔎", "Collect nutrition logs, weight history and preferences; explore macro distributions and eating patterns."],
    ["3. Data Preparation", "⚙️", "Clean logs, normalize nutrient values, engineer time-series features and handle missing data."],
    ["4. Modeling", "🧬", "Design and tune the model architecture for prediction, forecasting, classification and segmentation."],
    ["5. Evaluation", "📊", "Validate on held-out data: RMSE for prediction, F1 for classification, relevance@K for recommendations."],
    ["6. Deployment", "🚀", "Ship the app on Netlify with Groq-powered AI features and on-device storage."],
  ];
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", paddingBottom: 60 }}>
      <div style={{ background: "rgba(15,9,0,0.92)", borderBottom: "1px solid var(--border)", padding: "14px 18px", display: "flex", alignItems: "center", gap: 12, position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(20px)" }}>
        <button className="btn-ghost" style={{ padding: "7px 12px", fontSize: 13 }} onClick={onBack}>← Back</button>
        <Logo size={15} />
      </div>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "28px 18px" }}>
        <div className="glass" style={{ textAlign: "center", marginBottom: 28, padding: "34px 20px" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🏋️‍♂️</div>
          <h1 className="grad-text" style={{ fontFamily: "Outfit", fontWeight: 900, fontSize: "clamp(26px,5vw,40px)", marginBottom: 12 }}>FitTrack AI</h1>
          <p style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.8, maxWidth: 520, margin: "0 auto" }}>
            A fitness and nutrition tracker that pairs rule-based health calculations with an LLM-powered coach, meal planner and workout recommender.
          </p>
        </div>

        <div style={{ background: "rgba(255,107,0,0.06)", border: "1.5px solid rgba(255,107,0,0.2)", borderRadius: 14, padding: "14px 16px", marginBottom: 32 }}>
          <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>
            <strong style={{ color: "var(--green)" }}>What runs today:</strong> daily targets use the Mifflin-St Jeor equation, nutrient flags use threshold rules on your 7-day averages, and the coach, food search, meal plans and workouts are generated by an LLM (Groq, openai/gpt-oss-20b). The models below describe the research architecture the project is designed around.
          </p>
        </div>

        <div style={{ marginBottom: 40 }}>
          <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 11, color: "var(--green)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 6 }}>Research architecture</div>
          <h2 style={{ fontFamily: "Outfit", fontWeight: 900, fontSize: 24, marginBottom: 20 }}>6 ML models in the design</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {models.map(([name, icon, color, use, desc, arch]) => (
              <div key={name} className="ml-model-card">
                <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `${color}15`, border: `1.5px solid ${color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 4 }}>
                      <span style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 15 }}>{name}</span>
                      <span style={{ background: `${color}20`, color, border: `1px solid ${color}40`, borderRadius: 100, padding: "2px 10px", fontSize: 11, fontWeight: 700, fontFamily: "JetBrains Mono" }}>{use}</span>
                    </div>
                    <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7, marginBottom: 8 }}>{desc}</p>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "var(--s2)", borderRadius: 8, padding: "5px 10px", flexWrap: "wrap" }}>
                      <span style={{ fontSize: 10, color: "var(--muted2)", fontFamily: "JetBrains Mono" }}>ARCH:</span>
                      <span style={{ fontSize: 11, color, fontFamily: "JetBrains Mono" }}>{arch}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 40 }}>
          <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 11, color: "var(--blue)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 6 }}>Methodology</div>
          <h2 style={{ fontFamily: "Outfit", fontWeight: 900, fontSize: 24, marginBottom: 8 }}>CRISP-DM Framework</h2>
          <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.7, marginBottom: 20 }}>
            The project follows the <strong style={{ color: "var(--text)" }}>Cross-Industry Standard Process for Data Mining (CRISP-DM)</strong>, an iterative methodology for data science projects.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 12 }}>
            {phases.map(([phase, icon, desc]) => (
              <div key={phase} style={{ background: "var(--s1)", border: "1.5px solid var(--b2)", borderRadius: 14, padding: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 10, background: "var(--gdim)", border: "1px solid var(--gglow)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{icon}</div>
                  <span style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 13, color: "var(--green)" }}>{phase}</span>
                </div>
                <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--yellow)", marginBottom: 14 }}>🛠️ Tech Stack</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[["Frontend", "React"], ["Styling", "CSS-in-JS, custom design system"], ["AI API", "Groq — openai/gpt-oss-20b"], ["Hosting", "Netlify (CD via GitHub)"], ["Accounts & storage", "Browser localStorage + PBKDF2"], ["Build", "react-scripts (CRA)"]].map(([k, v]) => (
              <div key={k} style={{ background: "var(--s1)", borderRadius: 10, padding: "10px 13px" }}>
                <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 3, textTransform: "uppercase", letterSpacing: "0.07em" }}>{k}</div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// PLAN OUTPUT (shared by meal + workout)
// ════════════════════════════════════════════════════════════════════════════════
function PlanOutput({ plan, loading, color, loadingText, onRegen }) {
  const { out, done } = useTypewriter(plan);
  if (!out && !loading) return null;
  return (
    <div className="card">
      {loading && !out && (
        <div style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--muted)", fontSize: 14, padding: "12px 0" }}>
          <Spinner color={color} />{loadingText}
        </div>
      )}
      {out && <RichText text={out} color={color} done={done} />}
      {plan && done && <button className="btn-ghost" style={{ width: "100%", marginTop: 14 }} onClick={onRegen} disabled={loading}>🔄 Regenerate Plan</button>}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// AI MEAL PLAN GENERATOR
// ════════════════════════════════════════════════════════════════════════════════
function MealPlanGenerator({ profile, meta }) {
  const [prefs, setPrefs] = useState({ diet: "balanced", meals: "3", exclude: "", focus: "general" });
  const [plan, setPlan] = useState(() => LS.get("mealplan", ""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const u = (k, v) => setPrefs((p) => ({ ...p, [k]: v }));

  async function generatePlan() {
    if (!meta || loading) return;
    setLoading(true); setError(""); setPlan("");
    const prompt = `Create a detailed 7-day meal plan for this person:

Profile: ${profile.age}yo ${profile.gender}, goal: ${profile.goal}, activity: ${profile.activity}
Daily targets: ${meta.cals} kcal | ${meta.protein}g protein | ${meta.carbs}g carbs | ${meta.fat}g fat | ${meta.fiber}g fiber
Diet style: ${prefs.diet}
Meals per day: ${prefs.meals}
Foods to exclude: ${prefs.exclude || "none"}
Focus: ${prefs.focus}

Format each day as:
## Day N — [Theme]
**Breakfast:** [meal] (~Xcal | Pg P | Cg C | Fg F)
**Lunch:** [meal] (~Xcal | Pg P | Cg C | Fg F)
${prefs.meals !== "3" ? "**Snack:** [meal] (~Xcal | Pg P | Cg C | Fg F)\n" : ""}**Dinner:** [meal] (~Xcal | Pg P | Cg C | Fg F)
**Daily total:** ~Xcal | Pg P | Cg C | Fg F

Keep meals practical, realistic, and within ±100kcal of the daily target. Keep each meal description short (one line). After day 7, add:
## 💡 Meal Prep Tips
3 practical tips for preparing these meals efficiently.`;
    try {
      const text = await callGroq(prompt, "You are an expert nutritionist and meal planning specialist. Create detailed, realistic meal plans with accurate nutrition information.", { maxTokens: 6000 });
      setPlan(text);
      LS.set("mealplan", text);
    } catch (e) { setError(`Error: ${e.message}`); }
    setLoading(false);
  }

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Banner id={IMG.salad} title="Eat well, effortlessly" sub="A full week of meals matched to your targets" />
      <div className="card" style={{ border: "1.5px solid rgba(255,154,60,0.25)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,var(--blue),transparent)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: "var(--bdim)", border: "1.5px solid var(--bglow)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🍽️</div>
          <div>
            <div style={{ fontFamily: "Outfit", fontWeight: 800, fontSize: 16 }}>AI Meal Plan Generator</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>A full week of meals matched to your targets</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Fld label="Diet style">
              <select className="inp" value={prefs.diet} onChange={(e) => u("diet", e.target.value)} style={{ fontSize: 13, padding: "10px 12px" }}>
                <option value="balanced">Balanced</option>
                <option value="high-protein">High Protein</option>
                <option value="low-carb">Low Carb / Keto</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="vegan">Vegan</option>
                <option value="mediterranean">Mediterranean</option>
                <option value="intermittent-fasting">Intermittent Fasting</option>
              </select>
            </Fld>
            <Fld label="Meals per day">
              <div className="seg">{["2", "3", "4"].map((v) => <button key={v} className={`seg-b ${prefs.meals === v ? "on" : ""}`} onClick={() => u("meals", v)}>{v}</button>)}</div>
            </Fld>
          </div>
          <Fld label="Foods to exclude (optional)">
            <input className="inp" placeholder="e.g. gluten, dairy, nuts, shellfish..." value={prefs.exclude} onChange={(e) => u("exclude", e.target.value)} style={{ fontSize: 13 }} />
          </Fld>
          <Fld label="Focus">
            <div className="seg">{[["general", "General"], ["budget", "Budget"], ["quick", "Quick"], ["gourmet", "Gourmet"]].map(([v, l]) => <button key={v} className={`seg-b ${prefs.focus === v ? "on" : ""}`} onClick={() => u("focus", v)} style={{ fontSize: 12 }}>{l}</button>)}</div>
          </Fld>
          <button className="btn" onClick={generatePlan} disabled={loading || !meta} style={{ marginTop: 4 }}>
            {loading ? "⏳ Generating your plan..." : "✦ Generate 7-Day Meal Plan"}
          </button>
          {!meta && <div style={{ fontSize: 13, color: "var(--orange)", textAlign: "center" }}>⚠️ Complete your profile first to generate a plan.</div>}
          {error && <ErrorBox>{error}</ErrorBox>}
        </div>
      </div>
      <PlanOutput plan={plan} loading={loading} color="var(--blue)" loadingText="Crafting your personalized meal plan…" onRegen={generatePlan} />
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// WORKOUT RECOMMENDER
// ════════════════════════════════════════════════════════════════════════════════
function WorkoutRecommender({ profile, meta }) {
  const [prefs, setPrefs] = useState({ level: "intermediate", days: "4", equipment: "gym", focus: "balanced", duration: "45" });
  const [plan, setPlan] = useState(() => LS.get("workout", ""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const u = (k, v) => setPrefs((p) => ({ ...p, [k]: v }));

  async function generateWorkout() {
    if (!meta || loading) return;
    setLoading(true); setError(""); setPlan("");
    const prompt = `Create a detailed ${prefs.days}-day weekly workout plan for this person:

Profile: ${profile.age}yo ${profile.gender}, goal: ${profile.goal}, activity: ${profile.activity}
BMI: ${meta.bmi} (${meta.bmiCat})
Fitness level: ${prefs.level}
Equipment: ${prefs.equipment}
Session duration: ${prefs.duration} minutes
Focus: ${prefs.focus}

Format the plan as:
## 🗓️ Weekly Schedule Overview
(brief 1-line schedule)

## Day N — [Muscle Group / Type]
**Warm-up (5 min):** [warm-up]
**Main workout:**
- Exercise 1: X sets × Y reps (rest Zs) — [brief tip]
- Exercise 2: X sets × Y reps (rest Zs) — [brief tip]
(continue for 5-7 exercises)
**Cool-down (5 min):** [stretches]
**Est. calories burned:** ~X kcal

After all workout days add:
## 💡 Recovery & Nutrition Tips
3 specific tips linking their nutrition targets to performance.
## ⚠️ Safety Notes
2-3 important safety reminders for their fitness level.`;
    try {
      const text = await callGroq(prompt, "You are an expert personal trainer and strength coach. Create detailed, safe, and effective workout programs tailored to individual needs.", { maxTokens: 5000 });
      setPlan(text);
      LS.set("workout", text);
    } catch (e) { setError(`Error: ${e.message}`); }
    setLoading(false);
  }

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Banner id={IMG.gym} title="Train with a plan" sub="Built around your goal and your equipment" />
      <div className="card" style={{ border: "1.5px solid rgba(167,139,250,0.25)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,var(--purple),transparent)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: "rgba(167,139,250,0.08)", border: "1.5px solid rgba(167,139,250,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>💪</div>
          <div>
            <div style={{ fontFamily: "Outfit", fontWeight: 800, fontSize: 16 }}>AI Workout Recommender</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>A training plan built around your goal and gear</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Fld label="Fitness level">
            <div className="seg">{[["beginner", "Beginner"], ["intermediate", "Intermediate"], ["advanced", "Advanced"]].map(([v, l]) => <button key={v} className={`seg-b ${prefs.level === v ? "on" : ""}`} onClick={() => u("level", v)} style={{ fontSize: 12 }}>{l}</button>)}</div>
          </Fld>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Fld label="Days per week">
              <div className="seg">{["3", "4", "5", "6"].map((v) => <button key={v} className={`seg-b ${prefs.days === v ? "on" : ""}`} onClick={() => u("days", v)}>{v}</button>)}</div>
            </Fld>
            <Fld label="Session length">
              <div className="seg">{[["30", "30m"], ["45", "45m"], ["60", "60m"]].map(([v, l]) => <button key={v} className={`seg-b ${prefs.duration === v ? "on" : ""}`} onClick={() => u("duration", v)}>{l}</button>)}</div>
            </Fld>
          </div>
          <Fld label="Available equipment">
            <select className="inp" value={prefs.equipment} onChange={(e) => u("equipment", e.target.value)} style={{ fontSize: 13, padding: "10px 12px" }}>
              <option value="none">No equipment (bodyweight only)</option>
              <option value="bands">Resistance bands + bodyweight</option>
              <option value="dumbbells">Dumbbells only</option>
              <option value="home">Home gym (dumbbells + bench + pull-up bar)</option>
              <option value="gym">Full gym access</option>
            </select>
          </Fld>
          <Fld label="Training focus">
            <div className="seg">{[["balanced", "Balanced"], ["strength", "Strength"], ["cardio", "Cardio"], ["hypertrophy", "Hypertrophy"]].map(([v, l]) => <button key={v} className={`seg-b ${prefs.focus === v ? "on" : ""}`} onClick={() => u("focus", v)} style={{ fontSize: 12 }}>{l}</button>)}</div>
          </Fld>
          <button className="btn" onClick={generateWorkout} disabled={loading || !meta} style={{ marginTop: 4, background: "linear-gradient(135deg,#7c3aed,var(--purple))" }}>
            {loading ? "⏳ Building your program..." : "✦ Generate Workout Plan"}
          </button>
          {!meta && <div style={{ fontSize: 13, color: "var(--orange)", textAlign: "center" }}>⚠️ Complete your profile first to generate a plan.</div>}
          {error && <ErrorBox>{error}</ErrorBox>}
        </div>
      </div>
      <PlanOutput plan={plan} loading={loading} color="var(--purple)" loadingText="Designing your personalized training program…" onRegen={generateWorkout} />
    </div>
  );
}

// ─── Rewards ──────────────────────────────────────────────────────────────────
const GOALS = [
  { id: "food", icon: "🍽️", label: "Log a meal", xp: 10, met: (d) => d.items > 0 },
  { id: "cals", icon: "🔥", label: "Calories within 85–110% of target", xp: 30, met: (d) => !!d.meta && d.cals >= d.meta.cals * 0.85 && d.cals <= d.meta.cals * 1.1 },
  { id: "protein", icon: "🥩", label: "Hit 90% of your protein target", xp: 25, met: (d) => !!d.meta && d.protein >= d.meta.protein * 0.9 },
  { id: "water", icon: "💧", label: "Reach your water target", xp: 20, met: (d) => d.water >= d.waterTarget },
  { id: "weight", icon: "⚖️", label: "Log your weight", xp: 10, met: (d) => !!d.weight },
];
const levelOf = (xp) => Math.floor(xp / 100) + 1;
const BADGES = [
  { id: "first", icon: "🌱", name: "First Step", desc: "Complete a daily goal", test: (s) => s.total >= 1 },
  { id: "s3", icon: "🔥", name: "3-Day Streak", desc: "Log 3 days in a row", test: (s) => s.streak >= 3 },
  { id: "s7", icon: "⚡", name: "Week Warrior", desc: "7-day streak", test: (s) => s.streak >= 7 },
  { id: "s14", icon: "🏅", name: "Fortnight Focus", desc: "14-day streak", test: (s) => s.streak >= 14 },
  { id: "s30", icon: "👑", name: "Monthly Legend", desc: "30-day streak", test: (s) => s.streak >= 30 },
  { id: "perfect", icon: "💎", name: "Perfect Day", desc: "Complete all 5 daily goals", test: (s) => s.perfect >= 1 },
  { id: "hydro", icon: "🌊", name: "Hydration Hero", desc: "Hit your water goal 7 times", test: (s) => s.count("water") >= 7 },
  { id: "protein", icon: "💪", name: "Protein Pro", desc: "Hit your protein goal 7 times", test: (s) => s.count("protein") >= 7 },
  { id: "lvl5", icon: "🚀", name: "Level 5", desc: "Reach level 5", test: (s, xp) => levelOf(xp) >= 5 },
];
const TITLES = ["Rookie", "Mover", "Grinder", "Athlete", "Beast", "Legend"];

function rewardStats(done, streak) {
  const keys = Object.keys(done);
  const count = (id) => keys.filter((k) => k.endsWith(`:${id}`)).length;
  return { streak, count, perfect: count("perfect"), total: keys.length - count("perfect") };
}

function useRewards(d, streak) {
  const [state, setState] = useState(() => LS.get("rewards", { xp: 0, done: {}, badges: {} }));
  const [toast, setToast] = useState("");
  const metIds = GOALS.filter((g) => g.met(d)).map((g) => g.id).join(",");

  useEffect(() => { LS.set("rewards", state); }, [state]);

  useEffect(() => {
    const day = today();
    const ids = metIds ? metIds.split(",") : [];
    const done = { ...state.done };
    const msgs = [];
    let gain = 0;
    GOALS.filter((g) => ids.includes(g.id) && !done[`${day}:${g.id}`]).forEach((g) => {
      done[`${day}:${g.id}`] = 1; gain += g.xp; msgs.push(`${g.icon} ${g.label}  +${g.xp} XP`);
    });
    if (ids.length === GOALS.length && !done[`${day}:perfect`]) {
      done[`${day}:perfect`] = 1; gain += 50; msgs.push("💎 Perfect day!  +50 XP");
    }
    const xp = state.xp + gain;
    const st = rewardStats(done, streak);
    const badges = { ...state.badges };
    BADGES.forEach((b) => {
      if (!badges[b.id] && b.test(st, xp)) { badges[b.id] = day; msgs.push(`${b.icon} Badge unlocked: ${b.name}`); }
    });
    if (!msgs.length) return;
    if (levelOf(xp) > levelOf(state.xp)) msgs.push(`⬆️ Level ${levelOf(xp)} reached!`);
    setState({ xp, done, badges });
    setToast(msgs.join("\n"));
  }, [metIds, streak, state]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 4500);
    return () => clearTimeout(t);
  }, [toast]);

  return { ...state, toast, dismiss: () => setToast(""), level: levelOf(state.xp) };
}

function RewardToast({ text, onClose }) {
  if (!text) return null;
  return (
    <div className="pop" onClick={onClose} style={{ position: "fixed", left: 12, right: 12, bottom: 88, maxWidth: 420, margin: "0 auto", zIndex: 400, background: "linear-gradient(135deg,#2a1500,#1a0e00)", border: "1.5px solid var(--green)", borderRadius: 16, padding: "14px 16px", boxShadow: "0 12px 40px rgba(255,107,0,0.3)", cursor: "pointer" }}>
      <div style={{ fontFamily: "Outfit", fontWeight: 800, fontSize: 13, color: "var(--yellow)", marginBottom: 6 }}>🎉 Reward earned!</div>
      <div style={{ fontSize: 13, lineHeight: 1.7, whiteSpace: "pre-line" }}>{text}</div>
    </div>
  );
}

function RewardsPage({ rewards, d }) {
  const { xp, level, done, badges } = rewards;
  const into = xp % 100;
  const day = today();
  const unlocked = BADGES.filter((b) => badges[b.id]).length;
  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Banner id={IMG.run} title="Earn XP. Unlock badges." sub="Small daily wins add up to big results" h={120} />
      <div className="card" style={{ position: "relative", overflow: "hidden", border: "1.5px solid rgba(255,107,0,0.25)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 70, height: 70, borderRadius: "50%", background: "linear-gradient(135deg,var(--green),var(--yellow))", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#1a0e00", flexShrink: 0 }}>
            <span style={{ fontSize: 10, fontWeight: 700 }}>LEVEL</span>
            <span style={{ fontFamily: "JetBrains Mono", fontSize: 26, fontWeight: 700, lineHeight: 1 }}>{level}</span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "Outfit", fontWeight: 800, fontSize: 18 }}>{TITLES[Math.min(level - 1, TITLES.length - 1)]}</div>
            <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8 }}>{xp} XP total · {100 - into} XP to level {level + 1}</div>
            <div style={{ background: "var(--b2)", borderRadius: 5, height: 8, overflow: "hidden" }}>
              <div style={{ width: `${into}%`, height: "100%", background: "linear-gradient(90deg,var(--green),var(--yellow))", transition: "width 0.8s ease" }} />
            </div>
          </div>
        </div>
      </div>
      <div className="card">
        <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--green)", marginBottom: 12 }}>🎯 Today's Goals</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {GOALS.map((g) => {
            const ok = done[`${day}:${g.id}`] || g.met(d);
            return (
              <div key={g.id} style={{ display: "flex", alignItems: "center", gap: 12, background: ok ? "var(--gdim)" : "var(--s1)", border: `1.5px solid ${ok ? "var(--gglow)" : "var(--b2)"}`, borderRadius: 12, padding: "10px 14px" }}>
                <span style={{ fontSize: 20 }}>{ok ? "✅" : g.icon}</span>
                <span style={{ flex: 1, fontSize: 13, color: ok ? "var(--text)" : "var(--muted)" }}>{g.label}</span>
                <span style={{ fontFamily: "JetBrains Mono", fontSize: 12, color: ok ? "var(--green)" : "var(--muted2)" }}>+{g.xp} XP</span>
              </div>
            );
          })}
          <div style={{ fontSize: 12, color: "var(--muted)", textAlign: "center", marginTop: 4 }}>
            {done[`${day}:perfect`] ? "💎 Perfect day bonus earned!" : "Finish all 5 for a +50 XP Perfect Day bonus"}
          </div>
        </div>
      </div>
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          <span style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--yellow)" }}>🏆 Badges</span>
          <span style={{ fontFamily: "JetBrains Mono", fontSize: 13, color: "var(--muted)" }}>{unlocked}/{BADGES.length}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 10 }}>
          {BADGES.map((b) => {
            const got = badges[b.id];
            return (
              <div key={b.id} style={{ background: "var(--s1)", border: `1.5px solid ${got ? "var(--gglow)" : "var(--b2)"}`, borderRadius: 14, padding: 14, textAlign: "center", opacity: got ? 1 : 0.45 }}>
                <div style={{ fontSize: 30, filter: got ? "none" : "grayscale(1)" }}>{got ? b.icon : "🔒"}</div>
                <div style={{ fontSize: 12, fontWeight: 700, marginTop: 6 }}>{b.name}</div>
                <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 3, lineHeight: 1.5 }}>{b.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Photos & topic banners (Unsplash; each falls back to a gradient if it fails to load) ───
const IMG = {
  meal: "photo-1490645935967-10de6ba17061",
  salad: "photo-1546069901-ba9599a7e63c",
  gym: "photo-1534438327276-14e5300c3a48",
  workout: "photo-1571019613454-1cb2f99b2d8b",
  run: "photo-1476480862126-209bfaa8edc8",
};
const photoUrl = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

function Photo({ id, h = 140, children, style }) {
  const [bad, setBad] = useState(false);
  return (
    <div style={{ position: "relative", height: h, borderRadius: 16, overflow: "hidden", background: "linear-gradient(135deg,#3a1d00,#1a0e00)", ...style }}>
      {!bad && <img src={photoUrl(id)} alt="" loading="lazy" onError={() => setBad(true)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(15,9,0,0.1),rgba(15,9,0,0.88))" }} />
      <div style={{ position: "relative", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 16, textAlign: "left" }}>{children}</div>
    </div>
  );
}

function Banner({ id, title, sub, h = 110 }) {
  return (
    <Photo id={id} h={h}>
      <div style={{ fontFamily: "Outfit", fontWeight: 800, fontSize: 19, lineHeight: 1.15 }}>{title}</div>
      {sub && <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 3 }}>{sub}</div>}
    </Photo>
  );
}

function Gallery() {
  const items = [[IMG.meal, "Eat", "Track every meal & macro"], [IMG.gym, "Train", "Plans for your level & gear"], [IMG.run, "Progress", "Streaks, XP & badges"]];
  return (
    <div style={{ maxWidth: 940, margin: "0 auto", padding: "10px 20px 30px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 14 }}>
      {items.map(([id, t, s]) => (
        <Photo key={t} id={id} h={200}>
          <div style={{ fontFamily: "Outfit", fontWeight: 800, fontSize: 22 }}>{t}</div>
          <div style={{ fontSize: 13, color: "var(--muted)" }}>{s}</div>
        </Photo>
      ))}
    </div>
  );
}

const TIPS = [
  ["Protein first", "Build each meal around a protein source. It keeps you full and protects muscle while cutting.", IMG.meal],
  ["Hydrate early", "Drink a glass of water when you wake up. Many people mistake thirst for hunger.", IMG.run],
  ["Lift with intent", "Add a rep or a little weight each week. Small progressive overload beats random hard days.", IMG.gym],
  ["Eat the colours", "Different coloured vegetables bring different micronutrients. Aim for 3 colours per plate.", IMG.salad],
  ["Sleep is training", "Muscle repair and appetite control both depend on 7–9 hours of sleep.", IMG.workout],
  ["Fibre for fullness", "Beans, oats and veg slow digestion and make a calorie target far easier to hit.", IMG.salad],
  ["Consistency wins", "A good-enough day you actually log beats a perfect day you skip.", IMG.run],
];
function DailyTip() {
  const [title, text, id] = TIPS[Math.floor(Date.now() / 86400000) % TIPS.length];
  return (
    <Photo id={id} h={150}>
      <div style={{ fontSize: 11, fontFamily: "Outfit", fontWeight: 700, color: "var(--yellow)", letterSpacing: "0.12em" }}>💡 TIP OF THE DAY</div>
      <div style={{ fontFamily: "Outfit", fontWeight: 800, fontSize: 18, margin: "3px 0" }}>{title}</div>
      <div style={{ fontSize: 12, color: "#e8d5c0", lineHeight: 1.55 }}>{text}</div>
    </Photo>
  );
}

// ════════════════════════════════════════════════════════════════════════════════
// ROOT: auth routing
// ════════════════════════════════════════════════════════════════════════════════
export default function FitTrackAI() {
  const [user, setUser] = useState(() => {
    const u = Auth.current();
    if (u) setUID(u.email);
    return u;
  });
  const [screen, setScreen] = useState("landing"); // landing | auth | about | app
  const [authMode, setAuthMode] = useState("login");

  const go = (mode) => { setAuthMode(mode); setScreen("auth"); };
  const onAuthed = (u) => { setUID(u.email); setUser(u); setScreen("app"); };
  const logout = () => { Auth.logout(); setUID(""); setUser(null); setScreen("landing"); };
  const deleteAccount = () => { Auth.deleteAccount(user.email); setUID(""); setUser(null); setScreen("landing"); };

  if (screen === "about") return <AboutPage onBack={() => setScreen(user ? "app" : "landing")} />;
  if (user) return <Tracker key={user.email} user={user} onLogout={logout} onDelete={deleteAccount} onAbout={() => setScreen("about")} />;
  if (screen === "auth") return <AuthPage mode={authMode} setMode={setAuthMode} onBack={() => setScreen("landing")} onAuthed={onAuthed} />;
  return <LandingPage onSignup={() => go("signup")} onLogin={() => go("login")} onAbout={() => setScreen("about")} />;
}

// ════════════════════════════════════════════════════════════════════════════════
// TRACKER (the main app, only for logged-in users)
// ════════════════════════════════════════════════════════════════════════════════
function Tracker({ user, onLogout, onDelete, onAbout }) {
  const [profile, setProfile] = useState(() => LS.get("profile", null));
  const [setupOpen, setSetupOpen] = useState(() => !LS.get("profile", null));

  const [weightLog, setWeightLog] = useState(() => LS.get("weights", []));
  const [foodLog, setFoodLog] = useState(() => LS.get("food", []));
  const [waterLog, setWaterLog] = useState(() => LS.get("water", []));

  const [page, setPage] = useState("dashboard");
  const [weightInput, setWeightInput] = useState("");
  const [waterInput, setWaterInput] = useState("");
  const [menu, setMenu] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);

  const [aiCoach, setAiCoach] = useState(() => LS.get("coach", ""));
  const [coachLoading, setCoachLoading] = useState(false);
  const [coachError, setCoachError] = useState("");
  const { out: coachOut, done: coachDone } = useTypewriter(aiCoach);

  useEffect(() => { LS.set("weights", weightLog); }, [weightLog]);
  useEffect(() => { LS.set("food", foodLog); }, [foodLog]);
  useEffect(() => { LS.set("water", waterLog); }, [waterLog]);
  useEffect(() => { if (profile) LS.set("profile", profile); }, [profile]);

  const firstName = user.name.split(" ")[0];
  const meta = profile ? calcMeta(profile) : null;

  const todayFoods = foodLog.find((r) => r.date === today())?.items || [];
  const todayNutrients = todayFoods.reduce(
    (a, i) => ({ calories: a.calories + (i.calories || 0), protein: a.protein + (i.protein || 0), carbs: a.carbs + (i.carbs || 0), fat: a.fat + (i.fat || 0), fiber: a.fiber + (i.fiber || 0), sugar: a.sugar + (i.sugar || 0), sodium: a.sodium + (i.sodium || 0) }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, sodium: 0 }
  );

  const todayW = weightLog.find((r) => r.date === today())?.v || null;
  const todayWater = waterLog.find((r) => r.date === today())?.v || 0;
  const waterTarget = meta ? +(meta.weightKg * 0.033).toFixed(1) : 2.5;

  const streak = useCallback(() => {
    const days = new Set([...weightLog, ...foodLog.filter((r) => r.items.length), ...waterLog].map((r) => r.date));
    const d = new Date();
    if (!days.has(ymd(d))) d.setDate(d.getDate() - 1); // today not logged yet: don't break the streak
    let s = 0;
    while (days.has(ymd(d))) { s++; d.setDate(d.getDate() - 1); }
    return s;
  }, [weightLog, foodLog, waterLog])();

  const rewardData = { meta, items: todayFoods.length, cals: todayNutrients.calories, protein: todayNutrients.protein, water: todayWater, waterTarget, weight: todayW };
  const rewards = useRewards(rewardData, streak);

  const weekAvg = useCallback(() => {
    const cutoff = ymd(new Date(Date.now() - 6 * 86400000));
    const recent = foodLog.filter((d) => d.date >= cutoff && d.items.length);
    if (!recent.length) return null;
    const keys = ["calories", "protein", "carbs", "fat", "fiber", "sodium"];
    const sum = Object.fromEntries(keys.map((k) => [k, 0]));
    recent.forEach((day) => day.items.forEach((i) => keys.forEach((k) => { sum[k] += i[k] || 0; })));
    return Object.fromEntries(keys.map((k) => [k, Math.round(sum[k] / recent.length)]));
  }, [foodLog])();

  function addFood(item) {
    setFoodLog((prev) => {
      const idx = prev.findIndex((r) => r.date === today());
      if (idx >= 0) { const u = [...prev]; u[idx] = { ...u[idx], items: [...u[idx].items, item] }; return u; }
      return [...prev, { date: today(), items: [item] }];
    });
  }
  function delFood(i) {
    setFoodLog((prev) => {
      const idx = prev.findIndex((r) => r.date === today());
      if (idx < 0) return prev;
      const u = [...prev]; const items = [...u[idx].items]; items.splice(i, 1); u[idx] = { ...u[idx], items }; return u;
    });
  }
  function addWeight() {
    const v = parseFloat(weightInput);
    if (!v) return;
    setWeightLog((prev) => [...prev.filter((r) => r.date !== today()), { date: today(), v }].sort((a, b) => (a.date > b.date ? 1 : -1)));
    setWeightInput("");
  }
  function addWater(v) {
    if (!v) return;
    setWaterLog((prev) => {
      const idx = prev.findIndex((r) => r.date === today());
      if (idx >= 0) { const u = [...prev]; u[idx] = { ...u[idx], v: +(u[idx].v + v).toFixed(2) }; return u; }
      return [...prev, { date: today(), v }];
    });
  }

  async function fetchCoach() {
    if (!meta || coachLoading) return;
    setCoachLoading(true); setAiCoach(""); setCoachError("");
    const wa = weekAvg;
    const prompt = `Analyze this user's REAL tracked fitness data and give specific, data-driven coaching in exactly 4 sections.

Profile: ${profile.age}yo ${profile.gender}, goal: ${profile.goal}, activity: ${profile.activity}
Targets: ${meta.cals} kcal | ${meta.protein}g protein | ${meta.carbs}g carbs | ${meta.fat}g fat | ${meta.fiber}g fiber
Current streak: ${streak} days
7-day averages: ${wa ? `${wa.calories} kcal | ${wa.protein}g protein | ${wa.carbs}g carbs | ${wa.fat}g fat | ${wa.fiber}g fiber | ${wa.sodium}mg sodium` : "Not enough data yet — give general advice based on their goal"}
Today's intake: ${todayNutrients.calories} kcal | ${todayNutrients.protein}g protein | ${todayNutrients.carbs}g carbs | ${todayNutrients.fat}g fat

Respond with EXACTLY these 4 headers and give specific, actionable advice under each:
## 📊 Nutrition Analysis
## 🎯 Focus This Week
## 💪 Training Tip
## 🔑 One Key Change`;
    try {
      const text = await callGroq(prompt, "You are an expert fitness and nutrition coach. Give specific, data-driven, motivating coaching advice based on the user's actual tracked numbers. Be direct and actionable.", { maxTokens: 3000 });
      setAiCoach(text);
      LS.set("coach", text);
    } catch (e) { setCoachError(e.message); }
    setCoachLoading(false);
  }

  if (setupOpen || !profile) {
    return <Setup name={firstName} initial={profile} onCancel={profile ? () => setSetupOpen(false) : null} onDone={(p) => { setProfile(p); LS.set("profile", p); setSetupOpen(false); }} />;
  }

  const calPct = meta ? Math.min(100, Math.round((todayNutrients.calories / meta.cals) * 100)) : 0;
  const waterPct = Math.min(100, Math.round((todayWater / waterTarget) * 100));
  const calChartData = foodLog.filter((r) => r.items.length).map((r) => ({ date: r.date, v: r.items.reduce((s, i) => s + (i.calories || 0), 0) }));
  const proteinChartData = foodLog.filter((r) => r.items.length).map((r) => ({ date: r.date, v: r.items.reduce((s, i) => s + (i.protein || 0), 0) }));
  const weightChartData = weightLog.map((r) => ({ date: r.date, v: r.v }));

  const navItems = [
    { v: "dashboard", l: "Home", icon: "📊" },
    { v: "log", l: "Log", icon: "✏️" },
    { v: "nutrients", l: "Nutrients", icon: "🥗" },
    { v: "coach", l: "AI Coach", icon: "🤖" },
    { v: "meals", l: "Meals", icon: "🍽️" },
    { v: "workout", l: "Workout", icon: "💪" },
    { v: "rewards", l: "Rewards", icon: "🏆" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", paddingBottom: 76 }}>
      {/* Header */}
      <div style={{ background: "rgba(15,9,0,0.92)", borderBottom: "1px solid var(--border)", padding: "12px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(20px)" }}>
        <Logo size={16} />
        <div style={{ display: "flex", gap: 8, alignItems: "center", position: "relative" }}>
          <div style={{ background: "var(--gdim)", border: "1px solid var(--gglow)", borderRadius: 100, padding: "5px 12px", fontFamily: "JetBrains Mono", fontWeight: 700, fontSize: 13, color: "var(--yellow)" }}>Lv {rewards.level}</div>
          <div style={{ background: "var(--gdim)", border: "1px solid var(--gglow)", borderRadius: 100, padding: "5px 12px", display: "flex", alignItems: "center", gap: 6 }}>
            <span>🔥</span>
            <span style={{ fontFamily: "JetBrains Mono", fontWeight: 700, color: "var(--green)", fontSize: 14 }}>{streak}</span>
          </div>
          <button onClick={() => setMenu((m) => !m)} title="Account" style={{ width: 36, height: 36, borderRadius: "50%", border: "1.5px solid var(--gglow)", background: "linear-gradient(135deg,var(--green),var(--blue))", color: "#fff", fontFamily: "Outfit", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
            {firstName.charAt(0).toUpperCase()}
          </button>
          {menu && (
            <div className="glass slide-down" style={{ position: "absolute", top: 46, right: 0, width: 230, padding: 14, borderRadius: 16, zIndex: 300 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{user.name}</div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 12, wordBreak: "break-all" }}>{user.email}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <button className="btn-ghost" style={{ fontSize: 13, textAlign: "left" }} onClick={() => { setMenu(false); setSetupOpen(true); }}>⚙️ Edit profile & goals</button>
                <button className="btn-ghost" style={{ fontSize: 13, textAlign: "left" }} onClick={() => { setMenu(false); onAbout(); }}>ℹ️ About</button>
                <button className="btn-ghost" style={{ fontSize: 13, textAlign: "left" }} onClick={onLogout}>🚪 Log out</button>
                {!confirmDel ? (
                  <button className="btn-ghost" style={{ fontSize: 12, textAlign: "left", color: "var(--red)" }} onClick={() => setConfirmDel(true)}>🗑️ Delete account & data</button>
                ) : (
                  <button className="btn-ghost" style={{ fontSize: 12, borderColor: "var(--red)", color: "var(--red)" }} onClick={onDelete}>Tap again to permanently delete</button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div style={{ maxWidth: 640, margin: "0 auto", padding: "18px 15px 0" }} onClick={() => menu && setMenu(false)}>

        {/* ═══ DASHBOARD ═══ */}
        {page === "dashboard" && (
          <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ background: "linear-gradient(135deg,#231100,#120a00)", border: "1.5px solid var(--border)", borderRadius: 22, padding: "22px 20px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -40, right: -40, width: 170, height: 170, borderRadius: "50%", background: "var(--gdim)", filter: "blur(40px)" }} />
              <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 4 }}>{new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</div>
              <div className="grad-text" style={{ fontFamily: "Outfit", fontWeight: 800, fontSize: 24, marginBottom: 4 }}>{greeting()}, {firstName}</div>
              <div style={{ fontSize: 14, color: "var(--muted)", marginBottom: 18 }}>
                {streak === 0 ? "Log something today to start your streak 🚀" : `Day ${streak} — ${streak < 3 ? "keep going! 💪" : streak < 7 ? "you're on a roll! 🔥" : "you're unstoppable! 👑"}`}
              </div>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center", justifyContent: "space-around" }}>
                <Ring pct={calPct} color="var(--green)" label="Cals" sub={`${todayNutrients.calories}/${meta?.cals}`} />
                <Ring pct={meta ? Math.min(100, Math.round((todayNutrients.protein / meta.protein) * 100)) : 0} color="var(--yellow)" label="Protein" sub={`${todayNutrients.protein}/${meta?.protein}g`} />
                <Ring pct={waterPct} color="var(--blue)" label="Water" sub={`${todayWater}/${waterTarget}L`} />
                <StreakRing streak={streak} />
              </div>
            </div>

            <div className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <span style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--green)" }}>Today's Nutrition</span>
                {todayNutrients.calories > 0 && <DonutChart protein={todayNutrients.protein} carbs={todayNutrients.carbs} fat={todayNutrients.fat} size={60} />}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <MacroBar label="Calories" current={todayNutrients.calories} target={meta?.cals || 2000} color="var(--green)" unit=" kcal" />
                <MacroBar label="Protein" current={todayNutrients.protein} target={meta?.protein || 150} color="var(--yellow)" />
                <MacroBar label="Carbohydrates" current={todayNutrients.carbs} target={meta?.carbs || 250} color="var(--blue)" />
                <MacroBar label="Fat" current={todayNutrients.fat} target={meta?.fat || 65} color="var(--orange)" />
                <MacroBar label="Fiber" current={todayNutrients.fiber} target={meta?.fiber || 30} color="var(--purple)" />
                <MacroBar label="Sodium" current={todayNutrients.sodium} target={meta?.sodium || 2300} color="var(--pink)" unit=" mg" />
              </div>
            </div>

            <DailyTip />

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {[{ l: "Weight", v: todayW ? `${todayW}` : "—", u: profile.weightUnit, c: "var(--green)" }, { l: "BMI", v: meta?.bmi, u: meta?.bmiCat, c: meta?.bmiColor }, { l: "Sugar", v: todayNutrients.sugar, u: `/ ${meta?.sugar || 50}g target`, c: todayNutrients.sugar > (meta?.sugar || 50) ? "var(--orange)" : "var(--yellow)" }].map((s) => (
                <div key={s.l} className="card-sm">
                  <div style={{ fontSize: 10, color: "var(--muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 5 }}>{s.l}</div>
                  <div style={{ fontFamily: "JetBrains Mono", fontSize: 20, fontWeight: 700, color: s.c, lineHeight: 1 }}>{s.v}</div>
                  <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 4 }}>{s.u}</div>
                </div>
              ))}
            </div>

            {weekAvg && (
              <div className="card">
                <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--yellow)", marginBottom: 14 }}>⚠️ Nutrition Flags (7-day avg)</div>
                <NutrientFlags weekAvg={weekAvg} targets={meta} />
              </div>
            )}

            <div className="card">
              <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--green)", marginBottom: 12 }}>📈 Weight History</div>
              <LineChart data={weightChartData} color="var(--green)" height={85} label="w" />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[{ icon: "🍽️", label: "AI Meal Plan", pg: "meals", color: "var(--blue)" }, { icon: "💪", label: "Workout Plan", pg: "workout", color: "var(--purple)" }].map((q) => (
                <button key={q.pg} onClick={() => setPage(q.pg)} style={{ background: "var(--card)", border: `1.5px solid ${q.color}30`, borderRadius: 14, padding: "16px 14px", cursor: "pointer", textAlign: "left", transition: "all 0.2s", color: "inherit" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = q.color; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = `${q.color}30`; e.currentTarget.style.transform = "none"; }}>
                  <div style={{ fontSize: 24, marginBottom: 6 }}>{q.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: q.color }}>{q.label}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>Generate with AI →</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ═══ LOG FOOD ═══ */}
        {page === "log" && (
          <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="card">
              <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--green)", marginBottom: 14 }}>🔍 Add Food</div>
              <FoodSearch onAdd={addFood} />
            </div>

            <div className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <span style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--blue)" }}>Today's Food Log</span>
                <span style={{ fontFamily: "JetBrains Mono", fontSize: 13, color: "var(--green)" }}>{todayNutrients.calories} kcal</span>
              </div>
              {todayFoods.length === 0 ? (
                <div style={{ color: "var(--muted)", fontSize: 13, textAlign: "center", padding: "20px 0" }}>No food logged today yet. Search above to add your first meal!</div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {todayFoods.map((item, i) => (
                    <div key={i} style={{ background: "var(--s1)", border: "1.5px solid var(--b2)", borderRadius: 12, padding: "12px 14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                        <div>
                          <div style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</div>
                          <div style={{ fontSize: 11, color: "var(--muted)" }}>{item.servings !== 1 ? `${item.servings}× ` : ""}{item.serving}</div>
                        </div>
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                          <span style={{ fontFamily: "JetBrains Mono", fontSize: 14, color: "var(--green)", fontWeight: 700 }}>{item.calories} kcal</span>
                          <button className="del-btn" onClick={() => delFood(i)}>×</button>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {[["P", item.protein, "var(--green)", "g"], ["C", item.carbs, "var(--blue)", "g"], ["F", item.fat, "var(--yellow)", "g"], ["Fiber", item.fiber, "var(--purple)", "g"], ["Na", item.sodium, "var(--orange)", "mg"]].map(([l, v, c, un]) => v > 0 && (
                          <span key={l} className="macro-pill"><span style={{ color: c, fontWeight: 700 }}>{l}</span><span style={{ color: "var(--muted)" }}>{v}{un}</span></span>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div style={{ background: "var(--gdim)", border: "1px solid var(--gglow)", borderRadius: 12, padding: "12px 14px" }}>
                    <div style={{ fontSize: 12, color: "var(--green)", fontWeight: 700, marginBottom: 8 }}>DAILY TOTAL</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {[["Calories", "calories", "cals", "var(--green)", "kcal"], ["Protein", "protein", "protein", "var(--yellow)", "g"], ["Carbs", "carbs", "carbs", "var(--blue)", "g"], ["Fat", "fat", "fat", "var(--orange)", "g"], ["Fiber", "fiber", "fiber", "var(--purple)", "g"], ["Sugar", "sugar", "sugar", "var(--pink)", "g"], ["Sodium", "sodium", "sodium", "var(--red)", "mg"]].map(([l, k, mk, c, un]) => {
                        const v = todayNutrients[k], t = meta?.[mk];
                        return (
                          <div key={l} style={{ background: "var(--s1)", borderRadius: 9, padding: "7px 10px", minWidth: 70 }}>
                            <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 2 }}>{l}</div>
                            <div style={{ fontFamily: "JetBrains Mono", fontSize: 13, fontWeight: 700, color: v > (t || 9999) * 1.05 ? "var(--orange)" : c }}>{v}<span style={{ fontSize: 9, fontWeight: 400 }}>{un}</span></div>
                            {t && <div style={{ fontSize: 9, color: "var(--muted2)" }}>/{t}{un}</div>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="card">
              <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--green)", marginBottom: 12 }}>⚖️ Log Weight</div>
              <div style={{ display: "flex", gap: 10 }}>
                <input className="inp" type="number" step="0.1" placeholder={`Weight in ${profile.weightUnit}`} value={weightInput} onChange={(e) => setWeightInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addWeight()} />
                <button className="btn btn-sm" onClick={addWeight}>Log</button>
              </div>
              {todayW && <div style={{ marginTop: 8, fontSize: 13, color: "var(--green)" }}>✓ Today: {todayW} {profile.weightUnit}</div>}
            </div>

            <div className="card">
              <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--blue)", marginBottom: 12 }}>💧 Log Water</div>
              <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
                {[0.25, 0.5, 0.75, 1].map((v) => <button key={v} className="btn-ghost" style={{ flex: "1 1 auto", fontSize: 13 }} onClick={() => addWater(v)}>+{v}L</button>)}
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <input className="inp" type="number" step="0.1" placeholder="Custom (L)" value={waterInput} onChange={(e) => setWaterInput(e.target.value)} />
                <button className="btn btn-sm" onClick={() => { addWater(parseFloat(waterInput) || 0); setWaterInput(""); }}>Add</button>
              </div>
              <div style={{ marginTop: 8, fontSize: 13, color: "var(--blue)" }}>💧 Today: {todayWater}L / {waterTarget}L</div>
            </div>
          </div>
        )}

        {/* ═══ NUTRIENTS ═══ */}
        {page === "nutrients" && (
          <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="card">
              <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--yellow)", marginBottom: 14 }}>📊 7-Day Nutrient Averages</div>
              {!weekAvg ? <div style={{ color: "var(--muted)", fontSize: 13 }}>Log food for at least 1 day to see averages.</div> : (
                <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                  <MacroBar label="Calories" current={weekAvg.calories} target={meta?.cals || 2000} color="var(--green)" unit=" kcal" />
                  <MacroBar label="Protein" current={weekAvg.protein} target={meta?.protein || 150} color="var(--yellow)" />
                  <MacroBar label="Carbohydrates" current={weekAvg.carbs} target={meta?.carbs || 250} color="var(--blue)" />
                  <MacroBar label="Fat" current={weekAvg.fat} target={meta?.fat || 65} color="var(--orange)" />
                  <MacroBar label="Fiber" current={weekAvg.fiber} target={meta?.fiber || 30} color="var(--purple)" />
                  <MacroBar label="Sodium" current={weekAvg.sodium} target={meta?.sodium || 2300} color="var(--pink)" unit=" mg" />
                </div>
              )}
            </div>
            <div className="card">
              <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--orange)", marginBottom: 14 }}>🚦 Nutrient Intelligence</div>
              {weekAvg ? <NutrientFlags weekAvg={weekAvg} targets={meta} /> : <div style={{ color: "var(--muted)", fontSize: 13 }}>Log food for a few days to get personalized flags.</div>}
            </div>
            <div className="card">
              <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--green)", marginBottom: 12 }}>📈 Calorie Trend</div>
              <BarChart data={calChartData} color="var(--green)" target={meta?.cals} height={90} />
            </div>
            <div className="card">
              <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--yellow)", marginBottom: 12 }}>🥩 Protein Trend</div>
              <LineChart data={proteinChartData} color="var(--yellow)" height={85} label="p" />
            </div>
            <div className="card">
              <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--blue)", marginBottom: 14 }}>🎯 Your Daily Targets</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[["Calories", `${meta?.cals} kcal`, "var(--green)"], ["Protein", `${meta?.protein}g`, "var(--yellow)"], ["Carbohydrates", `${meta?.carbs}g`, "var(--blue)"], ["Fat", `${meta?.fat}g`, "var(--orange)"], ["Fiber", `${meta?.fiber}g`, "var(--purple)"], ["Sugar", `<${meta?.sugar}g`, "var(--pink)"], ["Sodium", `<${meta?.sodium}mg`, "var(--red)"], ["Water", `${waterTarget}L`, "var(--blue)"]].map(([l, v, c]) => (
                  <div key={l} style={{ background: "var(--s1)", borderRadius: 11, padding: "11px 13px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 13, color: "var(--muted)" }}>{l}</span>
                    <span style={{ fontFamily: "JetBrains Mono", fontSize: 14, color: c, fontWeight: 700 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══ AI COACH ═══ */}
        {page === "coach" && (
          <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Banner id={IMG.workout} title="Your AI coach" sub="Advice from your real numbers" />
            <div className="card" style={{ border: "1.5px solid rgba(255,107,0,0.22)", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,var(--green),transparent)" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, background: "var(--gdim)", border: "1.5px solid var(--gglow)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🤖</div>
                <div>
                  <div style={{ fontFamily: "Outfit", fontWeight: 800, fontSize: 16 }}>AI Nutrition Coach</div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>Reads your real numbers, tells you what to fix</div>
                </div>
              </div>

              {!aiCoach && !coachLoading && !coachError && (
                <div style={{ textAlign: "center", padding: "20px 0" }}>
                  <div style={{ fontSize: 44, marginBottom: 12 }}>🎯</div>
                  <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7, maxWidth: 320, margin: "0 auto 20px" }}>Get personal coaching based on your actual calorie, protein, fiber and sodium data, {firstName}.</p>
                  <button className="btn" style={{ margin: "0 auto", display: "block" }} onClick={fetchCoach}>✦ Analyze My Nutrition</button>
                </div>
              )}

              {coachLoading && !coachOut && (
                <div style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--muted)", fontSize: 14, padding: "12px 0" }}>
                  <Spinner />Analyzing your nutrition data…
                </div>
              )}

              {coachError && (
                <div style={{ marginBottom: 12 }}>
                  <ErrorBox>
                    ⚠️ {coachError}
                    <div style={{ marginTop: 10 }}><button className="btn btn-sm" onClick={fetchCoach} disabled={coachLoading}>Try Again</button></div>
                  </ErrorBox>
                </div>
              )}

              {coachOut && <RichText text={coachOut} color="var(--green)" done={coachDone} />}
            </div>

            {(coachOut || coachLoading) && <button className="btn-ghost" style={{ width: "100%" }} onClick={fetchCoach} disabled={coachLoading}>🔄 Refresh Analysis</button>}

            <div className="card">
              <div style={{ fontFamily: "Outfit", fontWeight: 700, fontSize: 14, color: "var(--yellow)", marginBottom: 14 }}>📋 Your Data Summary</div>
              {[
                ["Current streak", `${streak} days`, "var(--yellow)"],
                ["Days food logged", foodLog.length, "var(--green)"],
                ["Total foods logged", foodLog.reduce((s, r) => s + r.items.length, 0), "var(--blue)"],
                ["7-day avg calories", weekAvg ? `${weekAvg.calories} kcal` : "—", "var(--green)"],
                ["7-day avg protein", weekAvg ? `${weekAvg.protein}g` : "—", "var(--yellow)"],
                ["7-day avg sodium", weekAvg ? `${weekAvg.sodium}mg` : "—", weekAvg?.sodium > (meta?.sodium || 2300) ? "var(--orange)" : "var(--blue)"],
              ].map(([l, v, c], i) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: i < 5 ? "1px solid var(--b2)" : "none" }}>
                  <span style={{ fontSize: 13, color: "var(--muted)" }}>{l}</span>
                  <span style={{ fontFamily: "JetBrains Mono", fontSize: 14, color: c, fontWeight: 700 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {page === "meals" && <MealPlanGenerator profile={profile} meta={meta} />}
        {page === "workout" && <WorkoutRecommender profile={profile} meta={meta} />}
        {page === "rewards" && <RewardsPage rewards={rewards} d={rewardData} />}
      </div>

      <RewardToast text={rewards.toast} onClose={rewards.dismiss} />
      {/* Bottom nav */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "rgba(15,9,0,0.96)", borderTop: "1px solid var(--border)", display: "flex", backdropFilter: "blur(20px)", zIndex: 200, paddingBottom: "env(safe-area-inset-bottom,0px)" }}>
        {navItems.map((n) => (
          <button key={n.v} className={`nav-item ${page === n.v ? "on" : ""}`} onClick={() => setPage(n.v)}>
            <span className="nav-icon">{n.icon}</span>
            {n.l}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Setup screen ─────────────────────────────────────────────────────────────
function Setup({ name, initial, onDone, onCancel }) {
  const [f, setF] = useState(initial || { age: "", gender: "male", weight: "", height: "", weightUnit: "kg", heightUnit: "cm", activity: "moderate", goal: "lose" });
  const u = (k, v) => setF((p) => ({ ...p, [k]: v }));
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <div style={{ background: "linear-gradient(180deg,#1f1000,var(--bg))", padding: "48px 24px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.08, backgroundImage: "radial-gradient(circle at 50% 60%,var(--green) 0%,transparent 70%)" }} />
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 18, background: "var(--gdim)", border: "1px solid var(--gglow)", borderRadius: 100, padding: "6px 18px" }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--green)", animation: "pulse 2s infinite" }} />
          <span style={{ color: "var(--green)", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", fontFamily: "Outfit" }}>{initial ? "EDIT PROFILE" : "ONE LAST STEP"}</span>
        </div>
        <h1 className="grad-text" style={{ fontFamily: "Outfit", fontWeight: 900, fontSize: "clamp(28px,7vw,44px)", lineHeight: 1.05, marginBottom: 10 }}>
          {initial ? "Update your targets" : `Welcome, ${name}!`}<br />{initial ? "" : "Let's set your goals"}
        </h1>
        <p style={{ color: "var(--muted)", fontSize: 15, maxWidth: 400, margin: "0 auto", lineHeight: 1.7 }}>We use these numbers to calculate your daily calories, macros and water target.</p>
      </div>
      <div style={{ maxWidth: 520, margin: "0 auto", padding: "0 20px 60px" }}>
        <div style={{ background: "var(--card)", border: "1.5px solid var(--border)", borderRadius: 22, padding: "28px 24px", display: "flex", flexDirection: "column", gap: 20 }}>
          <Sec label="Your Body">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Fld label="Age"><input className="inp" type="number" placeholder="25" value={f.age} onChange={(e) => u("age", e.target.value)} /></Fld>
              <Fld label="Gender">
                <div className="seg">{["male", "female"].map((g) => <button key={g} className={`seg-b ${f.gender === g ? "on" : ""}`} onClick={() => u("gender", g)}>{g === "male" ? "♂ Male" : "♀ Female"}</button>)}</div>
              </Fld>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 10, alignItems: "end" }}>
              <Fld label="Weight"><input className="inp" type="number" placeholder={f.weightUnit === "kg" ? "70" : "154"} value={f.weight} onChange={(e) => u("weight", e.target.value)} /></Fld>
              <div className="seg" style={{ minWidth: 88 }}>{["kg", "lbs"].map((x) => <button key={x} className={`seg-b ${f.weightUnit === x ? "on" : ""}`} onClick={() => u("weightUnit", x)}>{x}</button>)}</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 10, alignItems: "end" }}>
              <Fld label="Height"><input className="inp" type="number" placeholder={f.heightUnit === "cm" ? "175" : "69"} value={f.height} onChange={(e) => u("height", e.target.value)} /></Fld>
              <div className="seg" style={{ minWidth: 88 }}>{["cm", "in"].map((x) => <button key={x} className={`seg-b ${f.heightUnit === x ? "on" : ""}`} onClick={() => u("heightUnit", x)}>{x}</button>)}</div>
            </div>
          </Sec>
          <Sec label="Activity & Goal">
            <Fld label="Activity level">
              <select className="inp" value={f.activity} onChange={(e) => u("activity", e.target.value)}>
                <option value="sedentary">Sedentary (desk job)</option>
                <option value="light">Light (1–3 days/wk)</option>
                <option value="moderate">Moderate (3–5 days/wk)</option>
                <option value="active">Active (6–7 days/wk)</option>
                <option value="veryActive">Very Active / Athlete</option>
              </select>
            </Fld>
            <Fld label="Goal">
              <div className="seg">{[{ v: "lose", l: "🔥 Lose Fat" }, { v: "maintain", l: "⚖️ Maintain" }, { v: "gain", l: "💪 Build Muscle" }].map(({ v, l }) => <button key={v} className={`seg-b ${f.goal === v ? "on" : ""}`} onClick={() => u("goal", v)}>{l}</button>)}</div>
            </Fld>
          </Sec>
          <div style={{ display: "flex", gap: 10 }}>
            {onCancel && <button className="btn-ghost" onClick={onCancel}>Cancel</button>}
            <button className="btn" style={{ flex: 1 }} disabled={!f.age || !f.weight || !f.height} onClick={() => onDone(f)}>{initial ? "✦ Save changes" : "✦ Start Tracking"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Sec({ label, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 11, fontFamily: "Outfit", fontWeight: 700, color: "var(--green)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{label}</div>
      {children}
    </div>
  );
}

function Fld({ label, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
      {label && <label style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600 }}>{label}</label>}
      {children}
    </div>
  );
}
