/**
 * Page sections that can be shown or hidden from the admin dashboard.
 * Ids are "<page>.<block>". `content` names the dashboard text section to edit.
 */
export const PAGE_BLOCKS = [
  {
    page: "home",
    label: "Home page",
    path: "/",
    blocks: [
      { id: "home.hero", label: "Hero", hint: "Headline, buttons, pet photo, the Today phone, reminder cards and the spinning badge", content: "home" },
      { id: "home.marquee", label: "Pet names strip", hint: "Scrolling list of supported pets", content: "species" },
      { id: "home.steps", label: "How it works", hint: "Three setup steps", content: "home" },
      { id: "home.splits", label: "Feature sections", hint: "Six features that scroll past a pinned phone: daily care, forecasts, reminders, records, vets, consults", content: "home" },
      { id: "home.bento", label: "All in one grid", hint: "Reminder, record, privacy and vet cards", content: "home" },
      { id: "home.stats", label: "Numbers", hint: "Count-up numbers on the dark band", content: "home" },
      { id: "home.demo", label: "Live demo", hint: "Tappable phone demo", content: "demo" },
      { id: "home.pets", label: "Pets", hint: "Species cards", content: "home" },
      { id: "home.stories", label: "Stories", hint: "User story teaser", content: "home" },
      { id: "home.vets", label: "For vets", hint: "Vets get their own app, with an app switch", content: "home" },
      { id: "home.faq", label: "FAQ", hint: "Common questions", content: "faq" },
      { id: "home.cta", label: "Download banner", hint: "Marigold closing banner with store buttons", content: "home" },
    ],
  },
  {
    page: "features",
    label: "Features page",
    path: "/features",
    blocks: [
      { id: "features.hero", label: "Page header", hint: "Title and intro", content: "features" },
      { id: "features.grid", label: "Feature cards", hint: "Grid of features", content: "features" },
      { id: "features.how", label: "How it works", hint: "Step by step", content: "features" },
      { id: "features.privacy", label: "Privacy", hint: "Your data section", content: "features" },
      { id: "features.cta", label: "Call to action", hint: "Closing banner", content: "features" },
    ],
  },
  {
    page: "pets",
    label: "Pets page",
    path: "/pets",
    blocks: [
      { id: "pets.hero", label: "Page header", hint: "Title and intro", content: "pets" },
      { id: "pets.grid", label: "Species cards", hint: "One card per kind of pet", content: "species" },
      { id: "pets.adapt", label: "Routines adapt", hint: "How routines change by species and age", content: "pets" },
      { id: "pets.cta", label: "Call to action", hint: "Closing banner", content: "pets" },
    ],
  },
  {
    page: "stories",
    label: "Stories page",
    path: "/stories",
    blocks: [
      { id: "stories.hero", label: "Page header", hint: "Title and intro", content: "stories" },
      { id: "stories.items", label: "Pet parent stories", hint: "All five stories", content: "stories" },
      { id: "stories.vets", label: "Pawly Vet stories", hint: "Two stories from vets", content: "stories" },
      { id: "stories.cta", label: "Call to action", hint: "Closing banner", content: "stories" },
    ],
  },
  {
    page: "screens",
    label: "App screens page",
    path: "/app-screens",
    blocks: [
      { id: "screens.hero", label: "Page header", hint: "Title and intro", content: "screensPage" },
      { id: "screens.demo", label: "Live demo", hint: "Tappable phone demo", content: "demo" },
      { id: "screens.gallery", label: "Screen gallery", hint: "All screens by flow", content: "screensPage" },
    ],
  },
  {
    page: "vets",
    label: "For vets page",
    path: "/vets",
    blocks: [
      { id: "vets.hero", label: "Hero", hint: "Headline and vet dashboard phone", content: "vetsPage" },
      { id: "vets.modes", label: "Two apps, one Pawly", hint: "Steps and app switch", content: "vetsPage" },
      { id: "vets.can", label: "What vets can do", hint: "Six capability cards", content: "vetsPage" },
      { id: "vets.admin", label: "Vet web panel preview", hint: "Clickable web panel", content: "vetsPage" },
      { id: "vets.schedule", label: "How scheduling works", hint: "Vet hours and parent booking", content: "vetsPage" },
      { id: "vets.profile", label: "Vet profile", hint: "Editor and public view", content: "vetsPage" },
      { id: "vets.demo", label: "Pawly Vet demo", hint: "Tappable vet demo", content: "vetDemo" },
      { id: "vets.clinic", label: "Clinics", hint: "Clinic account", content: "vetsPage" },
      { id: "vets.cta", label: "Call to action", hint: "Closing banner", content: "vetsPage" },
    ],
  },
  {
    page: "pricing",
    label: "Pricing page",
    path: "/pricing",
    blocks: [
      { id: "pricing.hero", label: "Page header", hint: "Title and intro", content: "pricing" },
      { id: "pricing.parents", label: "Pet parent plans", hint: "Free and Pet Plus", content: "pricing" },
      { id: "pricing.vets", label: "Vet and clinic plans", hint: "Four plans and note", content: "pricing" },
      { id: "pricing.faq", label: "FAQ", hint: "Common questions", content: "faq" },
      { id: "pricing.cta", label: "Call to action", hint: "Closing banner", content: "pricing" },
    ],
  },
  {
    page: "site",
    label: "Whole site",
    path: "/",
    blocks: [{ id: "site.chat", label: "Chat assistant", hint: "Chat button in the bottom right of every page", content: "chat" }],
  },
] as const;

export type BlockId = (typeof PAGE_BLOCKS)[number]["blocks"][number]["id"];

const ALL = new Set<string>(PAGE_BLOCKS.flatMap((p) => p.blocks.map((b) => b.id)));
export const isBlockId = (s: string): s is BlockId => ALL.has(s);
