import type { ScreenName } from "@/components/screens";

/** The Pawly app flow by flow: pet parent mode, then vet mode at the end. */
export const APP_FLOWS: ScreenName[][] = [
  ["Welcome", "Welcome2", "Main", "SignUp", "Otp", "SignIn", "ResetPassword"],
  ["AccountReady", "Species", "PetDetails", "AddFish", "SexGuide", "Household", "HealthInfo", "Routine"],
  ["Home", "QuickLog", "HealthLog", "MyPets"],
  ["Predictions", "Insights", "Notifications", "ReminderSettings", "Timeline", "Vaccines"],
  ["FindVet", "VetMap", "VetProfile", "BookSlot", "Payment", "Confirmed"],
  ["ChatSlots", "Appointments", "Chat", "Meeting", "Prescription", "Review"],
  ["Plans", "Profile"],
  ["VetToday", "VetPatients", "VetPatient", "VetSchedule", "VetInbox", "VetProfileEdit"],
];

/** The vet mode demo on the For vets page. */
export const VET_FLOWS: ScreenName[][] = [
  ["VetToday", "VetPatients", "VetPatient"],
  ["VetSchedule", "ChatSlots"],
  ["VetInbox"],
  ["VetProfileEdit", "VetProfile"],
];
