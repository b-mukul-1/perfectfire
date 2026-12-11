/**
 * Fire protection services catalogue. Single source of truth for the
 * homepage, /services, /services/[slug], navigation, footer, sitemap and
 * the quote form's options.
 *
 * Standards are cited by number only where the edition varies between BIS
 * listings. Copy avoids unverified claims (years, client counts, licences).
 */

export type SolutionGroup = "detection" | "water" | "special" | "care";

export interface Solution {
  slug: string;
  name: string;
  /** One line, shown on cards. */
  summary: string;
  group: SolutionGroup;
  icon: SolutionIconName;
  image?: string;
  imageAlt?: string;
  intro: string;
  /** What the system or service includes. */
  includes: string[];
  /** Typical buildings and areas. */
  usedIn: string[];
  standards: string[];
  faqs: { question: string; answer: string }[];
  /** Link to the extinguisher catalogue instead of only the quote form. */
  catalogueHref?: string;
}

export type SolutionIconName =
  | "alarm"
  | "hydrant"
  | "sprinkler"
  | "pump"
  | "gas"
  | "kitchen"
  | "extinguisher"
  | "signage"
  | "noc"
  | "amc"
  | "training";

export const SOLUTION_GROUPS: Record<SolutionGroup, string> = {
  detection: "Detection & alarm",
  water: "Water-based systems",
  special: "Suppression & extinguishers",
  care: "Compliance & maintenance",
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "fire-hydrant-system",
    name: "Fire hydrant systems",
    summary: "Internal and yard hydrants, hose reels and landing valves.",
    group: "water",
    icon: "hydrant",
    image: "/images/hero-fire-protection.jpg",
    imageAlt: "Red fire hydrant pipework with valves and pressure gauges",
    intro:
      "A hydrant system gives firefighters and trained staff a ready supply of pressurised water on every floor. We design the pipe network, install risers, landing valves and hose reels, and test the whole line before handover.",
    includes: [
      "Wet riser and down-comer pipework",
      "Landing valves and hose cabinets",
      "First-aid hose reels",
      "External yard hydrants",
      "Fire brigade inlet connection",
      "Pressure testing and flushing",
    ],
    usedIn: ["High-rise residential", "Commercial towers", "Hospitals and hotels", "Factories and warehouses", "Malls and shopping complexes"],
    standards: ["IS 13039", "IS 3844", "NBC 2016 Part 4"],
    faqs: [
      {
        question: "Can you upgrade an old hydrant system?",
        answer:
          "Yes. We survey the existing lines, replace corroded pipes, valves and hoses, and test the system so it meets current requirements.",
      },
      {
        question: "Do you also install the pump room?",
        answer: "Yes. Hydrant systems are usually installed together with the fire pumps and their control panels.",
      },
    ],
  },
  {
    slug: "fire-sprinkler-system",
    name: "Sprinkler systems",
    summary: "Automatic sprinklers that act on the fire as it starts.",
    group: "water",
    icon: "sprinkler",
    image: "/images/app-warehouse-industrial.jpg",
    imageAlt: "High-bay warehouse with overhead sprinkler pipework",
    intro:
      "Sprinklers open automatically when heat reaches them, controlling a fire in its first minutes. We size the system for your hazard, lay out the heads and pipework, and commission it with the alarm valve and flow switches.",
    includes: [
      "Hydraulic design and layout drawings",
      "Pendant, upright and sidewall heads",
      "Installation control and alarm valves",
      "Flow switches linked to the fire alarm",
      "Mains, branches and hangers",
      "Hydrostatic testing and commissioning",
    ],
    usedIn: ["Warehouses", "Basements and car parks", "Offices", "Hotels", "Shopping malls"],
    standards: ["IS 15105", "NBC 2016 Part 4"],
    faqs: [
      {
        question: "Will a sprinkler flood the whole floor?",
        answer: "No. Each head opens on its own when it reaches its rated temperature, so usually only the heads near the fire operate.",
      },
      {
        question: "Can sprinklers be added to an existing building?",
        answer: "Yes. We plan the pipe routes around the existing ceilings and services to keep the work as tidy as possible.",
      },
    ],
  },
  {
    slug: "fire-alarm-detection-system",
    name: "Fire alarm & detection",
    summary: "Smoke and heat detectors, panels, call points and hooters.",
    group: "detection",
    icon: "alarm",
    image: "/images/app-commercial-office.jpg",
    imageAlt: "Office interior with ceiling-mounted detection devices",
    intro:
      "Early warning saves lives. We install conventional and addressable fire alarm systems that detect smoke or heat, show the exact zone on the panel, and alert everyone in the building.",
    includes: [
      "Conventional and addressable panels",
      "Smoke, heat and multi-sensor detectors",
      "Manual call points",
      "Hooters, sounders and strobes",
      "Public address and voice evacuation",
      "Integration with sprinklers and lift controls",
    ],
    usedIn: ["Offices", "Schools and colleges", "Hospitals", "Hotels", "Residential societies"],
    standards: ["IS 2189", "NBC 2016 Part 4"],
    faqs: [
      {
        question: "Conventional or addressable: which do I need?",
        answer:
          "Conventional panels suit smaller buildings and show the zone of a fire. Addressable panels show the exact device, which helps in larger or multi-floor sites.",
      },
      {
        question: "How often should detectors be tested?",
        answer: "Detectors and call points should be tested regularly as part of a maintenance contract, with records kept for audits.",
      },
    ],
  },
  {
    slug: "fire-pumps-and-pump-room",
    name: "Fire pumps & pump rooms",
    summary: "Main, jockey and diesel pumps with control panels.",
    group: "water",
    icon: "pump",
    image: "/images/about-engineering.jpg",
    imageAlt: "Engineers inspecting a fire pump room",
    intro:
      "Hydrants and sprinklers are only as good as the pumps behind them. We supply and install complete pump sets with automatic controls, so the system starts on its own when pressure drops.",
    includes: [
      "Electric main pumps",
      "Jockey pumps for pressure maintenance",
      "Diesel standby pumps",
      "Automatic control panels",
      "Suction and delivery manifolds",
      "Performance testing at handover",
    ],
    usedIn: ["Residential towers", "Industrial plants", "Commercial complexes", "Hospitals", "Warehouses"],
    standards: ["IS 12469", "NBC 2016 Part 4"],
    faqs: [
      {
        question: "Why is a diesel pump needed?",
        answer: "The diesel pump keeps the system running if the electricity supply fails during a fire.",
      },
      {
        question: "Do you service existing pump rooms?",
        answer: "Yes. We test pump performance, check the panels and repair or replace worn parts under a maintenance contract.",
      },
    ],
  },
  {
    slug: "gas-suppression-system",
    name: "Gas suppression systems",
    summary: "Clean agent and CO2 flooding for server and panel rooms.",
    group: "special",
    icon: "gas",
    image: "/images/blog-co2-vs-abc.jpg",
    imageAlt: "Server room with a CO2 extinguisher beside the racks",
    intro:
      "Water damages electronics. Gas suppression puts out fires in server rooms, electrical panels and archives without leaving residue. We design the system for the room size and seal, then commission it with detection and release controls.",
    includes: [
      "Clean agent systems (FM-200, Novec 1230)",
      "CO2 total flooding systems",
      "Panel and tube-based suppression for electrical cabinets",
      "Detection and release control panels",
      "Room integrity checks",
      "Warning signs and abort switches",
    ],
    usedIn: ["Server and data rooms", "Electrical and battery rooms", "Control rooms", "Record and archive rooms", "Telecom shelters"],
    standards: ["IS 15493", "NBC 2016 Part 4"],
    faqs: [
      {
        question: "Is clean agent safe for people?",
        answer:
          "Clean agents such as FM-200 and Novec 1230 are designed for occupied rooms at the correct concentration. CO2 flooding is only used in unoccupied spaces.",
      },
      {
        question: "Can you protect just one electrical panel?",
        answer: "Yes. Tube-based systems fit inside individual panels and trigger automatically when the tube detects heat.",
      },
    ],
  },
  {
    slug: "kitchen-fire-suppression",
    name: "Kitchen fire suppression",
    summary: "Automatic wet chemical systems over cooking lines.",
    group: "special",
    icon: "kitchen",
    intro:
      "Cooking-oil fires spread fast through hoods and ducts. A kitchen suppression system detects the fire, sprays wet chemical over the appliances and cuts off the gas supply automatically.",
    includes: [
      "Wet chemical suppression units",
      "Nozzles over appliances, hood and duct",
      "Automatic gas shut-off valve",
      "Manual pull station",
      "Class F (K) extinguishers",
      "Staff handover and training",
    ],
    usedIn: ["Restaurants", "Hotels", "Cloud kitchens", "Hospital and office canteens", "Food courts"],
    standards: ["UL 300", "NBC 2016 Part 4"],
    faqs: [
      {
        question: "Will it disrupt the kitchen?",
        answer: "Installation is planned around service hours. Most kitchens are fitted with minimal downtime.",
      },
    ],
  },
  {
    slug: "fire-extinguishers",
    name: "Fire extinguishers",
    summary: "Supply, installation, refilling and pressure testing.",
    group: "special",
    icon: "extinguisher",
    image: "/images/product-dry-powder-extinguisher.jpg",
    imageAlt: "ABC dry powder fire extinguisher",
    intro:
      "The first response to any fire. We supply the right extinguisher for each hazard, mount it at the right place, and keep it ready with refilling and pressure testing.",
    includes: [
      "ABC powder, CO2, foam, water and clean agent types",
      "Wheeled trolley units for large risks",
      "Placement plan and wall mounting",
      "Refilling and recharging",
      "Hydraulic pressure testing",
      "Service tags and records",
    ],
    usedIn: ["Every building type", "Vehicles and fleets", "Shops and showrooms", "Factories", "Homes and societies"],
    standards: ["IS 15683", "IS 2190"],
    catalogueHref: "/products",
    faqs: [
      {
        question: "How often do extinguishers need refilling?",
        answer: "After any use, and as per the maintenance schedule in IS 2190. We track due dates for you under an AMC.",
      },
    ],
  },
  {
    slug: "fire-signage-emergency-lighting",
    name: "Signage & emergency lighting",
    summary: "Glow-in-the-dark exit signs, evacuation plans and lights.",
    group: "detection",
    icon: "signage",
    image: "/images/blog-nbc-commercial-photo.jpg",
    imageAlt: "Stairwell with an illuminated exit sign",
    intro:
      "In smoke or a power cut, people need to find the way out. We fit photoluminescent signs, emergency lights and floor evacuation plans along every escape route.",
    includes: [
      "Photoluminescent exit and direction signs",
      "Emergency and exit lights",
      "Floor-wise evacuation plans",
      "Fire equipment location signs",
      "Assembly point signage",
      "Stair and floor identification",
    ],
    usedIn: ["Offices", "Schools", "Hospitals", "Factories", "Residential societies"],
    standards: ["IS 12349", "IS 9457", "NBC 2016 Part 4"],
    faqs: [
      {
        question: "Do glow signs need electricity?",
        answer: "No. Photoluminescent signs charge from normal lighting and glow on their own when the lights go out.",
      },
    ],
  },
  {
    slug: "fire-audit-and-noc",
    name: "Fire audit & NOC support",
    summary: "Site audits, drawings and help with fire NOC applications.",
    group: "care",
    icon: "noc",
    intro:
      "Many Delhi buildings need a fire NOC, depending on their use, height and floor area. We audit your building against the fire rules, fix the gaps, prepare the drawings and documents, and help you through the application and renewal.",
    includes: [
      "Fire safety audit and gap report",
      "Requirement check against Delhi Fire Service rules",
      "Fire fighting layout drawings",
      "Document preparation for the application",
      "Support during fire department inspection",
      "NOC renewal reminders",
    ],
    usedIn: ["Residential and business buildings above 15 m", "Schools and institutions", "Hospitals", "Hotels and restaurants", "Factories and warehouses"],
    standards: ["Delhi Fire Service Rules 2010", "NBC 2016 Part 4"],
    faqs: [
      {
        question: "Does my building need a fire NOC?",
        answer:
          "It depends on the building's use, height and floor area. For example, residential and business buildings above 15 m need one in Delhi, while schools, shops and institutions have lower limits. We check your building and tell you.",
      },
      {
        question: "Can you guarantee the NOC?",
        answer:
          "The NOC is issued by the fire department after inspection. We make sure your systems and documents meet the requirements, which is what the inspection checks.",
      },
    ],
  },
  {
    slug: "amc-fire-safety-maintenance",
    name: "AMC & maintenance",
    summary: "Scheduled checks and repairs for every fire system.",
    group: "care",
    icon: "amc",
    image: "/images/blog-inspection.jpg",
    imageAlt: "Technician checking an extinguisher pressure gauge",
    intro:
      "Fire systems must work on the one day they are needed. An annual maintenance contract keeps hydrants, sprinklers, alarms, pumps and extinguishers tested and ready, with records for audits and NOC renewal.",
    includes: [
      "Scheduled inspection and testing visits",
      "Pump and panel performance checks",
      "Detector and call point testing",
      "Extinguisher refilling and pressure checks",
      "Breakdown support",
      "Service reports for audits",
    ],
    usedIn: ["Residential societies", "Commercial buildings", "Factories", "Hospitals", "Schools"],
    standards: ["IS 2190", "IS 2189", "NBC 2016 Part 4"],
    faqs: [
      {
        question: "Can you take over systems installed by someone else?",
        answer: "Yes. We start with a full inspection, report what needs fixing, and then maintain the system on a regular schedule.",
      },
    ],
  },
  {
    slug: "fire-safety-training-mock-drills",
    name: "Training & mock drills",
    summary: "Hands-on extinguisher training and evacuation drills.",
    group: "care",
    icon: "training",
    image: "/images/blog-fire-classes-guide-photo.jpg",
    imageAlt: "Staff practising with a fire extinguisher during live training",
    intro:
      "Equipment only helps if people know how to use it. We train your staff with live extinguisher demonstrations and run evacuation drills so everyone knows what to do.",
    includes: [
      "Live fire extinguisher demonstrations",
      "Evacuation mock drills",
      "Fire warden training",
      "Classes of fire and the right extinguisher",
      "Using hose reels and alarm call points",
      "Drill reports for your records",
    ],
    usedIn: ["Offices", "Schools", "Hospitals", "Factories", "Residential societies"],
    standards: ["NBC 2016 Part 4"],
    faqs: [
      {
        question: "How long does a training session take?",
        answer: "Sessions are planned around your team size and site. Most are completed in a few hours, including a practical demonstration.",
      },
    ],
  },
];

export const LIFECYCLE = [
  { title: "Site survey", text: "We visit, study the building and list the risks." },
  { title: "Design", text: "System layout and drawings to the applicable codes." },
  { title: "Supply & install", text: "Equipment supplied, pipework and wiring installed on site." },
  { title: "Test & commission", text: "Every line, pump and detector tested before handover." },
  { title: "NOC support", text: "Documents and inspection support for the fire department." },
  { title: "AMC", text: "Regular checks that keep the systems ready." },
];

export function getSolution(slug: string) {
  return SOLUTIONS.find((s) => s.slug === slug);
}
