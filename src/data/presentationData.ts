export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "repower" | "driveline" | "gearbox";
}

export interface FrameworkPillar {
  title: string;
  description: string;
  image: string;
  caption: string;
}

export interface LifecycleStage {
  step: number;
  title: string;
  shortTitle: string;
  description: string;
  primaryImage: string;
  secondaryImage?: string;
  imageAlt: string;
  deliverables: string[];
}

export interface AxleCategory {
  title: string;
  accent: "red" | "blue" | "teal";
  tag?: string;
  bullets: string[];
  image?: string;
  imageCaption?: string;
}

export interface PowerpackPoint {
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "repowering",
    title: "Vehicle Repowering",
    description:
      "Repowering of vehicles to make them work for higher loading capacities, better comfort & gradient.",
    icon: "repower",
  },
  {
    id: "driveline",
    title: "Driveline Systems Design",
    description:
      "End-to-end design configurations of Differentials, Drive Front Axles, and Rear Axles engineered for both Light and Heavy-Duty vehicles.",
    icon: "driveline",
  },
  {
    id: "gearbox",
    title: "Gear Transmission Architecture",
    description:
      "Specialized gear mesh planning, transmission casing configurations, speed reducers, and total component optimization layout.",
    icon: "gearbox",
  },
];

export const CORE_VALUES: string[] = [
  "Customer is first priority",
  "Care of environment & society",
  "Transparency & Confidentiality",
  "Empowerment & Team Work",
  "Uncompromising Business Ethics",
];

export const FRAMEWORK_PILLARS: FrameworkPillar[] = [
  {
    title: "Leased Labor Blueprint",
    description:
      "Structural assembly lines, mechanical testing setups, and fabrication workspaces operate completely on project-specific leased staffing models.",
    image: "/images/assembly-line.jpg",
    caption: "Precision Assembly Line",
  },
  {
    title: "Minimal Fixed Overhead",
    description:
      'Specialized engineering team is maintained as a light, adaptive "thin fighting machine", driving down project development pricing significantly.',
    image: "/images/engineering-team.jpg",
    caption: "Lean Engineering Team",
  },
  {
    title: "Global Integration Hub",
    description:
      "Headquartered in Nagpur, India with strategic cross-border partnerships ensuring international quality alignment.",
    image: "/images/global-hub.jpg",
    caption: "Global Integration Hub",
  },
];

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    step: 1,
    title: "1. Concept CAD",
    shortTitle: "Concept CAD",
    description:
      "Benchmark competitor products and formulate complex 3D models and detailed 2D drawings.",
    primaryImage: "/images/concept-cad.jpg",
    secondaryImage: "/images/axle-cad-render.jpg",
    imageAlt: "Concept CAD 3D Mechanical Design and Front Axle Model",
    deliverables: [
      "Competitor benchmarking",
      "Parametric 3D assemblies",
      "GD&T 2D production drawings",
    ],
  },
  {
    step: 2,
    title: "2. FEA Mesh",
    shortTitle: "FEA Mesh",
    description: "Execute finite element stress checks on gear tooth contacts.",
    primaryImage: "/images/fea-mesh.jpg",
    imageAlt: "FEM FEA Mesh Stress Analysis",
    deliverables: [
      "Von Mises stress profiling",
      "Gear tooth contact fatigue checks",
      "Housing structural stiffness",
    ],
  },
  {
    step: 3,
    title: "3. Proto Sourcing",
    shortTitle: "Proto Sourcing",
    description: "Procure rapid low-volume cast housings & precision profiles.",
    primaryImage: "/images/proto-sourcing.jpg",
    imageAlt: "Prototype Sourcing and CNC Machined Cast Housings",
    deliverables: [
      "Low-volume sand & die castings",
      "Precision shaft & gear profiles",
      "CMM dimensional certification",
    ],
  },
  {
    step: 4,
    title: "4. Rig Validation",
    shortTitle: "Rig Validation",
    description: "Validate driveline on fatigue testing setups and load rigs.",
    primaryImage: "/images/rig-validation.jpg",
    secondaryImage: "/images/drivetrain-layouts.jpg",
    imageAlt: "Driveline Fatigue Test Rig and Architecture Validation",
    deliverables: [
      "Load & endurance rig testing",
      "EV & hybrid driveline layouts",
      "NVH & thermal characterization",
    ],
  },
  {
    step: 5,
    title: "5. Leased Supply",
    shortTitle: "Leased Supply",
    description:
      "Roll out production lines, SOPs & catalogs on a leased model.",
    primaryImage: "/images/leased-supply.svg",
    imageAlt: "Leased Low-Volume Axle Assembly Line",
    deliverables: [
      "Leased assembly line setup",
      "Granular operator SOPs",
      "eBOM to pBOM & service catalogs",
    ],
  },
];

export const AXLE_CATEGORIES: AxleCategory[] = [
  {
    title: "Agri Steered",
    accent: "red",
    bullets: [
      "Heavy front steering axle configurations",
      "High performance center-pivot oscillation structures",
      "Portal reductions built for tight cornering in agricultural fields",
    ],
  },
  {
    title: "Off-Highway",
    accent: "blue",
    bullets: [
      "Planetary hub reductions designed to handle muddy and steep construction environments",
      "Integrated wet disc multi-plate braking structures",
    ],
  },
  {
    title: "Smart Reducers",
    accent: "teal",
    tag: "for EVs",
    bullets: [
      "Compact gearbox reducers and optimized castings for EVs",
    ],
    image: "/images/smart-reducer-cad.jpg",
    imageCaption: "Exploded Gearbox Reducer CAD & Cross-Section",
  },
];

export const MINING_POINTS: PowerpackPoint[] = [
  {
    title: "Indian Field Alignment",
    description:
      "Specifically optimized for Indian road-going tipper layouts operating on tight dirt quarry roads.",
  },
  {
    title: "Extreme Gradeability",
    description:
      "Powertrain and differential sizing built to cope with steep quarry ramp cycles under full payload.",
  },
  {
    title: "Engine & Gearbox Retrofit",
    description:
      "Repowering with the latest no emission simple to operate engines integrated with durable gear box of manual or automatic engagement mode as per customer requirements. Optimized drive shafts and axles to suit the applications.",
  },
];

export const UTILITY_POINTS: PowerpackPoint[] = [
  {
    title: "Municipal Compactors",
    description:
      'Retrofitting legacy diesel compactor powerpacks/prime mover and hydraulics with pure electric pump loops for a complete "No Emission" operational profile.',
  },
  {
    title: "Zero-Noise Neighborhood Operations",
    description:
      "Allowing night-time waste collection in residential zones without noise by new powerpacks with the additional NVH Paddings.",
  },
  {
    title: "Dynamic Optimization",
    description: "Ensuring structurally strong and power efficient systems.",
  },
];

export const PROTO_SOLUTIONS: PowerpackPoint[] = [
  {
    title: "Rapid Prototype Sourcing",
    description:
      "Seamless localized sourcing of complex cast iron housings, high-durability shafts, and precision gears.",
  },
  {
    title: "High-Precision Machining",
    description:
      "Premium quality CNC milling, boring, and coordinate measuring machine (CMM) reports to certify dimensional exactness.",
  },
  {
    title: "Rig-Ready Pre-Assembly",
    description:
      "Complete pre-assembly validation of differentials, axles, transmissions (gear boxes) and complete drivetrain.",
  },
];

export const ASSEMBLY_STEPS = [
  {
    step: "1. Assembly SOPs",
    description:
      "Formulating highly granular standard operating procedures (SOPs) enabling flawless drivetrain assembly by project-specific leased labor.",
  },
  {
    step: "2. BOM Optimization",
    description:
      "Restructuring engineering bill of materials (eBOM) into assembly-ready physical components lists (pBOM) optimized for rapid batch production.",
  },
  {
    step: "3. Testing & Manuals",
    description:
      "Rigorous operational validation of assembled axles on mechanical fatigue testing rigs, backed by customized service catalogs.",
  },
];

export const CLIENT_CASE_POINTS: PowerpackPoint[] = [
  {
    title: "Front Axle & Gearbox Design",
    description:
      "Full CAD engineering of the Tractor drivetrain front axle, housing structures, and gearbox systems built for tough agricultural torque cycles.",
  },
  {
    title: "FEA & Proto Procurement",
    description:
      "Advanced casting stress simulation and coordination of fast physical prototype manufacturing in India.",
  },
  {
    title: "Rig Testing & Spares Supply",
    description:
      "Direct spare components supply to USA, alongside extensive drivetrain mechanical rig testing in India.",
  },
];
