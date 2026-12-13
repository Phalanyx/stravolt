import type { Icon } from "@phosphor-icons/react";
import {
  Gauge,
  LockKey,
  Path,
  Plugs,
  ShieldCheck,
  BatteryCharging,
} from "@phosphor-icons/react";

export type LandingProps = {
  signedIn: boolean;
  rootPath: string;
  signUpPath: string;
  signInPath: string;
  dashboardPath: string;
  privacyPath: string;
  termsPath: string;
  siteUrl: string;
  year: number;
};

export type NavItem = {
  id: string;
  label: string;
};

export const navItems: NavItem[] = [
  { id: "how-it-works", label: "How it works" },
  { id: "connection", label: "Connection" },
  { id: "questions", label: "Questions" },
];

export type Benefit = {
  icon: Icon;
  title: string;
  body: string;
};

export const benefits: Benefit[] = [
  {
    icon: Gauge,
    title: "See the car at a glance",
    body: "Speed, gear, battery, and location on one screen, with a fresh read from the car when you ask.",
  },
  {
    icon: Path,
    title: "Never start a trip log",
    body: "Each drive opens and closes on its own, with distance, duration, average speed, and battery used.",
  },
  {
    icon: BatteryCharging,
    title: "Know where the energy went",
    body: "Battery consumed per trip makes an efficient route and a heavy foot easy to tell apart.",
  },
  {
    icon: LockKey,
    title: "Connect without a password",
    body: "Tesla handles the sign in. Stravolt receives a scoped token and never sees your Tesla password.",
  },
];

export type Step = {
  number: string;
  title: string;
  body: string;
};

export const steps: Step[] = [
  {
    number: "01",
    title: "Create your account",
    body: "Email and password. No credit card, no hardware, and nothing to install in the car.",
  },
  {
    number: "02",
    title: "Approve Tesla access",
    body: "Sign in on Tesla's page, then pair the virtual key in the Tesla app. Your password stays with Tesla.",
  },
  {
    number: "03",
    title: "Drive",
    body: "The dashboard fills in. Park, and the trip closes with its numbers saved.",
  },
];

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "Does Stravolt see my Tesla password?",
    answer:
      "No. Tesla handles the sign in with OAuth 2.0. Stravolt receives a scoped access token and never sees your Tesla password.",
  },
  {
    question: "Which Teslas work with Stravolt?",
    answer:
      "Any Tesla that supports Fleet API access and telemetry in the Tesla app.",
  },
  {
    question: "How often does data update?",
    answer:
      "Gear updates every second. Speed and location update every five seconds. Battery state updates every minute. Trip totals update as intervals arrive.",
  },
  {
    question: "Does it drain the battery?",
    answer:
      "Stravolt reads the telemetry stream Tesla pushes and only refreshes the car when you ask for an update. It does not poll the vehicle in a loop.",
  },
  {
    question: "What happens when I park?",
    answer:
      "The active trip closes, and the final distance, duration, speed, and battery numbers are saved to your history.",
  },
  {
    question: "Can I use more than one vehicle?",
    answer:
      "Yes. Stravolt syncs the vehicles on your Tesla account, and each one keeps its own trips and history.",
  },
  {
    question: "Is my location shared?",
    answer:
      "Trip locations stay in your account and appear only in your own vehicle history.",
  },
  {
    question: "Can I remove my data?",
    answer:
      "Disconnect the vehicle from Settings to revoke access. Deleting your account removes your vehicles and their trips.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Stravolt is free to use. No credit card is required to connect a vehicle.",
  },
];

export type TrustPoint = {
  icon: Icon;
  label: string;
};

export const trustPoints: TrustPoint[] = [
  { icon: ShieldCheck, label: "OAuth 2.0 sign in, handled by Tesla" },
  { icon: LockKey, label: "Tokens encrypted at rest" },
  { icon: Plugs, label: "Disconnect from Settings whenever you want" },
];

export const finalCta = {
  heading: "Your Tesla is already sending the data.",
  body: "Connect Stravolt and watch the first drive land. Free to use, no credit card, and you can disconnect whenever you want.",
  cta: "Connect your Tesla",
};

export const hero = {
  eyebrow: "Live telemetry for Tesla",
  headingLines: ["Your Tesla, live.", "Your drives, kept."],
  subhead:
    "Speed, gear, battery, and location flow from Tesla's official Fleet API into one dashboard. Every trip is recorded automatically, with its distance, duration, and battery used.",
  cta: "Connect your Tesla",
  risk: "Free to use. No credit card.",
  proof: "Official Tesla Fleet API",
};

export const tagline =
  "The drive ends. The data stays.";

export const footerTagline = "Live telemetry for Tesla owners.";
