import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BellRing,
  ChefHat,
  DoorOpen,
  Droplets,
  FileCheck2,
  FireExtinguisher,
  Gauge,
  ShowerHead,
  Users,
  Wind,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { LIFECYCLE, SOLUTIONS, type Solution, type SolutionIconName } from "@/lib/solutions";
import { stagger } from "@/lib/reveal";

const ICONS: Record<SolutionIconName, LucideIcon> = {
  alarm: BellRing,
  hydrant: Droplets,
  sprinkler: ShowerHead,
  pump: Gauge,
  gas: Wind,
  kitchen: ChefHat,
  extinguisher: FireExtinguisher,
  signage: DoorOpen,
  noc: FileCheck2,
  amc: Wrench,
  training: Users,
};

export function SolutionIcon({ name, className }: { name: SolutionIconName; className?: string }) {
  const Icon = ICONS[name];
  return <Icon className={className} aria-hidden="true" />;
}

/** Bento layout slots for the eight installed systems, in display order. */
const SYSTEM_ORDER = [
  "fire-hydrant-system",
  "fire-sprinkler-system",
  "fire-alarm-detection-system",
  "gas-suppression-system",
  "fire-pumps-and-pump-room",
  "fire-extinguishers",
  "fire-signage-emergency-lighting",
  "kitchen-fire-suppression",
];
const SLOT_CLASSES = [
  "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  "sm:col-span-2 lg:col-span-2",
  "",
  "",
  "",
  "",
  "",
  "",
];

function SystemTile({ solution, slot }: { solution: Solution; slot: number }) {
  const large = slot === 0;
  return (
    <Link
      href={`/services/${solution.slug}`}
      data-reveal="scale"
      style={stagger(slot, 0.07)}
      className={`group relative flex min-h-[240px] flex-col justify-end overflow-hidden rounded-md bg-[#101C2C] p-5 sm:p-6 text-white ${SLOT_CLASSES[slot]}`}
    >
      {solution.image ? (
        <>
          <Image
            src={solution.image}
            alt=""
            fill
            sizes={large ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1522] via-[#0B1522]/55 to-[#0B1522]/5" />
        </>
      ) : (
        <SolutionIcon
          name={solution.icon}
          className="absolute -right-6 -top-6 h-40 w-40 text-white/[0.06] transition-transform duration-700 group-hover:scale-110"
        />
      )}
      <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm transition-colors group-hover:bg-[#C2410C]">
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="relative">
        <SolutionIcon name={solution.icon} className="mb-3 h-6 w-6 text-[#FB923C]" />
        <h3 className={`font-display font-bold leading-tight ${large ? "text-2xl sm:text-3xl" : "text-xl"}`}>{solution.name}</h3>
        <p className={`mt-1.5 text-[#C8D4E2] ${large ? "text-base max-w-md" : "text-sm"}`}>{solution.summary}</p>
      </div>
    </Link>
  );
}

export function SystemsBento() {
  const systems = SYSTEM_ORDER.map((slug) => SOLUTIONS.find((s) => s.slug === slug)).filter(Boolean) as Solution[];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[250px] gap-3 sm:gap-4">
      {systems.map((solution, index) => (
        <SystemTile key={solution.slug} solution={solution} slot={index} />
      ))}
    </div>
  );
}

export function CareServices() {
  const care = SOLUTIONS.filter((s) => s.group === "care");
  return (
    <div className="grid md:grid-cols-3 gap-px overflow-hidden rounded-md border border-[#D8E0E8] bg-[#D8E0E8]">
      {care.map((s, i) => (
        <Link key={s.slug} href={`/services/${s.slug}`} data-reveal style={stagger(i, 0.12)} className="group flex flex-col bg-white p-7 sm:p-8 hover:bg-[#FFFBF8] transition-colors">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#FFF1E8]">
            <SolutionIcon name={s.icon} className="h-6 w-6 text-[#C2410C]" />
          </span>
          <h3 className="mt-6 font-display text-xl font-bold text-[#101C2C]">{s.name}</h3>
          <p className="mt-2 text-[#526171]">{s.summary}</p>
          <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#B83B08]">
            Learn more
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}

/** Six-step project sequence joined by a "fire main" line. */
export function LifecycleLine({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <ol className="relative grid gap-8 md:grid-cols-3 lg:grid-cols-6 lg:gap-6">
      <span
        aria-hidden="true"
        data-reveal="line"
        className="absolute left-[19px] top-2 bottom-2 w-[3px] rounded-full bg-gradient-to-b from-[#C2410C] to-[#F59E0B] md:hidden lg:block lg:left-5 lg:right-5 lg:top-[19px] lg:bottom-auto lg:h-[3px] lg:w-auto lg:bg-gradient-to-r"
      />
      {LIFECYCLE.map((step, index) => (
        <li key={step.title} data-reveal style={stagger(index, 0.22)} className="relative flex gap-4 lg:block">
          <span
            className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[3px] border-[#C2410C] font-display text-sm font-bold ${
              dark ? "bg-[#101C2C] text-white" : "bg-white text-[#101C2C]"
            }`}
          >
            {index + 1}
          </span>
          <div className="lg:mt-5">
            <h3 className={`font-display text-lg font-bold ${dark ? "text-white" : "text-[#101C2C]"}`}>{step.title}</h3>
            <p className={`mt-1 text-sm leading-relaxed ${dark ? "text-[#B8C7D9]" : "text-[#526171]"}`}>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
