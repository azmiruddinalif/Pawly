"use client";

import {
  Building2,
  CalendarClock,
  CalendarDays,
  CalendarPlus,
  Inbox,
  LayoutDashboard,
  MapPin,
  Monitor,
  MessageCircle,
  Search,
  Send,
  Smartphone,
  Stethoscope,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type JSX, type PointerEvent as ReactPointerEvent } from "react";
import IPhone from "@/components/app/IPhone";
import { SCREENS, type ScreenName } from "@/components/screens";

/* =====================================================================
   A self-playing walkthrough of the vet tools. Each tab is a short story:
   a cursor moves through the admin panel (or taps through the phone app),
   clicks, types, and the panel reacts. Tabs auto-advance; a click on a tab
   jumps to it. It pauses while off screen and starts paused for people who
   prefer reduced motion.
   ===================================================================== */

type View = "overview" | "schedule" | "patients" | "consults" | "profile";
type Kind = "chamber" | "meeting" | "chat";
type Bubble = { from: "me" | "them" | "link"; text: string };

type S = {
  view: View;
  hot: string | null;
  toast: string | null;
  // overview
  checkedIn: boolean;
  // schedule
  block: null | { a: number; b: number; kind: Kind | null };
  picker: boolean;
  published: boolean;
  // consults
  thread: "coco" | "mimi";
  draft: string;
  extra: Bubble[];
  typing: boolean;
  // patients
  query: string;
  selected: string | null;
  noteOpen: boolean;
  note: string;
  noteSaved: boolean;
  // profile
  feeEdit: boolean;
  chatFee: string;
  newChamber: boolean;
  // phone
  screen: ScreenName;
};

const INITIAL: S = {
  view: "overview",
  hot: null,
  toast: null,
  checkedIn: false,
  block: null,
  picker: false,
  published: false,
  thread: "coco",
  draft: "",
  extra: [],
  typing: false,
  query: "",
  selected: null,
  noteOpen: false,
  note: "",
  noteSaved: false,
  feeEdit: false,
  chatFee: "400",
  newChamber: false,
  screen: "VetToday",
};

const NAV: { id: View; label: string; icon: LucideIcon }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "schedule", label: "Schedule", icon: CalendarClock },
  { id: "patients", label: "Patients", icon: Users },
  { id: "consults", label: "Consults", icon: Inbox },
  { id: "profile", label: "Profile", icon: UserRound },
];

const KIND: Record<Kind, { label: string; icon: LucideIcon }> = {
  chamber: { label: "Chamber", icon: Building2 },
  meeting: { label: "Meeting", icon: CalendarDays },
  chat: { label: "Chat", icon: MessageCircle },
};

const PATIENTS = [
  { pet: "Bruno", kind: "Golden Retriever", owner: "Rafi Ahmed", last: "Today", next: "4:00 PM visit", flag: "Low appetite" },
  { pet: "Mimi", kind: "Persian cat", owner: "Sadia Islam", last: "12 Nov", next: "8:20 PM chat", flag: "Follow-up" },
  { pet: "Coco", kind: "Rabbit", owner: "Anika Roy", last: "Yesterday", next: "5:00 PM meeting", flag: "Weight drop" },
  { pet: "Kiwi", kind: "Budgie", owner: "Tanvir Hasan", last: "12 Nov", next: "None", flag: "" },
  { pet: "Leo", kind: "Tabby cat", owner: "Mitu Das", last: "5 Nov", next: "3 Dec visit", flag: "Vaccine due" },
];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
/** [day, startHour, endHour, kind] */
const WEEK: [number, number, number, Kind][] = [
  [0, 10, 13, "meeting"],
  [0, 16, 19.5, "chamber"],
  [0, 20, 22, "chat"],
  [1, 16, 21, "chamber"],
  [2, 10, 12, "chat"],
  [2, 16, 21, "chamber"],
  [3, 16, 21, "chamber"],
  [3, 20, 22, "meeting"],
  [4, 16, 21, "chamber"],
  [5, 10, 13, "chamber"],
  [6, 11, 13, "meeting"],
  [6, 16, 21, "chamber"],
];
const H0 = 9;
const H1 = 22;
const NEW_DAY = 5; // Friday evening is free in WEEK
const pct = (h: number) => `${((h - H0) / (H1 - H0)) * 100}%`;

const THREADS = {
  coco: {
    name: "Coco · Anika",
    preview: "Sent a photo of the hay he left.",
    at: "Live now",
    records: "Records shared by Anika",
    log: [
      { from: "them", text: "He only ate a little hay this morning." },
      { from: "me", text: "Thanks. I can see his weight log. Is he drinking water?" },
    ] as Bubble[],
  },
  mimi: {
    name: "Mimi · Sadia",
    preview: "She is eating less since yesterday.",
    at: "8:20 PM",
    records: "Records shared by Sadia",
    log: [{ from: "them", text: "She is eating less since yesterday. Should I worry?" }] as Bubble[],
  },
};

/* ---------------------------------------------------------------------
   Admin views (pure: everything they show comes from the story state)
   --------------------------------------------------------------------- */

function Overview({ s }: { s: S }) {
  const today = [
    { id: "kiwi", t: "10:20 AM", p: "Kiwi · Budgie", k: "meeting" as Kind, tag: "Done" },
    { id: "bruno", t: "4:00 PM", p: "Bruno · Golden Retriever", k: "chamber" as Kind, tag: s.checkedIn ? "Checked in" : "Next" },
    { id: "coco", t: "5:00 PM", p: "Coco · Rabbit", k: "meeting" as Kind, tag: "Booked" },
    { id: "mimi", t: "8:20 PM", p: "Mimi · Persian cat", k: "chat" as Kind, tag: "Booked" },
  ];
  return (
    <div className="ap-stack">
      <div className="ap-stats">
        {[
          { id: "appts", n: "9", l: "Appointments today" },
          { id: "chats", n: "3", l: "Chats waiting" },
          { id: "active", n: "148", l: "Active patients" },
          { id: "earned", n: "৳42,600", l: "Earned this month" },
        ].map((x) => (
          <div key={x.l} className={`ap-card ${s.hot === `stat-${x.id}` ? "is-hot" : ""}`} data-hot={`stat-${x.id}`}>
            <b className="ap-num">{x.n}</b>
            <span className="ap-muted">{x.l}</span>
          </div>
        ))}
      </div>
      <div className="ap-two">
        <div className="ap-card">
          <div className="ap-row-head">
            <b>Today</b>
            <span className="ap-muted">Sun 29 Nov</span>
          </div>
          {today.map((a) => {
            const Icon = KIND[a.k].icon;
            return (
              <div key={a.t} className={`ap-line ${s.hot === `appt-${a.id}` ? "is-hot" : ""}`} data-hot={`appt-${a.id}`}>
                <span className="ap-time">{a.t}</span>
                <Icon size={15} aria-hidden="true" />
                <span className="ap-grow">{a.p}</span>
                <span className={`ap-tag ${a.tag === "Next" || a.tag === "Checked in" ? "is-on" : ""}`}>{a.tag}</span>
              </div>
            );
          })}
        </div>
        <div className="ap-card">
          <div className="ap-row-head">
            <b>Needs attention</b>
          </div>
          {PATIENTS.filter((p) => p.flag).map((p) => (
            <div key={p.pet} className={`ap-line ${s.hot === `flag-${p.pet}` ? "is-hot" : ""}`} data-hot={`flag-${p.pet}`}>
              <span className="ap-dot" aria-hidden="true" />
              <span className="ap-grow">
                <b>{p.pet}</b> <span className="ap-muted">· {p.kind}</span>
              </span>
              <span className="ap-tag">{p.flag}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** 24-hour clock: 16:00, 19:30. */
const hm = (h: number) => {
  const whole = Math.floor(h);
  return `${String(whole).padStart(2, "0")}:${String(Math.round((h - whole) * 60)).padStart(2, "0")}`;
};
const range = (a: number, b: number) => `${hm(a)} – ${hm(b)}`;

/** The week on show: Sun 29 Nov to Sat 5 Dec 2026. Today is Sunday. */
const WEEK_DATES = [29, 30, 1, 2, 3, 4, 5];
const TODAY = 0;
const EVENT_TITLE: Record<Kind, string> = {
  chamber: "Chamber · Paws and Whiskers",
  meeting: "Video meetings",
  chat: "Chat consults",
};

function Schedule({ s }: { s: S }) {
  const hours = Array.from({ length: H1 - H0 }, (_, i) => H0 + i);
  const b = s.block;
  const saved = b?.kind && !s.picker;
  return (
    <div className="gc">
      <div className="gc-bar">
        <span className="gc-arrows" aria-hidden="true">
          <span>‹</span>
          <span>›</span>
        </span>
        <b className="gc-title">29 Nov – 5 Dec 2026</b>
        <span className="gc-btn">Today</span>
        <span className="gc-btn is-primary">+ New slot</span>
        <span className="gc-seg" aria-hidden="true">
          <span>Day</span>
          <span className="is-on">Week</span>
          <span>Month</span>
          <span>Agenda</span>
        </span>
      </div>

      <div className="gc-grid">
        <div className="gc-head">
          <span />
          {DAYS.map((d, di) => (
            <span key={d} className={`gc-dow ${di === TODAY ? "is-today" : ""}`}>
              <small>{d}</small>
              <b>{WEEK_DATES[di]}</b>
            </span>
          ))}
        </div>

        <div className="gc-body">
          <div className="gc-hours" aria-hidden="true">
            {hours.map((h, i) => (
              <span key={h} style={{ "--i": i } as CSSProperties}>
                {hm(h)}
              </span>
            ))}
          </div>
          {DAYS.map((d, di) => (
            <div key={d} className={`gc-col ${di === TODAY ? "is-today" : ""}`} data-hot={`col-${di}`}>
              {WEEK.filter((w) => w[0] === di).map(([, a, e, k]) => (
                <span key={a} className={`gc-ev k-${k}`} style={{ top: pct(a), height: `calc(${pct(e)} - ${pct(a)} - 3px)` }}>
                  <b>{EVENT_TITLE[k]}</b>
                  <small>{range(a, e)}</small>
                </span>
              ))}
              {di === NEW_DAY && b ? (
                <span
                  className={`gc-ev vs-new ${saved ? `k-${b.kind}` : "is-draft"}`}
                  style={{ top: pct(b.a), height: `calc(${pct(b.b)} - ${pct(b.a)} - 3px)` }}
                  data-hot="new-block"
                >
                  {saved ? <b>{EVENT_TITLE[b.kind!]}</b> : null}
                  <small>{range(b.a, b.b)}</small>
                </span>
              ) : null}
              {di === NEW_DAY && s.picker && b ? (
                <div className="gc-pop" style={{ top: `calc(${pct(b.a)} - 110px)` }}>
                  <span className="gc-pop-title">{b.kind ? EVENT_TITLE[b.kind] : "New consult hours"}</span>
                  <span className="gc-pop-when">Friday, 4 December · {range(b.a, b.b)}</span>
                  <div className="gc-pop-kinds">
                    {(Object.keys(KIND) as Kind[]).map((k) => {
                      const Icon = KIND[k].icon;
                      return (
                        <span key={k} className={`gc-pick k-${k} ${b.kind === k ? "is-on" : ""}`} data-hot={`kind-${k}`}>
                          <Icon size={13} aria-hidden="true" /> {KIND[k].label}
                        </span>
                      );
                    })}
                  </div>
                  <div className="gc-pop-foot">
                    <span className="gc-link">More options</span>
                    <span className="gc-save" data-hot="save">
                      Save
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Patients({ s }: { s: S }) {
  const rows = PATIENTS.filter((p) => !s.query || p.pet.toLowerCase().startsWith(s.query.toLowerCase()));
  const sel = PATIENTS.find((p) => p.pet === s.selected);
  return (
    <div className="ap-stack">
      <div className={`ap-search ${s.hot === "search" ? "is-focus" : ""}`} data-hot="search">
        <Search size={16} aria-hidden="true" />
        {s.query ? (
          <span className="vs-typed">
            {s.query}
            {s.hot === "search" ? <i className="vs-caret" /> : null}
          </span>
        ) : (
          <>
            {s.hot === "search" ? <i className="vs-caret" /> : null}
            Search pet, owner or phone
          </>
        )}
      </div>
      {!sel ? (
        <div className="ap-table-wrap">
          <table className="ap-table">
            <thead>
              <tr>
                <th>Pet</th>
                <th>Owner</th>
                <th>Last visit</th>
                <th>Next</th>
                <th>Flag</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.pet} data-hot={`row-${p.pet}`} className={s.hot === `row-${p.pet}` ? "is-hot" : ""}>
                  <td>
                    <b>{p.pet}</b>
                    <span className="ap-muted"> · {p.kind}</span>
                  </td>
                  <td>{p.owner}</td>
                  <td>{p.last}</td>
                  <td>{p.next}</td>
                  <td>{p.flag ? <span className="ap-tag">{p.flag}</span> : <span className="ap-muted">None</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="ap-two vs-record">
          <div className="ap-card ap-stack-sm">
            <div className="ap-row-head">
              <b>
                {sel.pet} <span className="ap-muted">· {sel.kind} · {sel.owner}</span>
              </b>
              <span className="ap-tag">{sel.flag}</span>
            </div>
            <span className="ap-muted">Weight, last 6 weeks</span>
            <div className="vs-bars" aria-hidden="true">
              {[2.2, 2.2, 2.15, 2.1, 2.0, 1.9].map((w, i) => (
                <span key={i} style={{ height: `${(w - 1.6) * 140}%` }} className={i === 5 ? "is-last" : ""} />
              ))}
            </div>
            <div className="ap-field">
              <span className="ap-muted">Today</span>
              <span>Ate about 40% of his hay · drinking normally</span>
            </div>
            <div className="ap-field">
              <span className="ap-muted">Vaccines</span>
              <span>RHDV2 · next due 12 Jan</span>
            </div>
          </div>
          <div className="ap-card ap-stack-sm">
            <div className="ap-row-head">
              <b>Notes for {sel.owner.split(" ")[0]}</b>
              {!s.noteOpen ? (
                <span className="ap-btn is-ghost" data-hot="add-note">
                  + Add note
                </span>
              ) : null}
            </div>
            <div className="ap-field">
              <span className="ap-muted">12 Nov</span>
              <span>Switch to timothy hay. Weigh every Friday.</span>
            </div>
            {s.noteOpen ? (
              s.noteSaved ? (
                <div className="ap-field vs-pop">
                  <span className="ap-muted">Today · shared</span>
                  <span>{s.note}</span>
                </div>
              ) : (
                <div className="vs-note">
                  <div className="ap-search is-focus" data-hot="note">
                    <span className="vs-typed">
                      {s.note}
                      <i className="vs-caret" />
                    </span>
                  </div>
                  <span className="ap-btn" data-hot="save-note">
                    Share with {sel.owner.split(" ")[0]}
                  </span>
                </div>
              )
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

function Consults({ s }: { s: S }) {
  const t = THREADS[s.thread];
  const log = [...t.log, ...s.extra];
  return (
    <div className="ap-two">
      <div className="ap-card">
        {(Object.keys(THREADS) as (keyof typeof THREADS)[]).map((k) => (
          <div key={k} className={`ap-line ap-thread ${s.thread === k ? "is-on" : ""}`} data-hot={`thread-${k}`}>
            <span className="ap-grow">
              <b>{THREADS[k].name}</b>
              <span className="ap-muted ap-ellipsis">{THREADS[k].preview}</span>
            </span>
            <span className="ap-tag">{THREADS[k].at}</span>
          </div>
        ))}
        <div className="ap-line ap-thread">
          <span className="ap-grow">
            <b>Kiwi · Tanvir</b>
            <span className="ap-muted ap-ellipsis">Thanks, doctor.</span>
          </span>
          <span className="ap-tag">Ended</span>
        </div>
      </div>
      <div key={s.thread} className="ap-card ap-chat vs-chat">
        <div className="ap-row-head">
          <b>{t.name.split(" · ")[0]} · live chat</b>
          <span className="ap-btn is-ghost" data-hot="booklink">
            <CalendarPlus size={13} aria-hidden="true" /> Send booking link
          </span>
        </div>
        <span className="ap-muted">{t.records}</span>
        {log.map((m, i) =>
          m.from === "link" ? (
            <div key={i} className="ap-bubble me vs-link vs-pop">
              <CalendarDays size={15} aria-hidden="true" />
              <span>
                <b>Book a visit</b>
                <small>{m.text}</small>
              </span>
            </div>
          ) : (
            <p key={i} className={`ap-bubble ${m.from === "me" ? "me" : ""} ${i >= t.log.length ? "vs-pop" : ""}`}>
              {m.text}
            </p>
          ),
        )}
        {s.typing ? (
          <p className="ap-bubble vs-dots" aria-label="Typing">
            <i />
            <i />
            <i />
          </p>
        ) : null}
        <div className={`ap-search vs-composer ${s.hot === "composer" ? "is-focus" : ""}`} data-hot="composer">
          <span className="vs-typed ap-grow">
            {s.draft || (s.hot === "composer" ? "" : "Write a reply")}
            {s.hot === "composer" ? <i className="vs-caret" /> : null}
          </span>
          <span className="vs-send" data-hot="send">
            <Send size={14} aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );
}

function Profile({ s }: { s: S }) {
  return (
    <div className="ap-two">
      <div className="ap-card ap-stack-sm">
        <b>Public profile</b>
        {[
          ["Name", "Dr. Nabila Rahman"],
          ["Qualification", "DVM, MS (Medicine)"],
          ["Specialities", "Feline medicine, dermatology, rabbits"],
        ].map(([k, v]) => (
          <div key={k} className="ap-field">
            <span className="ap-muted">{k}</span>
            <span>{v}</span>
          </div>
        ))}
        <div className={`ap-field ${s.hot === "fees" ? "is-hot" : ""}`} data-hot="fees">
          <span className="ap-muted">Fees</span>
          {s.feeEdit ? (
            <span className="vs-inline">
              Visit ৳700 · Chat ৳
              <span className="vs-input">
                {s.chatFee}
                <i className="vs-caret" />
              </span>
            </span>
          ) : (
            <span>Visit ৳700 · Chat ৳{s.chatFee}</span>
          )}
        </div>
      </div>
      <div className="ap-card ap-stack-sm">
        <b>Chambers</b>
        {[
          { n: "Paws and Whiskers Clinic", a: "Road 27, Dhanmondi", h: "Sat to Thu, 4 to 9 PM", isNew: false },
          { n: "Gulshan Animal Care", a: "Gulshan 2, Dhaka", h: "Fri, 10 AM to 1 PM", isNew: false },
          ...(s.newChamber ? [{ n: "Banani Pet Hospital", a: "Road 11, Banani", h: "Fri, 5 to 9 PM", isNew: true }] : []),
        ].map((c) => (
          <div key={c.n} className={`ap-field ${c.isNew ? "vs-pop" : ""}`}>
            <span>
              <b>{c.n}</b>
              {c.isNew ? <span className="ap-tag is-on vs-newtag">New</span> : null}
            </span>
            <span className="ap-muted">
              <MapPin size={13} aria-hidden="true" /> {c.a} · {c.h}
            </span>
          </div>
        ))}
        <span className="ap-add" data-hot="add-chamber">
          + Add a chamber on the map
        </span>
      </div>
    </div>
  );
}

const VIEWS: Record<View, (p: { s: S }) => JSX.Element> = {
  overview: Overview,
  schedule: Schedule,
  patients: Patients,
  consults: Consults,
  profile: Profile,
};

/* ---------------------------------------------------------------------
   Stories
   --------------------------------------------------------------------- */

type Kit = {
  say: (text: string) => void;
  chapter: (i: number) => void;
  reset: () => void;
  set: (patch: Partial<S> | ((s: S) => Partial<S>)) => void;
  wait: (ms: number) => Promise<void>;
  go: (sel: string) => Promise<void>;
  tap: (sel: string) => Promise<void>;
  type: (text: string, put: (v: string) => Partial<S>) => Promise<void>;
  toast: (text: string) => void;
  drag: (col: string, from: number, to: number, onStart: () => void, onMove: () => void) => Promise<void>;
};

type Story = { id: string; label: string; icon: LucideIcon; ms: number; phone?: boolean; run: (k: Kit) => Promise<void> };

const openView = async (k: Kit, view: View) => {
  await k.tap(`[data-nav="${view}"]`);
  k.set({ view });
  await k.wait(500);
};

/** Desktop chapters, played back to back in the Desktop tab; the last entry is the phone story. */
const CHAPTERS: Story[] = [
  {
    id: "overview",
    label: "Your day",
    icon: LayoutDashboard,
    ms: 11000,
    run: async (k) => {
      await openView(k, "overview");
      k.say("Sign in and your day is ready: appointments, waiting chats and what you've earned.");
      await k.go('[data-hot="stat-chats"]');
      k.set({ hot: "stat-chats" });
      await k.wait(1600);
      k.say("Bruno is next. Check him in with one click, and Rafi gets a notification.");
      await k.tap('[data-hot="appt-bruno"]');
      k.set({ hot: "appt-bruno", checkedIn: true });
      k.toast("Bruno checked in · Rafi was notified");
      await k.wait(2200);
      k.say("Flags from parents' daily logs show up before the visit, not during it.");
      await k.go('[data-hot="flag-Coco"]');
      k.set({ hot: "flag-Coco" });
      await k.wait(2400);
    },
  },
  {
    id: "schedule",
    label: "Set your hours",
    icon: CalendarClock,
    ms: 13000,
    run: async (k) => {
      await openView(k, "schedule");
      k.say("Open new hours by dragging across your week.");
      await k.drag(
        `[data-hot="col-${NEW_DAY}"]`,
        17,
        21,
        () => k.set({ block: { a: 17, b: 17.5, kind: null } }),
        () => k.set({ block: { a: 17, b: 21, kind: null } }),
      );
      await k.wait(500);
      k.say("Choose how you'll see them: in your chamber, on a video meeting or by chat.");
      k.set({ picker: true });
      await k.wait(700);
      await k.tap('[data-hot="kind-chat"]');
      k.set((s) => ({ block: s.block ? { ...s.block, kind: "chat" } : null }));
      await k.wait(700);
      k.say("Save, and parents can book those slots right away.");
      await k.tap('[data-hot="save"]');
      k.set({ picker: false, published: true });
      k.toast("Friday 5–9 PM is open for chat bookings");
      await k.wait(2600);
    },
  },
  {
    id: "consults",
    label: "Chat with parents",
    icon: MessageCircle,
    ms: 15000,
    run: async (k) => {
      await openView(k, "consults");
      k.say("Chats open only inside the hours you set. Pick a waiting parent.");
      await k.tap('[data-hot="thread-mimi"]');
      k.set({ thread: "mimi", extra: [] });
      await k.wait(1100);
      k.say("Reply with her meal and health logs already shared with you.");
      await k.tap('[data-hot="composer"]');
      k.set({ hot: "composer" });
      await k.type("Is she still drinking water normally?", (draft) => ({ draft }));
      await k.tap('[data-hot="send"]');
      k.set((s) => ({ draft: "", extra: [...s.extra, { from: "me", text: "Is she still drinking water normally?" }] }));
      await k.wait(500);
      k.set({ typing: true });
      await k.wait(1300);
      k.set((s) => ({ typing: false, extra: [...s.extra, { from: "them", text: "Yes, but she skipped breakfast again." }] }));
      await k.wait(900);
      k.say("Need to see her in person? Send a booking link in one click.");
      await k.tap('[data-hot="booklink"]');
      k.set((s) => ({ hot: null, extra: [...s.extra, { from: "link", text: "Fri 5–9 PM · Paws and Whiskers" }] }));
      k.toast("Booking link sent to Sadia");
      await k.wait(2400);
    },
  },
  {
    id: "patients",
    label: "Patient records",
    icon: Users,
    ms: 15000,
    run: async (k) => {
      await openView(k, "patients");
      k.say("Find any patient by pet, owner or phone number.");
      await k.tap('[data-hot="search"]');
      k.set({ hot: "search" });
      await k.type("Coco", (query) => ({ query }));
      await k.wait(500);
      k.say("Open the record parents keep in the app: meals, weight and vaccines.");
      await k.tap('[data-hot="row-Coco"] td@first');
      k.set({ hot: null, selected: "Coco" });
      await k.wait(2000);
      k.say("Leave a note. Anika sees it in her app straight away.");
      await k.tap('[data-hot="add-note"]');
      k.set({ noteOpen: true });
      await k.wait(300);
      await k.type("Add fresh greens. Recheck weight on Friday.", (note) => ({ note }));
      await k.tap('[data-hot="save-note"]');
      k.set({ noteSaved: true });
      k.toast("Note shared with Anika");
      await k.wait(2400);
    },
  },
  {
    id: "profile",
    label: "Profile & chambers",
    icon: UserRound,
    ms: 12000,
    run: async (k) => {
      await openView(k, "profile");
      k.say("Your public profile is what parents see when they choose a vet.");
      await k.go('[data-hot="fees"]');
      await k.wait(900);
      k.say("Change your fees any time. New bookings use the new price.");
      await k.tap('[data-hot="fees"]');
      k.set({ hot: "fees", feeEdit: true, chatFee: "" });
      await k.type("450", (chatFee) => ({ chatFee }));
      await k.wait(400);
      k.set({ hot: null, feeEdit: false });
      k.say("Add a chamber, and it shows on the map for parents nearby.");
      await k.tap('[data-hot="add-chamber"]');
      k.set({ newChamber: true });
      k.toast("Profile updated");
      await k.wait(2600);
    },
  },
  {
    id: "phone",
    label: "Mobile app",
    icon: Smartphone,
    ms: 17000,
    phone: true,
    run: async (k) => {
      k.set({ screen: "VetToday" });
      k.say("All of it also works in the Pawly app. Switch to vet mode and your day is there.");
      await k.wait(2200);
      k.say("Open the next patient's record on your way in.");
      await k.tap('[data-to="VetPatient"]@first');
      k.set({ screen: "VetPatient" });
      await k.wait(2200);
      k.say("Every patient you've seen, with the parent's own logs.");
      await k.tap('[data-to="VetPatients"]@first');
      k.set({ screen: "VetPatients" });
      await k.wait(1600);
      k.say("Answer consults between visits.");
      await k.tap('[data-to="VetInbox"]');
      k.set({ screen: "VetInbox" });
      await k.wait(2000);
      k.say("Change your hours from anywhere.");
      await k.tap('[data-to="VetSchedule"]');
      k.set({ screen: "VetSchedule" });
      await k.wait(2000);
      k.say("Fees, chambers and documents live in your profile.");
      await k.tap('[data-to="VetProfileEdit"]');
      k.set({ screen: "VetProfileEdit" });
      await k.wait(2200);
    },
  },
];

const DESKTOP = CHAPTERS.filter((c) => !c.phone);
const MOBILE = CHAPTERS.find((c) => c.phone)!;

/** The two tabs: the whole story in the web panel, then the whole story in the app. */
const STORIES: Story[] = [
  {
    id: "desktop",
    label: "Desktop",
    icon: Monitor,
    ms: DESKTOP.reduce((t, c) => t + c.ms, 0),
    run: async (k) => {
      for (const [i, c] of DESKTOP.entries()) {
        k.chapter(i);
        k.reset();
        await c.run(k);
        await k.wait(400);
      }
    },
  },
  { ...MOBILE, id: "mobile", label: "Mobile" },
];

const PHONE_STEPS = [
  "Your day in vet mode",
  "Open the next patient's record",
  "Answer consults",
  "Change your hours",
  "Update your profile",
];
const PHONE_STEP_OF: Partial<Record<ScreenName, number>> = { VetToday: 0, VetPatient: 1, VetPatients: 1, VetInbox: 2, VetSchedule: 3, VetProfileEdit: 4 };

/* ---------------------------------------------------------------------
   Player
   --------------------------------------------------------------------- */

const CANCEL = Symbol("cancel");
const MOVE_MS = 750;

export default function VetStories() {
  const [s, setS] = useState<S>(INITIAL);
  const [idx, setIdx] = useState(0);
  const [caption, setCaption] = useState("");
  const [chapter, setChapter] = useState(0);
  const [run, setRun] = useState(0); // bump to restart the player from `idx`
  const [cursor, setCursor] = useState<{ x: number; y: number; click: number; show: boolean }>({ x: 0, y: 0, click: 0, show: false });

  const stageRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pausedRef = useRef(false); // pointer is over the demo
  const hiddenRef = useRef(true); // off screen or tab hidden
  const idxRef = useRef(0);
  const toastTimer = useRef(0);

  // Only play while at least a third of it is on screen and the tab is visible.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let inView = false;
    const sync = () => (hiddenRef.current = !inView || document.hidden);
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      sync();
    }, { threshold: 0.33 });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const playing = () => !pausedRef.current && !hiddenRef.current;

  // Point (stage coordinates) at the center of a target, after scrolling any
  // horizontal scroller inside the stage so the target is visible.
  // Targets resolve to the last match (a screen's tab bar comes last), or the
  // first match with an "@first" suffix.
  const pointAt = useCallback((target: string) => {
    const stage = stageRef.current;
    if (!stage) return null;
    const first = target.endsWith("@first");
    const all = stage.querySelectorAll<HTMLElement>(first ? target.slice(0, -6) : target);
    const el = first ? all[0] : all[all.length - 1];
    if (!el) return null;
    for (let p = el.parentElement; p && p !== stage; p = p.parentElement) {
      if (p.scrollWidth > p.clientWidth + 2 && getComputedStyle(p).overflowX !== "visible") {
        const pr = p.getBoundingClientRect();
        const er = el.getBoundingClientRect();
        if (er.left < pr.left || er.right > pr.right) p.scrollLeft += er.left - pr.left - (pr.width - er.width) / 2;
      }
    }
    const r = el.getBoundingClientRect();
    const st = stage.getBoundingClientRect();
    return { x: r.left - st.left + Math.min(r.width / 2, 60), y: r.top - st.top + r.height / 2, el };
  }, []);

  useEffect(() => {
    const token = { cancelled: false };

    let elapsed = 0;
    const wait = (ms: number) =>
      new Promise<void>((resolve, reject) => {
        let left = ms;
        let last = performance.now();
        const tick = (t: number) => {
          if (token.cancelled) return reject(CANCEL);
          const dt = Math.min(64, t - last);
          last = t;
          if (playing()) {
            left -= dt;
            elapsed += dt;
            const bar = barRefs.current[idxRef.current];
            if (bar) bar.style.transform = `scaleX(${Math.min(0.97, elapsed / STORIES[idxRef.current].ms)})`;
          }
          if (left <= 0) resolve();
          else requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });

    const set: Kit["set"] = (patch) => setS((cur) => ({ ...cur, ...(typeof patch === "function" ? patch(cur) : patch) }));
    const moveTo = async (x: number, y: number) => {
      setCursor((c) => ({ ...c, x, y, show: true }));
      await wait(MOVE_MS);
    };
    const kit: Kit = {
      say: (text) => setCaption(text),
      chapter: (i) => setChapter(i),
      reset: () => setS((cur) => ({ ...INITIAL, view: cur.view, screen: cur.screen })),
      set,
      wait,
      go: async (sel) => {
        await wait(60); // let React paint the target first
        const p = pointAt(sel);
        if (p) await moveTo(p.x, p.y);
      },
      tap: async (sel) => {
        await kit.go(sel);
        setCursor((c) => ({ ...c, click: c.click + 1 }));
        await wait(260);
      },
      type: async (text, put) => {
        for (let i = 1; i <= text.length; i++) {
          set(put(text.slice(0, i)));
          await wait(text[i - 1] === " " ? 70 : 45);
        }
        await wait(250);
      },
      toast: (text) => {
        window.clearTimeout(toastTimer.current);
        set({ toast: text });
        toastTimer.current = window.setTimeout(() => setS((c) => ({ ...c, toast: null })), 2600);
      },
      drag: async (col, from, to, onStart, onMove) => {
        await wait(60);
        const p = pointAt(col);
        const stage = stageRef.current;
        if (!p || !stage) return;
        const r = p.el.getBoundingClientRect();
        const st = stage.getBoundingClientRect();
        const yAt = (h: number) => r.top - st.top + ((h - H0) / (H1 - H0)) * r.height;
        const x = r.left - st.left + r.width / 2;
        await moveTo(x, yAt(from) + 6);
        setCursor((c) => ({ ...c, click: c.click + 1 }));
        onStart();
        await wait(250);
        stage.dataset.dragging = "";
        onMove();
        await moveTo(x, yAt(to) - 4);
        delete stage.dataset.dragging;
      },
    };

    (async () => {
      try {
        for (;;) {
          const i = idxRef.current;
          const story = STORIES[i];
          elapsed = 0;
          barRefs.current.forEach((b) => b && (b.style.transform = "scaleX(0)"));
          // Fresh state for each story; the admin keeps showing the view it was on.
          setS((cur) => ({ ...INITIAL, view: cur.view, screen: "VetToday" }));
          setCaption("");
          setChapter(0);
          await wait(400);
          await story.run(kit);
          const bar = barRefs.current[i];
          if (bar) bar.style.transform = "scaleX(1)";
          await wait(300);
          idxRef.current = (i + 1) % STORIES.length;
          setIdx(idxRef.current);
        }
      } catch (e) {
        if (e !== CANCEL) throw e;
      }
    })();

    return () => {
      token.cancelled = true;
      window.clearTimeout(toastTimer.current);
    };
  }, [run, pointAt]);


  // Narrow screens: keep the active chapter chip in view (without moving the page).
  const activeStep = STORIES[idx].phone ? (PHONE_STEP_OF[s.screen] ?? 0) : chapter;
  useEffect(() => {
    const ol = stepsRef.current;
    const li = ol?.children[activeStep] as HTMLElement | undefined;
    if (!ol || !li || ol.scrollWidth <= ol.clientWidth) return;
    ol.scrollTo({ left: li.offsetLeft - (ol.clientWidth - li.offsetWidth) / 2, behavior: "smooth" });
  }, [activeStep, idx]);

  const jump = (i: number) => {
    idxRef.current = i;
    setIdx(i);
    setCursor((c) => ({ ...c, show: false }));
    setRun((r) => r + 1);
  };
  // Hovering the demo holds it still, so a step can be read at leisure.
  const hold = (on: boolean) => (e: ReactPointerEvent) => {
    if (e.pointerType === "mouse") pausedRef.current = on;
  };

  const story = STORIES[idx];
  const Current = VIEWS[s.view];
  const title = NAV.find((n) => n.id === s.view)?.label;
  const Screen = SCREENS[s.screen];
  const steps = story.phone ? PHONE_STEPS : DESKTOP.map((c) => c.label);
  const step = story.phone ? (PHONE_STEP_OF[s.screen] ?? 0) : chapter;

  return (
    <div className="vs" ref={rootRef} data-rv="" suppressHydrationWarning>
      <div className="vs-tabs" role="tablist" aria-label="What vets can do in Pawly">
        {STORIES.map((st, i) => {
          const Icon = st.icon;
          return (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={i === idx}
              aria-controls="vs-stage"
              className="vs-tab"
              onClick={() => jump(i)}
            >
              <Icon size={16} aria-hidden="true" />
              {st.label}
              <span className="vs-bar" aria-hidden="true">
                <span ref={(el) => void (barRefs.current[i] = el)} />
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {caption}
      </p>

      <ol className="vs-steps" aria-label="Chapters" ref={stepsRef}>
        {steps.map((t, i) => (
          <li key={t} className={i === step ? "is-on" : i < step ? "is-done" : ""}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            {t}
          </li>
        ))}
      </ol>

      <div id="vs-stage" className={`vs-stage ${story.phone ? "is-phone" : ""}`} ref={stageRef} role="tabpanel" onPointerEnter={hold(true)} onPointerLeave={hold(false)}>
        {story.phone ? (
          <div className="vs-phone">
            <IPhone width={310}>
              <div key={s.screen} className="iphone-anim anim-fwd">
                <Screen />
              </div>
            </IPhone>
          </div>
        ) : (
          <div className="admin" inert>
            <div className="admin-bar" aria-hidden="true">
              <span />
              <span />
              <span />
              <em>pawly.app/vet/{s.view}</em>
            </div>
            <div className="admin-body">
              <nav className="admin-nav" aria-label="Admin panel sections">
                <span className="admin-brand">
                  <Stethoscope size={16} aria-hidden="true" /> Pawly · Vet mode
                </span>
                {NAV.map(({ id, label, icon: Icon }) => (
                  <button key={id} type="button" data-nav={id} aria-pressed={s.view === id} tabIndex={-1}>
                    <Icon size={16} aria-hidden="true" />
                    {label}
                  </button>
                ))}
              </nav>
              <div className="admin-main">
                <div className="admin-head">
                  <h3>{title}</h3>
                  <span className="ap-muted">Dr. Nabila Rahman</span>
                </div>
                <div key={s.view} className="admin-view">
                  <Current s={s} />
                </div>
                {s.toast ? (
                  <div key={s.toast} className="vs-toast" role="status">
                    {s.toast}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        )}

        <span
          className={`vs-cursor ${story.phone ? "is-touch" : ""} ${cursor.show ? "" : "is-hidden"}`}
          style={{ "--x": `${cursor.x}px`, "--y": `${cursor.y}px` } as CSSProperties}
          aria-hidden="true"
        >
          <span key={cursor.click} className={cursor.click ? "vs-ripple" : ""} />
          {story.phone ? null : (
            <svg width="22" height="22" viewBox="0 0 24 24">
              <path d="M5 3l14 7.5-6.2 1.6L10 18.5z" fill="#10261f" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          )}
        </span>
      </div>
    </div>
  );
}
