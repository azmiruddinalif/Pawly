// Pawly app screens. Pet parent screens are adapted from the Tend prototype design; Pawly Vet screens are Pawly's own.
import type { ComponentType } from "react";
import type { ScreenProps } from "./types";
import WelcomeScreen from "./Welcome";
import SignUpScreen from "./SignUp";
import OnboardingScreen from "./Onboarding";
import OnboardBasicsScreen from "./OnboardBasics";
import OnboardHealthScreen from "./OnboardHealth";
import OnboardRoutineScreen from "./OnboardRoutine";
import PassportScreen from "./Passport";
import TodayScreen from "./Today";
import LogMealScreen from "./LogMeal";
import NotificationsScreen from "./Notifications";
import RoutineScreen from "./Routine";
import JournalScreen from "./Journal";
import HealthScreen from "./Health";
import MyPetsScreen from "./MyPets";
import SenseScreen from "./Sense";
import SenseChatScreen from "./SenseChat";
import VetsScreen from "./Vets";
import VetProfileScreen from "./VetProfile";
import BookedScreen from "./Booked";
import WaitingRoomScreen from "./WaitingRoom";
import LiveScreen from "./Live";
import ConsultSummaryScreen from "./ConsultSummary";
import ShopScreen from "./Shop";
import CategoryScreen from "./Category";
import ProductScreen from "./Product";
import CartScreen from "./Cart";
import CheckoutScreen from "./Checkout";
import OrderTrackingScreen from "./OrderTracking";
import ProfileScreen from "./Profile";
import NotificationSettingsScreen from "./NotificationSettings";
import MembershipScreen from "./Membership";
import VetTodayScreen from "./VetToday";
import VetPatientsScreen from "./VetPatients";
import VetPatientScreen from "./VetPatient";
import VetScheduleScreen from "./VetSchedule";
import VetInboxScreen from "./VetInbox";
import VetProfileEditScreen from "./VetProfileEdit";

export type { ScreenProps };

export const SCREENS = {
  Welcome: WelcomeScreen,
  SignUp: SignUpScreen,
  Onboarding: OnboardingScreen,
  OnboardBasics: OnboardBasicsScreen,
  OnboardHealth: OnboardHealthScreen,
  OnboardRoutine: OnboardRoutineScreen,
  Passport: PassportScreen,
  Today: TodayScreen,
  LogMeal: LogMealScreen,
  Notifications: NotificationsScreen,
  Routine: RoutineScreen,
  Journal: JournalScreen,
  Health: HealthScreen,
  MyPets: MyPetsScreen,
  Sense: SenseScreen,
  SenseChat: SenseChatScreen,
  Vets: VetsScreen,
  VetProfile: VetProfileScreen,
  Booked: BookedScreen,
  WaitingRoom: WaitingRoomScreen,
  Live: LiveScreen,
  ConsultSummary: ConsultSummaryScreen,
  Shop: ShopScreen,
  Category: CategoryScreen,
  Product: ProductScreen,
  Cart: CartScreen,
  Checkout: CheckoutScreen,
  OrderTracking: OrderTrackingScreen,
  Profile: ProfileScreen,
  NotificationSettings: NotificationSettingsScreen,
  Membership: MembershipScreen,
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
