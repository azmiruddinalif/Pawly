// Generated from the Pawly design canvas. Edit freely.
import type { ComponentType } from "react";
import type { ScreenProps } from "./types";
import WelcomeScreen from "./Welcome";
import Welcome2Screen from "./Welcome2";
import MainScreen from "./Main";
import SignUpScreen from "./SignUp";
import ResetPasswordScreen from "./ResetPassword";
import AccountReadyScreen from "./AccountReady";
import AddFishScreen from "./AddFish";
import SexGuideScreen from "./SexGuide";
import HouseholdScreen from "./Household";
import SignInScreen from "./SignIn";
import OtpScreen from "./Otp";
import SpeciesScreen from "./Species";
import PetDetailsScreen from "./PetDetails";
import HealthInfoScreen from "./HealthInfo";
import RoutineScreen from "./Routine";
import HomeScreen from "./Home";
import QuickLogScreen from "./QuickLog";
import HealthLogScreen from "./HealthLog";
import MyPetsScreen from "./MyPets";
import NotificationsScreen from "./Notifications";
import ReminderSettingsScreen from "./ReminderSettings";
import TimelineScreen from "./Timeline";
import VaccinesScreen from "./Vaccines";
import InsightsScreen from "./Insights";
import FindVetScreen from "./FindVet";
import VetProfileScreen from "./VetProfile";
import BookSlotScreen from "./BookSlot";
import PaymentScreen from "./Payment";
import ConfirmedScreen from "./Confirmed";
import AppointmentsScreen from "./Appointments";
import ChatScreen from "./Chat";
import MeetingScreen from "./Meeting";
import PrescriptionScreen from "./Prescription";
import ReviewScreen from "./Review";
import PlansScreen from "./Plans";
import ProfileScreen from "./Profile";
import PredictionsScreen from "./Predictions";
import VetMapScreen from "./VetMap";
import ChatSlotsScreen from "./ChatSlots";
import VetTodayScreen from "./VetToday";
import VetPatientsScreen from "./VetPatients";
import VetPatientScreen from "./VetPatient";
import VetScheduleScreen from "./VetSchedule";
import VetInboxScreen from "./VetInbox";
import VetProfileEditScreen from "./VetProfileEdit";

export type { ScreenProps };

export const SCREENS = {
  Welcome: WelcomeScreen,
  Welcome2: Welcome2Screen,
  Main: MainScreen,
  SignUp: SignUpScreen,
  ResetPassword: ResetPasswordScreen,
  AccountReady: AccountReadyScreen,
  AddFish: AddFishScreen,
  SexGuide: SexGuideScreen,
  Household: HouseholdScreen,
  SignIn: SignInScreen,
  Otp: OtpScreen,
  Species: SpeciesScreen,
  PetDetails: PetDetailsScreen,
  HealthInfo: HealthInfoScreen,
  Routine: RoutineScreen,
  Home: HomeScreen,
  QuickLog: QuickLogScreen,
  HealthLog: HealthLogScreen,
  MyPets: MyPetsScreen,
  Notifications: NotificationsScreen,
  ReminderSettings: ReminderSettingsScreen,
  Timeline: TimelineScreen,
  Vaccines: VaccinesScreen,
  Insights: InsightsScreen,
  FindVet: FindVetScreen,
  VetProfile: VetProfileScreen,
  BookSlot: BookSlotScreen,
  Payment: PaymentScreen,
  Confirmed: ConfirmedScreen,
  Appointments: AppointmentsScreen,
  Chat: ChatScreen,
  Meeting: MeetingScreen,
  Prescription: PrescriptionScreen,
  Review: ReviewScreen,
  Plans: PlansScreen,
  Profile: ProfileScreen,
  Predictions: PredictionsScreen,
  VetMap: VetMapScreen,
  ChatSlots: ChatSlotsScreen,
  VetToday: VetTodayScreen,
  VetPatients: VetPatientsScreen,
  VetPatient: VetPatientScreen,
  VetSchedule: VetScheduleScreen,
  VetInbox: VetInboxScreen,
  VetProfileEdit: VetProfileEditScreen,
} satisfies Record<string, ComponentType<ScreenProps>>;

export type ScreenName = keyof typeof SCREENS;

export const SCREEN_NAMES = Object.keys(SCREENS) as ScreenName[];

/** Screens from the vet side of the app. */
export const VET_SCREENS: ScreenName[] = ["VetToday", "VetPatients", "VetPatient", "VetSchedule", "VetInbox", "VetProfileEdit"];

export const isScreen = (s: string): s is ScreenName => s in SCREENS;
