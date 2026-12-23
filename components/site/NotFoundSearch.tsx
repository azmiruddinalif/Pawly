"use client";

import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import type { Dictionary } from "@/lib/copy";

type Titles = Dictionary["meta"]["titles"];

/** Pages the 404 search can suggest. A page matches when a typed word starts with one of its keywords. */
const PAGES: { href: string; title: keyof Titles; keywords: string[] }[] = [
  { href: "/pricing", title: "pricing", keywords: ["pric", "plus", "trial", "cost", "plan", "member", "free", "fee", "subscri"] },
  { href: "/vets", title: "vets", keywords: ["vet", "doctor", "clinic", "consult", "practice", "bvc"] },
  { href: "/features", title: "features", keywords: ["feature", "vaccin", "remind", "routine", "record", "health", "log", "prescri"] },
  { href: "/pets", title: "pets", keywords: ["pet", "dog", "cat", "bird", "rabbit", "fish", "turtle", "hamster", "guinea", "species"] },
  { href: "/demo", title: "demo", keywords: ["demo", "try", "app", "download"] },
  { href: "/app-screens", title: "screens", keywords: ["screen", "app", "shop"] },
  { href: "/stories", title: "stories", keywords: ["stor", "example"] },
];

export default function NotFoundSearch({ copy, titles }: { copy: Dictionary["notFound"]; titles: Titles }) {
  const [query, setQuery] = useState("");
  const [asked, setAsked] = useState("");
  const [empty, setEmpty] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const words = asked.toLowerCase().split(/[^a-z]+/).filter(Boolean);
  const found = PAGES.filter((p) => words.some((w) => p.keywords.some((k) => w.startsWith(k))));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setAsked(q);
    setEmpty(!q);
    if (!q) inputRef.current?.focus();
  };

  return (
    <>
      <form role="search" className="nf-form" onSubmit={submit} noValidate>
        <div className="nf-box">
          <Search size={20} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            className="nf-input"
            aria-label={copy.searchLabel}
            placeholder={copy.placeholder}
            autoComplete="off"
            value={query}
            aria-invalid={empty || undefined}
            aria-describedby={empty ? "nf-error" : undefined}
            onChange={(e) => {
              setQuery(e.target.value);
              setEmpty(false);
            }}
          />
        </div>
        <button type="submit" className="btn btn-gold">
          {copy.search}
        </button>
      </form>
      {empty ? (
        <p id="nf-error" className="nf-error">
          {copy.empty}
        </p>
      ) : null}
      <div role="status">
        {asked ? (
          <div className="nf-results">
            <p>{copy.results.replace("{q}", () => asked)}</p>
            {found.map((p) => (
              <Link key={p.href} href={p.href}>
                {titles[p.title]}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ))}
            {found.length === 0 ? (
              <>
                <p>{copy.none}</p>
                <Link href="/pricing#faq">
                  {copy.questions}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </>
            ) : null}
          </div>
        ) : null}
      </div>
    </>
  );
}
