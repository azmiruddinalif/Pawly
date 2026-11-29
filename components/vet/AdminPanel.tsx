"use client";

import {
  Building2,
  CalendarClock,
  Inbox,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  Search,
  Stethoscope,
  UserRound,
  Users,
  CalendarDays,
  type LucideIcon,
} from "lucide-react";
import { useState, type JSX } from "react";

type View = "overview" | "schedule" | "patients" | "consults" | "profile";

const NAV: { id: View; label: string; icon: LucideIcon }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "schedule", label: "Schedule", icon: CalendarClock },
  { id: "patients", label: "Patients", icon: Users },
  { id: "consults", label: "Consults", icon: Inbox },
  { id: "profile", label: "Profile", icon: UserRound },
];

const PATIENTS = [
  { pet: "Bruno", kind: "Golden Retriever", owner: "Rafi Ahmed", last: "Today", next: "4:00 PM visit", flag: "Low appetite" },
  { pet: "Mimi", kind: "Persian cat", owner: "Sadia Islam", last: "12 Nov", next: "8:20 PM chat", flag: "Follow-up" },
  { pet: "Coco", kind: "Rabbit", owner: "Anika Roy", last: "Yesterday", next: "5:00 PM meeting", flag: "Weight drop" },
  { pet: "Kiwi", kind: "Budgie", owner: "Tanvir Hasan", last: "12 Nov", next: "None", flag: "" },
  { pet: "Leo", kind: "Tabby cat", owner: "Mitu Das", last: "5 Nov", next: "3 Dec visit", flag: "Vaccine due" },
];

type Kind = "chamber" | "meeting" | "chat";
const KIND: Record<Kind, { label: string; icon: LucideIcon }> = {
  chamber: { label: "Chamber", icon: Building2 },
  meeting: { label: "Meeting", icon: CalendarDays },
  chat: { label: "Chat", icon: MessageCircle },
};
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

function Overview() {
  return (
    <div className="ap-stack">
      <div className="ap-stats">
        {[
          { n: "9", l: "Appointments today" },
          { n: "3", l: "Chats waiting" },
          { n: "148", l: "Active patients" },
          { n: "৳42,600", l: "Earned this month" },
        ].map((s) => (
          <div key={s.l} className="ap-card">
            <b className="ap-num">{s.n}</b>
            <span className="ap-muted">{s.l}</span>
          </div>
        ))}
      </div>
      <div className="ap-two">
        <div className="ap-card">
          <div className="ap-row-head">
            <b>Today</b>
            <span className="ap-muted">Sun 29 Nov</span>
          </div>
          {[
            { t: "10:20 AM", p: "Kiwi · Budgie", k: "meeting" as Kind, s: "Done" },
            { t: "4:00 PM", p: "Bruno · Golden Retriever", k: "chamber" as Kind, s: "Next" },
            { t: "5:00 PM", p: "Coco · Rabbit", k: "meeting" as Kind, s: "Booked" },
            { t: "8:20 PM", p: "Mimi · Persian cat", k: "chat" as Kind, s: "Booked" },
          ].map((a) => {
            const Icon = KIND[a.k].icon;
            return (
              <div key={a.t} className="ap-line">
                <span className="ap-time">{a.t}</span>
                <Icon size={15} aria-hidden="true" />
                <span className="ap-grow">{a.p}</span>
                <span className={`ap-tag ${a.s === "Next" ? "is-on" : ""}`}>{a.s}</span>
              </div>
            );
          })}
        </div>
        <div className="ap-card">
          <div className="ap-row-head">
            <b>Needs attention</b>
          </div>
          {PATIENTS.filter((p) => p.flag).map((p) => (
            <div key={p.pet} className="ap-line">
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

function Schedule() {
  const hours = Array.from({ length: H1 - H0 }, (_, i) => H0 + i);
  return (
    <div className="ap-stack">
      <div className="ap-row-head">
        <span className="ap-legend">
          {(Object.keys(KIND) as Kind[]).map((k) => (
            <span key={k}>
              <i className={`ap-sw k-${k}`} aria-hidden="true" />
              {KIND[k].label}
            </span>
          ))}
        </span>
        <span className="ap-muted">Only you can open or change these hours</span>
      </div>
      <div className="ap-week" role="table" aria-label="Weekly consult hours">
        <div className="ap-hours" aria-hidden="true">
          {hours.map((h) => (
            <span key={h}>{h > 12 ? `${h - 12} PM` : h === 12 ? "12 PM" : `${h} AM`}</span>
          ))}
        </div>
        {DAYS.map((d, di) => (
          <div key={d} className="ap-day" role="row">
            <span className="ap-day-name">{d}</span>
            <div className="ap-day-col">
              {WEEK.filter((b) => b[0] === di).map(([, a, b, k]) => (
                <span
                  key={a}
                  className={`ap-block k-${k}`}
                  style={{ top: `${((a - H0) / (H1 - H0)) * 100}%`, height: `${((b - a) / (H1 - H0)) * 100}%` }}
                >
                  {KIND[k].label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Patients() {
  return (
    <div className="ap-stack">
      <div className="ap-search">
        <Search size={16} aria-hidden="true" /> Search pet, owner or phone
      </div>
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
            {PATIENTS.map((p) => (
              <tr key={p.pet}>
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
    </div>
  );
}

function Consults() {
  return (
    <div className="ap-two">
      <div className="ap-card">
        {[
          { p: "Coco · Anika", m: "Sent a photo of the hay he left.", t: "Live now", on: true },
          { p: "Mimi · Sadia", m: "She is eating less since yesterday.", t: "8:20 PM" },
          { p: "Kiwi · Tanvir", m: "Thanks, doctor.", t: "Ended" },
        ].map((c) => (
          <div key={c.p} className={`ap-line ap-thread ${c.on ? "is-on" : ""}`}>
            <span className="ap-grow">
              <b>{c.p}</b>
              <span className="ap-muted ap-ellipsis">{c.m}</span>
            </span>
            <span className="ap-tag">{c.t}</span>
          </div>
        ))}
      </div>
      <div className="ap-card ap-chat">
        <div className="ap-row-head">
          <b>Coco · live chat</b>
          <span className="ap-muted">Records shared by Anika</span>
        </div>
        <p className="ap-bubble">He only ate a little hay this morning.</p>
        <p className="ap-bubble me">Thanks. I can see his weight log. Is he drinking water?</p>
        <p className="ap-bubble">Yes, normally.</p>
        <div className="ap-search">Write a reply, or send your Cal.com link</div>
      </div>
    </div>
  );
}

function Profile() {
  return (
    <div className="ap-two">
      <div className="ap-card ap-stack-sm">
        <b>Public profile</b>
        {[
          ["Name", "Dr. Nabila Rahman"],
          ["Qualification", "DVM, MS (Medicine)"],
          ["Specialities", "Feline medicine, dermatology, rabbits"],
          ["Fees", "Visit ৳700 · Chat ৳400"],
        ].map(([k, v]) => (
          <div key={k} className="ap-field">
            <span className="ap-muted">{k}</span>
            <span>{v}</span>
          </div>
        ))}
      </div>
      <div className="ap-card ap-stack-sm">
        <b>Chambers</b>
        {[
          { n: "Paws and Whiskers Clinic", a: "Road 27, Dhanmondi", h: "Sat to Thu, 4 to 9 PM" },
          { n: "Gulshan Animal Care", a: "Gulshan 2, Dhaka", h: "Fri, 10 AM to 1 PM" },
        ].map((c) => (
          <div key={c.n} className="ap-field">
            <span>
              <b>{c.n}</b>
            </span>
            <span className="ap-muted">
              <MapPin size={13} aria-hidden="true" /> {c.a} · {c.h}
            </span>
          </div>
        ))}
        <span className="ap-add">+ Add a chamber on the map</span>
      </div>
    </div>
  );
}

const VIEWS: Record<View, () => JSX.Element> = {
  overview: Overview,
  schedule: Schedule,
  patients: Patients,
  consults: Consults,
  profile: Profile,
};

/** An interactive preview of the vet web admin panel. */
export default function AdminPanel() {
  const [view, setView] = useState<View>("overview");
  const Current = VIEWS[view];
  const title = NAV.find((n) => n.id === view)?.label;

  return (
    <div className="admin" data-rv="" suppressHydrationWarning>
      <div className="admin-bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <em>pawly.app/vet/{view}</em>
      </div>
      <div className="admin-body">
        <nav className="admin-nav" aria-label="Admin panel sections">
          <span className="admin-brand">
            <Stethoscope size={16} aria-hidden="true" /> Pawly · Vet mode
          </span>
          {NAV.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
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
          <div key={view} className="admin-view">
            <Current />
          </div>
        </div>
      </div>
    </div>
  );
}
