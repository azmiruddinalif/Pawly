import type { ScreenName } from "@/components/screens";

/** The apps flow by flow: Pawly for pet parents, then Pawly Vet at the end. */
export const APP_FLOWS: ScreenName[][] = [
  ["Welcome", "SignUp", "Onboarding", "OnboardBasics", "OnboardHealth", "OnboardRoutine", "Passport"],
  ["Today", "LogMeal", "Notifications", "Routine", "Journal", "Health", "MyPets"],
  ["Sense", "SenseChat", "Vets", "VetProfile", "Booked", "WaitingRoom", "Live", "ConsultSummary"],
  ["Shop", "Category", "Product", "Cart", "Checkout", "OrderTracking"],
  ["Profile", "NotificationSettings", "Membership"],
  ["VetToday", "VetPatients", "VetPatient", "VetSchedule", "VetInbox", "VetProfileEdit"],
];

/** The Pawly Vet demo on the For vets page. */
export const VET_FLOWS: ScreenName[][] = [
  ["VetToday", "VetPatients", "VetPatient"],
  ["VetSchedule", "VetProfile"],
  ["VetInbox"],
  ["VetProfileEdit"],
];
