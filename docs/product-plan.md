# Pawly app plan

Written for: the product owner and the developers who will build the Pawly mobile app and its backend.
Tickets live in Jira project KAN (12 epics, 75 stories). Each story has acceptance criteria and labels `fe`, `be`, `infra`, `qa`, `design` and `phase-0` to `phase-4`.

## 1. What we are building

One mobile app (iOS and Android) for two kinds of people, with no separate vet app:

- **Pet parents** keep one account for every pet in the family (a cat, two budgies and a fish tank, for example), log daily care, get reminders and predictions, and reach a nearby verified vet.
- **Vets** use the same app. After verification a vet mode unlocks: patients, schedule, consults and profile.

Core promises, taken from the product story and the 45 screens already designed:

1. Predict a pet’s next sleep, pee and potty, with confidence, and say what it learned from.
2. Chat with the nearest vet, only in hours the vet sets. Parents cannot set vet time.
3. Find vets and clinics on a map, by nearest location or preferred area.
4. Meetings happen on the vet’s own Cal.com or Calendly page. There are no calls inside Pawly.
5. Every pet kind gets its own routine, and where sex is hard to tell (fish, birds) the app teaches how, and allows “Not sure yet”.

Out of scope for v1: in-app voice or video calls, Bangla language, a shop, pet insurance, wearable devices.

## 2. Proposed technical decisions (confirm before phase 0 ends)

| Area | Proposal | Why |
|---|---|---|
| Mobile | React Native with Expo, TypeScript | One team, both stores, fast iteration |
| API | Node.js, TypeScript, NestJS, REST + WebSocket | Typed, shared types with the app |
| Data | PostgreSQL with PostGIS, Redis | Geo search for vets, job queues for reminders |
| Files | S3-compatible object storage | Pet photos, attachments, prescription PDFs |
| Push | FCM and APNs | Reminders and chat |
| Maps | Mapbox or Google Maps (decide on cost) | Vet map and nearest search |
| Payments | Bangladesh gateway (SSLCommerz, bKash, Nagad) for consults; subscriptions need a store-rules decision | Local payment methods |
| Meetings | Vet-supplied Cal.com or Calendly link | No call infrastructure to run |
| Website | Existing Next.js site in apps/web, dashboard moved to the database | Works on any host |

The design system (teal `#0F766E`, cream `#FBF7F2`, Plus Jakarta Sans) already exists on the website screens and is the spec for the app.

## 3. Phases and epics

| Phase | Goal | Epics (Jira) |
|---|---|---|
| 0 Foundations | Everything needed to build safely | KAN-1 Foundations and DevOps |
| 1 Core for pet parents | Sign up, add pets, log, get reminded | KAN-2 Accounts and onboarding, KAN-3 Pets and household, KAN-4 Daily care and reminders |
| 2 Vets and money | Records, find a vet, book, chat, pay | KAN-5 Health records, KAN-6 Vet discovery and map, KAN-7 Booking, chat, meetings and payments |
| 3 Smart and vet mode | Predictions, vet mode, operations | KAN-8 Predictions and insights, KAN-9 Vet mode, KAN-11 Admin and website |
| 4 Plans and launch | Revenue, hardening, store release | KAN-10 Plans and subscriptions, KAN-12 Quality, security and launch |

**Jira order is the build order.** The KAN list is sorted by Jira rank (first to last). Epics follow the phases above (KAN-1 to KAN-9, then KAN-11, KAN-10, KAN-12), and inside each epic the stories are ranked by dependency: backend and infrastructure first, then the screens that use them, then hardening. Work from the top of the list down.

Story counts: KAN-1 8, KAN-2 6, KAN-3 6, KAN-4 7, KAN-5 6, KAN-6 6, KAN-7 10, KAN-8 6, KAN-9 7, KAN-10 3, KAN-11 4, KAN-12 6.

## 4. Rough timeline

Assumes about 2 mobile engineers, 2 backend engineers, 1 designer part time, 1 QA from phase 2. These are planning estimates, to be replaced once the team has sized the stories.

| Phase | Weeks | Milestone at the end |
|---|---|---|
| 0 | 2 | Empty app talks to a deployed API; CI green |
| 1 | 6 | Internal alpha: create account, add several pets, log care, get a reminder |
| 2 | 8 | Closed beta: find a vet, book, chat and pay in test mode |
| 3 | 6 | Vets onboarded in vet mode; first predictions shown |
| 4 | 6 | Public launch on both stores |

About 28 weeks end to end. The critical path is phase 2: payments, chat and vet availability depend on each other, and the Bangladesh gateway needs an early merchant account.

## 5. Order of work inside a phase

1. Backend model and API first, with seed data from the demo household (Mimi, Kiwi, Sunny, Bubbles; Dr. Nabila Rahman).
2. Screens built against the API, using the existing screen designs as acceptance tests.
3. Each story is done when its acceptance criteria pass on a real device, not only in a simulator.

## 6. Risks

| Risk | Effect | Mitigation |
|---|---|---|
| Payment gateway onboarding is slow | Blocks bookings | Start the merchant application in phase 0 |
| Store rules on subscriptions | Fees or rejection | Write the decision record at the start of KAN-10, not the end |
| Not enough logs for predictions | Weak or wrong predictions | Show defaults clearly, need 7 days of data, backtest in KAN-8 |
| Health data privacy | Legal and trust damage | Owner-controlled sharing, audit log, early security review |
| Vet verification is manual | Slow vet supply | Admin queue in KAN-11, start recruiting vets during phase 1 |
| Map costs grow with use | Unplanned bills | Cost alert, cache geocoding, compare providers |
| Predictions read like diagnoses | Safety and store issues | Copy reviewed by a vet advisor; never name a disease |

## 7. Open questions for the product owner

1. Is Bangladesh the only launch market? It decides payments, SMS provider and data-protection scope.
2. Will subscriptions go through the app stores, a local gateway, or both?
3. Who verifies vets at launch, and against which registry (BVC)?
4. Is there a vet advisor to review prediction wording and the male/female guides?
5. Where should the website and API be hosted (the website dashboard needs the move in KAN-11)?
6. Who owns the Jira board and sprint planning?
