const STAGES = ["A", "B", "C", "D", "E"];

const people = {
  gus: { name: "Gus Matias Dos Santos", initials: "GS", color: "#1f9d6a", role: "You · intensivist" },
  bot: { name: "CHASE", initials: "CH", color: "#1f7ae0", role: "Bot", bot: true },
  shirin: { name: "Shirin Miller", initials: "SM", color: "#c47b62", role: "Intensivist" },
  joseph: { name: "Joseph Baranoski", initials: "JB", color: "#6d8eae", role: "Charge RN" },
  jane: { name: "Dr. Jane Smith", initials: "JS", color: "#3d6fbf", role: "Attending" },
  ana: { name: "Dr. Ana Ruiz", initials: "AR", color: "#8d6cc2", role: "Cardiology" },
  kelly: { name: "Kelly Nguyen", initials: "KN", color: "#6d5bd0", role: "Care coordination" },
  priya: { name: "Priya Shah", initials: "PS", color: "#7c5cbf", role: "Shock team" },
  luis: { name: "Luis Ortega", initials: "LO", color: "#2f8f9d", role: "Respiratory therapy" },
  hannah: { name: "Hannah Cole", initials: "HC", color: "#c45b78", role: "Bedside RN" },
  marcus: { name: "Marcus Webb", initials: "MW", color: "#b07d3a", role: "Pharmacy" },
  elena: { name: "Elena Vasquez", initials: "EV", color: "#5b6ee1", role: "Clinical ops" }
};

const roster = ["gus", "bot", "shirin", "joseph", "jane", "ana", "kelly", "priya", "luis", "hannah", "marcus", "elena"];

const patients = {
  cagzel: {
    id: "cagzel",
    label: "CAG,ZEL · G.3E – G.114",
    name: "CAG,ZEL",
    age: 91,
    unit: "MedCity Denton · G.3E – G.114",
    mrn: "G00123361432",
    code: "Full Code",
    attending: "Dr. Jane Smith",
    complaint: "ICH",
    admit: "Admit 9/3 06:11 PM (7 days)",
    factors: [
      { label: "ALT", value: "45.0", time: "9/10 01:25 AM", tone: "lab" },
      { label: "Lactate", value: "1.9", time: "9/9 05:25 AM", tone: "lab" },
      { label: "MAP", value: "88", time: "9/10 02:00 PM", tone: "lab" },
      { label: "MED", value: "NOREPINPHRN", time: "9/11 12:30 AM", tone: "med" },
      { label: "PH", value: "7.47", time: "9/10 04:21 PM", tone: "lab" },
      { label: "SBP", value: "140", time: "9/10 02:00 PM", tone: "lab" }
    ],
    lastStage: null,
    detFrom: "A",
    detTo: "E",
    alerts: []
  },
  leetomas: {
    id: "leetomas",
    label: "LEE,TOMAS · G.2N – G.031",
    name: "LEE,TOMAS",
    age: 54,
    unit: "MedCity Denton · G.2N – G.031",
    mrn: "G00124010877",
    code: "Full Code",
    attending: "Dr. Ana Ruiz",
    complaint: "Cardiomyopathy",
    admit: "Admit 9/10 08:15 PM (1 day)",
    factors: [
      { label: "Lactate", value: "2.2", time: "9/11 05:30 AM", tone: "lab" },
      { label: "MAP", value: "70", time: "9/11 06:00 AM", tone: "lab" },
      { label: "PH", value: "7.31", time: "9/11 05:30 AM", tone: "lab" }
    ],
    lastStage: null,
    detFrom: "A",
    detTo: "E",
    alerts: []
  }
};

const NA_REASONS = [
  "Artifact / False positive",
  "Goals of care / Comfort care",
  "Known baseline / Chronic",
  "Already being managed",
  "Other clinical judgment"
];

const state = {
  nav: "messages",
  space: "chase",
  panelOpen: true,
  theme: "dark",
  patientId: "cagzel",
  newStage: "E",
  openSelect: null,
  popover: null,
  search: "",
  altId: "shock-huddle",
  seq: 1,
  drafts: {},
  formatOpen: false,
  call: { open: false, minimized: false, muted: false, video: true, hold: false, started: 0 },
  spaces: [
    { id: "chase", name: "CHASE Alerts", initials: "CH", color: "#1f7ae0", people: 12, time: "9:07 AM", preview: "CHASE Bot: SCAI Stage Escalation Alert", unread: 1, hash: true },
    { id: "shock", name: "Shock Team — MedCity Denton", initials: "ST", color: "#7c5cbf", people: 8, time: "8:54 AM", preview: "Gus: heading to G.3N now", unread: 0, hash: true },
    { id: "gus", name: "Gus Matias Dos Santos", initials: "GS", color: "#1f9d6a", people: 2, time: "Yesterday", preview: "Thanks — will review", unread: 0 },
    { id: "care", name: "Care Coordination", initials: "CC", color: "#6d5bd0", people: 6, time: "Yesterday", preview: "Kelly: census updated", unread: 0, hash: true },
    { id: "ops", name: "Clinical Ops Daily", initials: "CO", color: "#5b6ee1", people: 14, time: "Mon", preview: "Standup notes posted", unread: 0, hash: true }
  ],
  messages: {
    chase: [
      { id: "m1", author: "gus", text: "Morning team — anything new overnight on the G.3N patients?", time: "9:02 AM" },
      { id: "m2", author: "bot", text: "No alerts. Use the simulation panel to send one.", time: "9:07 AM" }
    ],
    shock: [
      { id: "s1", author: "gus", text: "Heading to G.3N now.", time: "8:54 AM" },
      { id: "s2", author: "priya", text: "Shock cart is outside 114. We'll hold the huddle until you're here.", time: "8:56 AM" }
    ],
    gus: [
      { id: "g1", author: "kelly", text: "Thanks — will review the overnight notes before rounds.", time: "Yesterday" }
    ],
    care: [
      { id: "c1", author: "kelly", text: "Census updated. Two ICU transfers expected after 3.", time: "Yesterday" }
    ],
    ops: [
      { id: "o1", author: "elena", text: "Standup notes posted. SCAI review stays on tomorrow's agenda.", time: "Mon" }
    ]
  },
  meetings: [
    { id: "shock-huddle", title: "Shock huddle", when: "Today · 4:30 PM", where: "MedCity Denton · G.3E", detail: "Bedside review for active SCAI alerts. Chase cards in CHASE Alerts are the source of truth." },
    { id: "scai-review", title: "SCAI review", when: "Tomorrow · 8:00 AM", where: "Clinical ops", detail: "Walk new overnight alerts and anything closed as not applicable." }
  ],
  calls: [
    { id: "shirin", name: "Shirin Miller", when: "Now", detail: "Video call" },
    { id: "joseph", name: "Joseph Baranoski", when: "Yesterday", detail: "Missed · Charge RN" }
  ]
};

const I = {
  message: '<path d="M5 6.5h14a2 2 0 0 1 2 2v7.2a2 2 0 0 1-2 2H10l-4.2 3.1c-.5.4-1.3 0-1.3-.7V8.5a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  meet: '<rect x="3.5" y="5" width="12" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M15.5 10.5 20.5 8v8l-5-2.5v-3Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  phone: '<path d="M8 4.5h2.2l1.2 3-1.6 1a12 12 0 0 0 5.7 5.7l1-1.6 3 1.2V16a2 2 0 0 1-2.2 2A14.5 14.5 0 0 1 6 6.7 2 2 0 0 1 8 4.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  person: '<circle cx="12" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5.5 19.2c.8-3 3.3-4.7 6.5-4.7s5.7 1.7 6.5 4.7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  plus: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  hash: '<path d="M9 4 7.5 20M16.5 4 15 20M4 9h16M5 15h16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  chev: '<path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  chevD: '<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  send: '<path d="M4 12h12M12 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  emoji: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8.5 10.2h.1M15.5 10.2h.1M8.6 14.2c.9 1.2 2.1 1.8 3.4 1.8s2.5-.6 3.4-1.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  paper: '<path d="M8 12.5V6.8A1.8 1.8 0 0 1 9.8 5h.2M8 12.5v4.2A1.8 1.8 0 0 0 9.8 18.5h6.4a1.8 1.8 0 0 0 1.8-1.8V8.2L14.2 4.5H9.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  mic: '<rect x="9" y="3.5" width="6" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7 11a5 5 0 0 0 10 0M12 16v3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  micOff: '<path d="M9 10V6.8a3 3 0 0 1 5.2-2M15 10.5V11a3 3 0 0 1-4.6 2.5M12 16v3.5M5 5l14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  video: '<rect x="3.5" y="6.5" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M14.5 10.5 20 8v8l-5.5-2.5v-3Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  sun: '<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  moon: '<path d="M15 3.8A7.2 7.2 0 1 0 20.2 14 5.6 5.6 0 0 1 15 3.8Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'
};

const EMOJIS = ["😀", "👍", "🙏", "✅", "⚠️", "🩺", "📈", "👀", "👏", "🤝", "😮", "📌", "❤️", "🏥", "💬", "👋"];

function svg(name) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${I[name]}</svg>`;
}
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function rank(stage) { return STAGES.indexOf(stage); }
function nextStage(stage) {
  const i = rank(stage);
  return i >= 0 && i < STAGES.length - 1 ? STAGES[i + 1] : null;
}
function pad(n) { return String(n).padStart(2, "0"); }
function stamp(d) {
  let h = d.getHours();
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${d.getMonth() + 1}/${d.getDate()}/${String(d.getFullYear()).slice(2)} ${h}:${pad(d.getMinutes())} ${ap}`;
}
function clock(d) {
  let h = d.getHours();
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${pad(d.getMinutes())} ${ap}`;
}
function elapsed() {
  if (!state.call.started) return "0:00";
  const s = Math.max(0, Math.floor((Date.now() - state.call.started) / 1000));
  return `${Math.floor(s / 60)}:${pad(s % 60)}`;
}
function patient() { return patients[state.patientId]; }
function findAlert(id) {
  for (const p of Object.values(patients)) {
    const hit = p.alerts.find((a) => a.id === id);
    if (hit) return { alert: hit, patient: p };
  }
  return null;
}
function latestAlert() {
  const list = patient().alerts;
  return list.length ? list[list.length - 1] : null;
}
function spaceById(id) { return state.spaces.find((s) => s.id === id); }
function blankDraft() {
  return { csmode: "", physician: "", notes: "", reason: "", rationale: "" };
}
function hereOf(alert) {
  if (!alert) return null;
  if (alert.status === "closed") return "closed";
  if (alert.status === "done") return "done";
  if (alert.status === "progress") return "progress";
  return "new";
}
function syncDet(p) {
  if (!p.lastStage) return;
  if (!p.detTo || rank(p.detTo) <= rank(p.lastStage)) p.detTo = nextStage(p.lastStage);
}

function renderNav() {
  const items = [
    ["messages", "message", "Messaging"],
    ["meetings", "meet", "Meetings"],
    ["calls", "phone", "Calling"],
    ["contacts", "person", "Contacts"]
  ];
  document.getElementById("rail").innerHTML = items.map(([id, icon, label]) => `
    <button type="button" class="rail-btn ${state.nav === id ? "active" : ""} ${id === "calls" && state.call.open ? "live" : ""}" data-nav="${id}" title="${label}" aria-label="${label}" ${state.nav === id ? 'aria-current="page"' : ""}>${svg(icon)}</button>
  `).join("") + `<div class="rail-spacer"></div>
    <button type="button" class="rail-btn rail-plus" data-popover="plus" title="Start a conversation" aria-label="Start a conversation">${svg("plus")}</button>`;
}

function renderSpaces() {
  const titles = { messages: "Spaces", meetings: "Meetings", calls: "Calls", contacts: "Contacts" };
  const q = state.search.trim().toLowerCase();
  let rows = "";
  if (state.nav === "messages") {
    const list = state.spaces.filter((s) => !q || s.name.toLowerCase().includes(q) || s.preview.toLowerCase().includes(q));
    rows = list.length ? list.map((s) => `
      <button type="button" class="space-row ${s.id === state.space ? "active" : ""}" data-space="${s.id}">
        <span class="avatar" style="background:${s.color}">${s.initials}</span>
        <span class="space-main">
          <span class="space-top"><span class="space-name">${esc(s.name)}</span><span class="space-time">${esc(s.time)}</span></span>
          <span class="space-bot"><span class="space-preview">${esc(s.preview)}</span>${s.unread ? `<span class="badge">${s.unread}</span>` : ""}</span>
        </span>
      </button>`).join("") : `<div class="empty-list">No matches</div>`;
  } else if (state.nav === "meetings") {
    rows = state.meetings.map((m) => `
      <button type="button" class="space-row ${m.id === state.altId ? "active" : ""}" data-alt="${m.id}">
        <span class="avatar" style="background:#1f6feb">📅</span>
        <span class="space-main"><span class="space-name">${esc(m.title)}</span><span class="space-preview">${esc(m.when)}</span></span>
      </button>`).join("");
  } else if (state.nav === "calls") {
    rows = state.calls.map((c) => `
      <button type="button" class="space-row ${c.id === state.altId ? "active" : ""}" data-alt="${c.id}">
        <span class="avatar" style="background:#1f9d6a">${esc(c.name.split(" ").map((p) => p[0]).slice(0, 2).join(""))}</span>
        <span class="space-main"><span class="space-top"><span class="space-name">${esc(c.name)}</span><span class="space-time">${esc(c.when)}</span></span><span class="space-preview">${esc(c.detail)}</span></span>
      </button>`).join("");
  } else {
    const list = roster.filter((id) => !q || people[id].name.toLowerCase().includes(q));
    rows = list.map((id) => {
      const p = people[id];
      return `<button type="button" class="space-row ${id === state.altId ? "active" : ""}" data-alt="${id}">
        <span class="avatar" style="background:${p.color}">${p.initials}</span>
        <span class="space-main"><span class="space-name">${esc(p.name)}</span><span class="space-preview">${esc(p.role)}</span></span>
      </button>`;
    }).join("");
  }
  const plus = state.nav === "messages" ? `<button type="button" class="head-btn" data-popover="plus" aria-label="Start a conversation">${svg("plus")}</button>` : "";
  document.getElementById("spaces").innerHTML = `
    <div class="col-head"><h1>${titles[state.nav]}</h1>${plus}</div>
    <div class="space-list">${rows}</div>`;
}

function renderThreadHead() {
  const el = document.getElementById("thread-head");
  if (state.nav === "messages") {
    const s = spaceById(state.space);
    el.innerHTML = `${s.hash ? `<span class="hash">${svg("hash")}</span>` : ""}<h1>${esc(s.name)}</h1>
      <button type="button" class="people-btn" data-popover="people">${s.people} people</button>`;
  } else if (state.nav === "meetings") {
    const m = state.meetings.find((x) => x.id === state.altId) || state.meetings[0];
    el.innerHTML = `<h1>${esc(m.title)}</h1>`;
  } else if (state.nav === "calls") {
    const c = state.calls.find((x) => x.id === state.altId) || state.calls[0];
    el.innerHTML = `<h1>${esc(c.name)}</h1>`;
  } else {
    const p = people[state.altId] || people.gus;
    el.innerHTML = `<h1>${esc(p.name)}</h1>`;
  }
}

function factorHTML(f) {
  return `<div class="factor"><span class="lbl">${esc(f.label)}</span><b class="${f.tone}">${esc(f.value)}</b><time>${esc(f.time)}</time></div>`;
}
function historyHTML(alert, owner) {
  const open = alert.historyOpen;
  const items = owner.alerts.map((a) => {
    let tone = "open";
    let status = "Open · not yet assessed";
    let note = "";
    if (a.status === "done") {
      tone = "ok";
      status = `Completed by Gus Matias · CSMODE ${a.assessment.csmode} · Physician engaged: ${a.assessment.physician}`;
      if (a.assessment.notes) note = `“${a.assessment.notes}”`;
    } else if (a.status === "closed") {
      tone = "closed";
      status = "Closed by Gus Matias · no assessment";
    }
    const kind = a.kind === "det" ? `Deteriorating · ${a.from} → ${a.to}` : `New · ${a.stage}`;
    const mine = a.id === alert.id ? ` · <span class="this-alert">this alert</span>` : "";
    return `<div class="hist"><span class="hist-dot ${tone}"></span><div>
      <div class="hist-title">${esc(a.stamp)} · ${esc(kind)}${mine}</div>
      <div class="hist-status ${tone}">${esc(status)}</div>
      ${note ? `<div class="hist-note">${esc(note)}</div>` : ""}
    </div></div>`;
  }).join("");
  return `<div class="history-bar"><span>ALERT HISTORY (${owner.alerts.length})</span>
    <button type="button" class="linkish" data-action="history" data-id="${alert.id}">${open ? "Hide" : "Show"}</button></div>
    ${open ? `<div class="history">${items}</div>` : ""}`;
}
function cardHTML(alert) {
  const hit = findAlert(alert.id);
  const p = hit.patient;
  const stageClass = alert.kind === "det" ? `stage-${alert.to}` : `stage-${alert.stage}`;
  const badges = alert.kind === "det"
    ? `<span class="stage-pip pip-${alert.from}">${alert.from}</span><span class="stage-arrow">→</span><span class="stage-pip pip-${alert.to}">${alert.to}</span>`
    : `<span class="stage-pip pip-${alert.stage}">${alert.stage}</span>`;
  const title = alert.kind === "det" ? "DETERIORATING" : "NEW PATIENT";
  let body = "";
  if (alert.status === "new") {
    body = `<div class="actions">
        <button type="button" class="btn" data-action="na" data-id="${alert.id}">Not Applicable</button>
        <button type="button" class="btn btn-primary" data-action="ack" data-id="${alert.id}">Acknowledge &amp; Assess</button>
      </div>
      <p class="hint">Acknowledging tells the team you own this alert and opens the bedside assessment.</p>`;
  } else if (alert.status === "progress") {
    const d = alert.draft;
    const ready = d.csmode && d.physician;
    const radio = (name, field, value) => `<label class="choice"><input type="radio" name="${name}-${alert.id}" data-draft="${field}" data-alert="${alert.id}" value="${esc(value)}" ${d[field] === value ? "checked" : ""}><span>${esc(value)}</span></label>`;
    body = `<div class="kicker">ASSESSMENT</div>
      <div class="assess">
        <div>
          <div class="q-title">CSMODE outcome *</div>
          ${["Positive", "Negative", "Not conducted"].map((v) => radio("csmode", "csmode", v)).join("")}
        </div>
        <div>
          <div class="q-title">Physician engaged? *</div>
          ${["Yes", "No"].map((v) => radio("phys", "physician", v)).join("")}
        </div>
      </div>
      <label class="notes-label" for="notes-${alert.id}">Care coordination notes</label>
      <textarea id="notes-${alert.id}" rows="3" data-draft="notes" data-alert="${alert.id}" placeholder="Internal team coordination only. Not part of the medical record.">${esc(d.notes)}</textarea>
      <div class="form-actions"><button type="button" class="btn btn-primary" data-action="share" data-id="${alert.id}" ${ready ? "" : "disabled"}>Share Assessment</button></div>`;
  } else if (alert.status === "na") {
    const d = alert.draft;
    body = `<div class="kicker">NOT APPLICABLE</div>
      <div class="q-title" style="margin-bottom:6px">Why isn't this actionable? *</div>
      <div class="na-list">
        ${NA_REASONS.map((v) => `<label class="choice"><input type="radio" name="why-${alert.id}" data-draft="reason" data-alert="${alert.id}" value="${esc(v)}" ${d.reason === v ? "checked" : ""}> ${esc(v)}</label>`).join("")}
      </div>
      <label class="notes-label" for="why-notes-${alert.id}">Rationale</label>
      <textarea id="why-notes-${alert.id}" rows="2" data-draft="rationale" data-alert="${alert.id}" placeholder="Brief rationale for the care team (optional).">${esc(d.rationale)}</textarea>
      <div class="form-actions split">
        <button type="button" class="btn" data-action="back" data-id="${alert.id}">Back</button>
        <button type="button" class="btn btn-primary" data-action="close-na" data-id="${alert.id}" ${d.reason ? "" : "disabled"}>Close as Not Applicable</button>
      </div>`;
  } else if (alert.status === "done") {
    const a = alert.assessment;
    body = `<div class="kicker">SUBMITTED RESPONSES</div>
      <dl class="kv">
        <dt>CSMODE</dt><dd>${esc(a.csmode)}</dd>
        <dt>Physician engaged</dt><dd>${esc(a.physician)}</dd>
        <dt>Notes</dt><dd>${esc(a.notes || "—")}</dd>
      </dl>`;
  } else if (alert.status === "closed") {
    body = `<div class="kicker">NOT APPLICABLE</div>
      <dl class="kv">
        <dt>Reason</dt><dd>${esc(alert.na.reason)}</dd>
        <dt>Rationale</dt><dd>${esc(alert.na.rationale || "—")}</dd>
      </dl>
      <div class="closed-by">Closed by Gus Matias · no assessment</div>`;
  }
  const settled = alert.status === "done" || alert.status === "closed";
  const patient = `<div class="ident">
        <div><div class="pname">${esc(p.name)} · ${p.age}</div><div class="punit">${esc(p.unit)}</div></div>
        <button type="button" class="linkish" data-action="chase" data-patient="${p.id}">Open Chase ↗</button>
      </div>
      <dl class="kv">
        <dt>MRN</dt><dd>${esc(p.mrn)}</dd>
        <dt>Code Status</dt><dd>${esc(p.code)}</dd>
        <dt>Attending</dt><dd>${esc(p.attending)}</dd>
        <dt>Chief Complaint</dt><dd>${esc(p.complaint)}</dd>
      </dl>
      <div class="kicker">CONTRIBUTING FACTORS</div>
      ${p.factors.map(factorHTML).join("")}`;
  return `<article class="card" id="card-${alert.id}">
    ${settled ? "" : `<div class="banner ${stageClass}">
      <div><div class="banner-title">${title}</div><div class="banner-sub">${esc(p.admit)}</div></div>
      <div class="banner-badges">${badges}</div>
    </div>`}
    <div class="card-body">
      ${settled ? "" : patient}
      ${body}
      ${historyHTML(alert, p)}
    </div>
  </article>`;
}

function messageHTML(m) {
  const author = people[m.author] || people.gus;
  const who = author.bot ? `${esc(author.name)} <span class="bot-tag">BOT</span>` : esc(author.name);
  let content = "";
  if (m.alertId) {
    const hit = findAlert(m.alertId);
    content = hit ? cardHTML(hit.alert) : "";
  } else if (m.file) {
    content = `<div class="file-chip">📎 ${esc(m.file)}</div>`;
  } else {
    content = `<div class="msg-text">${esc(m.text)}</div>`;
  }
  return `<div class="msg"><span class="avatar" style="background:${author.color}">${author.initials}</span>
    <div><div class="msg-meta"><span class="who">${who}</span><span class="when">${esc(m.time)}</span></div>${content}</div></div>`;
}

function renderMessages(opts = {}) {
  const el = document.getElementById("messages");
  const top = el.scrollTop;
  const msgs = state.messages[state.space] || [];
  el.innerHTML = msgs.map(messageHTML).join("");
  if (opts.bottom) el.scrollTop = el.scrollHeight;
  else el.scrollTop = top;
  if (opts.reveal) document.getElementById("card-" + opts.reveal)?.scrollIntoView({ block: "nearest" });
}

function renderAlt() {
  const el = document.getElementById("alt-view");
  if (state.nav === "messages") { el.innerHTML = ""; return; }
  if (state.nav === "meetings") {
    const m = state.meetings.find((x) => x.id === state.altId) || state.meetings[0];
    el.innerHTML = `<div class="detail"><h2>${esc(m.title)}</h2><div class="meta">${esc(m.when)} · ${esc(m.where)}</div><div class="detail-card"><p>${esc(m.detail)}</p></div></div>`;
  } else if (state.nav === "calls") {
    const c = state.calls.find((x) => x.id === state.altId) || state.calls[0];
    el.innerHTML = `<div class="detail"><h2>${esc(c.name)}</h2><div class="meta">${esc(c.detail)} · ${esc(c.when)}</div>
      <button type="button" class="btn btn-primary" data-action="open-call">Call</button></div>`;
  } else {
    const p = people[state.altId] || people.gus;
    el.innerHTML = `<div class="detail"><div class="person-row"><span class="avatar" style="background:${p.color}">${p.initials}</span><div><h2 style="margin:0">${esc(p.name)}</h2><div class="meta">${esc(p.role)}</div></div></div>
      <div class="detail-card">Direct messages with the CHASE team stay in Spaces. Assessment notes are posted on the alert card, not in the chart.</div></div>`;
  }
}

function renderComposer() {
  const wrap = document.getElementById("composer-wrap");
  if (!wrap.dataset.ready) {
    wrap.dataset.ready = "1";
    wrap.innerHTML = `
      <div class="format-bar" id="format-bar" hidden>
        <button type="button" data-format="**" title="Bold"><b>B</b></button>
        <button type="button" data-format="*" title="Italic"><i>I</i></button>
        <button type="button" data-format="~~" title="Strikethrough"><s>S</s></button>
        <button type="button" data-format="\`" title="Code">{"<>"}</button>
      </div>
      <form class="composer" id="composer-form">
        <textarea id="composer" rows="1" placeholder=""></textarea>
        <button type="button" class="tool" data-format-toggle title="Formatting" aria-label="Formatting"><b>T</b></button>
        <button type="button" class="tool" data-popover="emoji" title="Emoji" aria-label="Emoji">${svg("emoji")}</button>
        <button type="button" class="tool" id="attach-btn" title="Attach" aria-label="Attach">${svg("paper")}</button>
        <input id="file" type="file" hidden>
        <button type="submit" class="send-btn" id="send-btn" aria-label="Send" disabled>${svg("send")}</button>
      </form>`;
  }
  const s = spaceById(state.space);
  const box = document.getElementById("composer");
  box.placeholder = `Write a message to ${s ? s.name : "Webex"}`;
  if (document.activeElement !== box) box.value = state.drafts[state.space] || "";
  syncSend();
}

function syncSend() {
  const box = document.getElementById("composer");
  const btn = document.getElementById("send-btn");
  if (!box || !btn) return;
  const ready = box.value.trim().length > 0;
  btn.disabled = !ready;
  btn.classList.toggle("ready", ready);
}

function selectHTML(id, value, options, labelOf) {
  const open = state.openSelect === id;
  return `<div class="select">
    <button type="button" class="select-btn" data-select-toggle="${id}" aria-expanded="${open}">
      <span>${esc(labelOf(value))}</span>${svg("chevD")}
    </button>
    ${open ? `<div class="select-menu" role="listbox">${options.map((opt) => `
      <button type="button" role="option" data-select="${id}" data-value="${esc(opt)}" aria-selected="${opt === value}">${esc(labelOf(opt))}</button>`).join("")}</div>` : ""}
  </div>`;
}

function renderPanel() {
  const p = patient();
  const from = p.lastStage || p.detFrom;
  const to = p.detTo;
  const locked = Boolean(p.lastStage);
  const fromOpts = locked ? [p.lastStage] : STAGES;
  const toOpts = STAGES.filter((s) => rank(s) > rank(from));
  const atEnd = toOpts.length === 0;
  const latest = latestAlert();
  const here = hereOf(latest);
  const step = (key, dot, name, sub, button) => {
    const active = here === key;
    return `<div class="step ${active ? "here-" + key : ""}">
      <div class="step-top"><div><div class="step-name"><span class="dot dot-${key}"></span>${name}</div><div class="step-sub">${sub}</div></div>
      ${active ? `<span class="here-tag">YOU ARE HERE</span>` : ""}</div>
      ${button || ""}
    </div>`;
  };
  let tracker = "";
  if (!latest) {
    tracker = `<p class="empty-copy">No alert for this patient yet.</p>
      <div class="timeline-label">TIMELINE (0)</div>
      <p class="empty-copy">No alerts yet.</p>`;
  } else {
    const ackOn = latest.status === "new";
    const shareOn = latest.status === "progress";
    const naOn = latest.status === "new" || latest.status === "na";
    tracker = `<div class="field-label">LATEST CARD · WHERE YOU ARE</div>
      ${step("new", "", "New alert", "Waiting for bedside assessment", `<button type="button" class="step-btn" data-action="ack" data-id="${latest.id}" ${ackOn ? "" : "disabled"}>Acknowledge &amp; Assess ↓</button>`)}
      ${step("progress", "", "In progress", "Assessment form is open", `<button type="button" class="step-btn" data-action="auto-share" data-id="${latest.id}" ${shareOn ? "" : "disabled"}>Share Assessment (auto) ↓</button>`)}
      ${step("done", "", "Completed", "Assessment shared", "")}
      <p class="or">or, from New alert</p>
      <button type="button" class="step-btn" data-action="na" data-id="${latest.id}" ${naOn ? "" : "disabled"}>Not Applicable ↓</button>
      ${here === "closed" ? step("closed", "", "Closed · not applicable", "No bedside assessment", "") : ""}`;
  }
  const toValue = to && toOpts.includes(to) ? to : toOpts[0];
  const toControl = atEnd
    ? `<button type="button" class="select-btn" disabled><span>—</span></button>`
    : selectHTML("detTo", toValue, toOpts, (v) => `To ${v}`);
  const fromControl = locked
    ? `<button type="button" class="select-btn" disabled><span>From ${esc(from)}</span>${svg("chevD")}</button>`
    : selectHTML("detFrom", from, fromOpts, (s) => `From ${s}`);
  document.getElementById("panel").innerHTML = `
    <div class="col-head panel-head"><h1>Alert simulation</h1>
      <button type="button" class="head-btn" data-action="toggle-panel" aria-label="Hide alert simulation">${svg("chev")}</button>
    </div>
    <div class="panel-body">
      <div class="field-label">PATIENT</div>
      ${selectHTML("patient", p.id, Object.keys(patients), (id) => patients[id].label)}
      <div class="field-label">SEND AN ALERT</div>
      <div class="subhead">New to dashboard</div>
      ${selectHTML("stage", state.newStage, STAGES, (s) => `SCAI Stage ${s}`)}
      <button type="button" class="btn btn-primary btn-block stack-gap" data-action="send-new">Send new patient alert</button>
      <div class="subhead" style="margin-top:16px">Deterioration</div>
      <div class="det-row">
        ${fromControl}
        <span class="det-arrow">→</span>
        ${toControl}
      </div>
      <p class="fine">${atEnd ? "Already at Stage E – can’t deteriorate further." : "“From” uses this patient’s last known stage."}</p>
      <button type="button" class="btn btn-block" data-action="send-det" ${atEnd ? "disabled" : ""}>Send deterioration alert</button>
      ${tracker}
      <button type="button" class="btn btn-block" style="margin-top:16px" data-action="clear">Clear simulation</button>
    </div>`;
  document.getElementById("gear-btn").setAttribute("aria-pressed", state.panelOpen ? "true" : "false");
}

function renderCall() {
  const root = document.getElementById("call-root");
  const c = state.call;
  if (!c.open) { root.innerHTML = ""; return; }
  const thread = document.getElementById("thread").getBoundingClientRect();
  const left = Math.max(16, thread.left + thread.width / 2 - 150);
  if (c.minimized) {
    root.innerHTML = `<div class="call-mini">
      <button type="button" data-action="restore-call">Shirin Miller · <span id="call-timer">${elapsed()}</span></button>
      <button type="button" class="hang" data-action="end-call" aria-label="End call">${svg("phone")}</button>
    </div>`;
    return;
  }
  root.innerHTML = `<section class="call" style="left:${left}px" aria-label="Call with Shirin Miller">
    <div class="call-top">
      <button type="button" data-action="min-call" aria-label="Minimize">${svg("chevD")}</button>
      <span style="font-weight:650">Call · <span id="call-timer">${elapsed()}</span></span>
      <button type="button" data-action="min-call" aria-label="Pop out">${svg("video")}</button>
    </div>
    <div class="tile shir ${c.hold ? "hold" : ""}"><div class="monogram">S</div>
      <div class="tile-meta">Shirin Miller ${svg(c.muted ? "micOff" : "mic")}</div></div>
    <div class="tile joseph ${c.hold ? "hold" : ""}"><div class="monogram">J</div>
      <div class="tile-meta">Joseph Baranoski ${svg("micOff")}</div></div>
    ${c.hold ? `<div style="text-align:center;color:#bbb;font-size:12px;margin-bottom:6px">Call on hold</div>` : ""}
    <div class="call-controls">
      <button type="button" class="round ${c.muted ? "hot" : ""}" data-action="mute" aria-label="Mute">${svg(c.muted ? "micOff" : "mic")}</button>
      <button type="button" class="round ${c.video ? "" : "on"}" data-action="video" aria-label="Video">${svg("video")}</button>
      <button type="button" class="round" data-action="hold" aria-label="Hold">${svg("person")}</button>
      <button type="button" class="round hang" data-action="end-call" aria-label="End call">${svg("phone")}</button>
    </div>
  </section>`;
}

function layout() {
  const showPanel = state.nav === "messages" && state.panelOpen;
  document.getElementById("workspace").classList.toggle("panel-closed", !showPanel);
  document.getElementById("messages").hidden = state.nav !== "messages";
  document.getElementById("composer-wrap").hidden = state.nav !== "messages";
  document.getElementById("alt-view").hidden = state.nav === "messages";
  const themeBtn = document.getElementById("theme-btn");
  themeBtn.innerHTML = svg(state.theme === "dark" ? "sun" : "moon");
  document.documentElement.dataset.theme = state.theme;
}

function renderAll(opts) {
  renderNav();
  renderSpaces();
  renderThreadHead();
  renderMessages(opts);
  renderAlt();
  renderComposer();
  renderPanel();
  renderCall();
  layout();
}

function postAlert(alert, preview) {
  const now = new Date();
  state.messages.chase.push({ id: "m" + state.seq++, author: "bot", time: clock(now), alertId: alert.id });
  const space = spaceById("chase");
  space.preview = preview;
  space.time = clock(now);
  space.unread = state.space === "chase" ? 0 : (space.unread || 0) + 1;
  state.nav = "messages";
  state.space = "chase";
}

function sendNew() {
  const p = patient();
  const stage = state.newStage;
  const alert = {
    id: "a" + state.seq++,
    patientId: p.id,
    kind: "new",
    stage,
    status: "new",
    stamp: stamp(new Date()),
    draft: blankDraft(),
    historyOpen: false
  };
  p.alerts.push(alert);
  p.lastStage = stage;
  p.detTo = nextStage(stage);
  postAlert(alert, `CHASE Bot: SCAI Stage ${stage} alert`);
  renderAll({ bottom: true, reveal: alert.id });
}

function sendDet() {
  const p = patient();
  const from = p.lastStage || p.detFrom;
  const to = p.detTo;
  if (!to || rank(to) <= rank(from)) return;
  const alert = {
    id: "a" + state.seq++,
    patientId: p.id,
    kind: "det",
    from,
    to,
    stage: to,
    status: "new",
    stamp: stamp(new Date()),
    draft: blankDraft(),
    historyOpen: false
  };
  p.alerts.push(alert);
  p.lastStage = to;
  p.detTo = nextStage(to);
  postAlert(alert, `CHASE Bot: Deteriorating ${from} → ${to}`);
  renderAll({ bottom: true, reveal: alert.id });
}

function setStatus(id, status) {
  const hit = findAlert(id);
  if (!hit) return;
  hit.alert.status = status;
  renderMessages({ reveal: id });
  renderPanel();
}

function complete(alert, auto) {
  const d = alert.draft;
  if (auto) {
    if (!d.csmode) d.csmode = "Positive";
    if (!d.physician) d.physician = "No";
    if (!d.notes.trim()) d.notes = "Test";
  }
  if (!d.csmode || !d.physician) return;
  alert.assessment = { csmode: d.csmode, physician: d.physician, notes: d.notes.trim() };
  alert.status = "done";
  renderMessages({ reveal: alert.id });
  renderPanel();
}

function closeNa(alert) {
  if (!alert.draft.reason) return;
  alert.na = { reason: alert.draft.reason, rationale: alert.draft.rationale.trim() };
  alert.status = "closed";
  renderMessages({ reveal: alert.id });
  renderPanel();
}

function clearSim() {
  for (const p of Object.values(patients)) {
    p.alerts = [];
    p.lastStage = null;
    p.detFrom = "A";
    p.detTo = "E";
  }
  for (const key of Object.keys(state.messages)) {
    state.messages[key] = state.messages[key].filter((m) => !m.alertId);
  }
  const space = spaceById("chase");
  const last = state.messages.chase[state.messages.chase.length - 1];
  if (last && !last.alertId && last.author !== "bot") {
    space.preview = `${last.author === "gus" ? "Gus" : people[last.author].name.split(" ")[0]}: ${last.file || last.text}`;
    space.time = last.time;
  } else {
    space.preview = "CHASE Bot: SCAI Stage Escalation Alert";
    space.time = "9:07 AM";
  }
  renderAll({ bottom: false });
}

function sendMessage(text, file) {
  const value = (text || "").trim();
  if (!value && !file) return;
  const now = new Date();
  state.messages[state.space].push({
    id: "m" + state.seq++,
    author: "gus",
    text: value,
    file: file || "",
    time: clock(now)
  });
  const space = spaceById(state.space);
  space.preview = file ? `Gus: ${file}` : `Gus: ${value}`;
  space.time = clock(now);
  state.drafts[state.space] = "";
  const box = document.getElementById("composer");
  if (box) box.value = "";
  syncSend();
  renderSpaces();
  renderMessages({ bottom: true });
}

function openChase(id) {
  const p = patients[id];
  if (!p) return;
  const dlg = document.getElementById("dialog");
  dlg.innerHTML = `
    <div class="dialog-head"><div><h2>${esc(p.name)} · ${p.age}</h2><div class="punit">${esc(p.unit)}</div></div>
      <button type="button" class="x" data-action="close-dialog" aria-label="Close">×</button></div>
    <div class="dialog-body">
      <p>Chase chart preview. In the hospital system this opens the bedside record for this patient.</p>
      <dl class="kv">
        <dt>MRN</dt><dd>${esc(p.mrn)}</dd>
        <dt>Code Status</dt><dd>${esc(p.code)}</dd>
        <dt>Attending</dt><dd>${esc(p.attending)}</dd>
        <dt>Chief Complaint</dt><dd>${esc(p.complaint)}</dd>
        <dt>Admission</dt><dd>${esc(p.admit.replace(/^Admit /, ""))}</dd>
      </dl>
      <div class="kicker">CONTRIBUTING FACTORS</div>
      ${p.factors.map(factorHTML).join("")}
    </div>
    <div class="dialog-foot"><button type="button" class="btn btn-primary" data-action="close-dialog">Close</button></div>`;
  dlg.showModal();
}

function showFloat(html, anchor, above) {
  const el = document.getElementById("float");
  el.innerHTML = html;
  el.hidden = false;
  const rect = anchor.getBoundingClientRect();
  const width = 280;
  el.style.width = width + "px";
  let left = Math.min(rect.left, window.innerWidth - width - 12);
  left = Math.max(8, left);
  el.style.left = left + "px";
  if (above) el.style.top = Math.max(8, rect.top - 8) + "px";
  else el.style.top = rect.bottom + 6 + "px";
  if (above) {
    const h = el.offsetHeight;
    el.style.top = Math.max(8, rect.top - h - 8) + "px";
  }
}

function hideFloat() {
  state.popover = null;
  document.getElementById("float").hidden = true;
}

function openPopover(name, anchor) {
  if (state.popover === name) { hideFloat(); return; }
  state.popover = name;
  if (name === "people") {
    const html = `<div class="float-title">IN THIS SPACE · 12</div>` + roster.map((id) => {
      const p = people[id];
      return `<div class="menu-item"><span class="avatar sm" style="background:${p.color}">${p.initials}</span><span>${esc(p.name)}<small>${esc(p.role)}</small></span></div>`;
    }).join("");
    showFloat(html, anchor, false);
  } else if (name === "plus") {
    const html = `<div class="float-title">MESSAGE</div>` + state.spaces.map((s) => `
      <button type="button" class="menu-item" data-space="${s.id}"><span class="avatar sm" style="background:${s.color}">${s.initials}</span><span>${esc(s.name)}</span></button>`).join("");
    showFloat(html, anchor, false);
  } else if (name === "emoji") {
    const html = `<div class="emoji-grid">${EMOJIS.map((e) => `<button type="button" data-emoji="${e}">${e}</button>`).join("")}</div>`;
    showFloat(html, anchor, true);
  }
}

function insertText(snippet) {
  const box = document.getElementById("composer");
  const start = box.selectionStart ?? box.value.length;
  const end = box.selectionEnd ?? start;
  const selected = box.value.slice(start, end);
  const next = box.value.slice(0, start) + snippet + selected + snippet + box.value.slice(end);
  box.value = next;
  state.drafts[state.space] = next;
  const cursor = start + snippet.length + selected.length;
  box.focus();
  box.setSelectionRange(cursor, cursor);
  syncSend();
}

function applySelect(id, value) {
  const p = patient();
  if (id === "patient") state.patientId = value;
  if (id === "stage") state.newStage = value;
  if (id === "detFrom" && !p.lastStage) {
    p.detFrom = value;
    if (!p.detTo || rank(p.detTo) <= rank(value)) p.detTo = nextStage(value) || "E";
  }
  if (id === "detTo") p.detTo = value;
  state.openSelect = null;
  renderPanel();
}

function onClick(e) {
  const selectToggle = e.target.closest("[data-select-toggle]");
  if (selectToggle) {
    const id = selectToggle.dataset.selectToggle;
    state.openSelect = state.openSelect === id ? null : id;
    renderPanel();
    return;
  }
  const option = e.target.closest("[data-select]");
  if (option) {
    applySelect(option.dataset.select, option.dataset.value);
    return;
  }
  if (state.openSelect && !e.target.closest(".select")) {
    state.openSelect = null;
    renderPanel();
  }

  const popBtn = e.target.closest("[data-popover]");
  if (popBtn) {
    openPopover(popBtn.dataset.popover, popBtn);
    return;
  }
  const emoji = e.target.closest("[data-emoji]");
  if (emoji) {
    insertText(emoji.dataset.emoji);
    hideFloat();
    return;
  }
  if (state.popover && !e.target.closest("#float")) hideFloat();

  const nav = e.target.closest("[data-nav]");
  if (nav) {
    state.nav = nav.dataset.nav;
    if (state.nav === "meetings") state.altId = state.meetings[0].id;
    if (state.nav === "calls") state.altId = state.calls[0].id;
    if (state.nav === "contacts") state.altId = "gus";
    hideFloat();
    renderAll();
    return;
  }
  const spaceBtn = e.target.closest("[data-space]");
  if (spaceBtn) {
    state.nav = "messages";
    state.space = spaceBtn.dataset.space;
    const s = spaceById(state.space);
    if (s) s.unread = 0;
    hideFloat();
    renderAll();
    return;
  }
  const alt = e.target.closest("[data-alt]");
  if (alt) {
    state.altId = alt.dataset.alt;
    renderSpaces();
    renderThreadHead();
    renderAlt();
    return;
  }

  const actionEl = e.target.closest("[data-action]");
  if (!actionEl) return;
  const action = actionEl.dataset.action;
  const id = actionEl.dataset.id;
  const hit = id ? findAlert(id) : null;
  const alert = hit && hit.alert;

  if (action === "toggle-panel") {
    state.panelOpen = !state.panelOpen;
    layout();
    renderPanel();
    renderCall();
    return;
  }
  if (action === "send-new") return sendNew();
  if (action === "send-det") return sendDet();
  if (action === "clear") return clearSim();
  if (action === "ack" && alert && (alert.status === "new" || alert.status === "na")) {
    alert.status = "progress";
    renderMessages({ reveal: alert.id });
    renderPanel();
    return;
  }
  if (action === "na" && alert && (alert.status === "new" || alert.status === "na")) {
    alert.status = "na";
    renderMessages({ reveal: alert.id });
    renderPanel();
    return;
  }
  if (action === "back" && alert) return setStatus(id, "new");
  if (action === "share" && alert) return complete(alert, false);
  if (action === "auto-share" && alert) return complete(alert, true);
  if (action === "close-na" && alert) return closeNa(alert);
  if (action === "history" && alert) {
    alert.historyOpen = !alert.historyOpen;
    renderMessages({ reveal: alert.id });
    return;
  }
  if (action === "chase") return openChase(actionEl.dataset.patient);
  if (action === "close-dialog") document.getElementById("dialog").close();
  if (action === "open-call") {
    state.call.open = true;
    state.call.minimized = false;
    if (!state.call.started) state.call.started = Date.now();
    renderNav();
    renderCall();
    return;
  }
  if (action === "end-call") {
    state.call.open = false;
    state.call.started = 0;
    state.call.hold = false;
    renderNav();
    renderCall();
    return;
  }
  if (action === "min-call") { state.call.minimized = true; renderCall(); return; }
  if (action === "restore-call") { state.call.minimized = false; renderCall(); return; }
  if (action === "mute") { state.call.muted = !state.call.muted; renderCall(); return; }
  if (action === "video") { state.call.video = !state.call.video; renderCall(); return; }
  if (action === "hold") { state.call.hold = !state.call.hold; renderCall(); return; }
}

function onChange(e) {
  const t = e.target;
  if (!t.dataset || !t.dataset.draft) return;
  const hit = findAlert(t.dataset.alert);
  if (!hit) return;
  hit.alert.draft[t.dataset.draft] = t.value;
  if (t.dataset.draft === "csmode" || t.dataset.draft === "physician") {
    const btn = document.querySelector(`[data-action="share"][data-id="${hit.alert.id}"]`);
    if (btn) btn.disabled = !(hit.alert.draft.csmode && hit.alert.draft.physician);
  }
  if (t.dataset.draft === "reason") {
    const btn = document.querySelector(`[data-action="close-na"][data-id="${hit.alert.id}"]`);
    if (btn) btn.disabled = !hit.alert.draft.reason;
  }
}

document.addEventListener("click", onClick);
document.addEventListener("change", onChange);
document.addEventListener("input", (e) => {
  if (e.target.dataset && e.target.dataset.draft) {
    const hit = findAlert(e.target.dataset.alert);
    if (hit) hit.alert.draft[e.target.dataset.draft] = e.target.value;
    return;
  }
  if (e.target.id === "composer") {
    state.drafts[state.space] = e.target.value;
    syncSend();
  }
  if (e.target.id === "search") {
    state.search = e.target.value;
    renderSpaces();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    hideFloat();
    if (state.openSelect) { state.openSelect = null; renderPanel(); }
    const dlg = document.getElementById("dialog");
    if (dlg.open) dlg.close();
  }
});

document.getElementById("gear-btn").addEventListener("click", () => {
  if (state.nav !== "messages") state.nav = "messages";
  state.panelOpen = !state.panelOpen;
  renderAll();
});
document.getElementById("theme-btn").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  layout();
});

function bootComposer() {
  renderComposer();
  document.getElementById("composer-form").addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(document.getElementById("composer").value);
  });
  document.getElementById("composer").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(e.target.value);
    }
  });
  document.getElementById("attach-btn").addEventListener("click", () => document.getElementById("file").click());
  document.getElementById("file").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) sendMessage("", file.name);
    e.target.value = "";
  });
  document.getElementById("composer-wrap").addEventListener("click", (e) => {
    const fmt = e.target.closest("[data-format]");
    if (fmt) insertText(fmt.dataset.format);
    if (e.target.closest("[data-format-toggle]")) {
      state.formatOpen = !state.formatOpen;
      document.getElementById("format-bar").hidden = !state.formatOpen;
    }
  });
}

setInterval(() => {
  const el = document.getElementById("call-timer");
  if (el) el.textContent = elapsed();
}, 1000);

document.getElementById("dialog").addEventListener("click", (e) => {
  if (e.target.tagName === "DIALOG") e.target.close();
});

renderAll();
bootComposer();
layout();
