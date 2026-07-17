/**
 * Virgin Energy - Premium Corporate Portal Main Controller
 * Fully responsive client-side architecture using HTML5, CSS3, Bootstrap 5, and Vanilla TypeScript.
 * Bypasses heavy frameworks (React/Tailwind) entirely to adhere strictly to the requested user constraints.
 */

// --- PRODUCT CATALOG DATABASE (15 Categories x 4 Representative Products = 60 Products) ---
interface Product {
  name: string;
  desc: string;
  tag: string;
  specs: Record<string, string>;
  iconClass: string;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  products: Product[];
}

const productDatabase: Category[] = [
  {
    id: "solar-modules",
    name: "Solar Modules",
    icon: "bi-border-all",
    products: [
      {
        name: "Mono PERC High Output Panel",
        
      },
      {
        name: "TOPCon Bifacial Panel",
        
      },
      {
        name: "Glass-Glass Bifacial Module",
       
      },
      {
        name: "Ultra-High Efficiency Residential Module",
       
      }
    ]
  },
  {
    id: "inverters",
    name: "Solar Inverters",
    icon: "bi-cpu",
    products: [
      {
        name: "Smart Multi-MPPT String Inverter",
        desc: "Commercial 100kW string inverter with 10 independent MPPT trackers, intelligent IV curve analysis, and IP66 housing.",
        tag: "Smart Core",
        specs: { "AC Power": "100 kW", "Efficiency": "98.8%", "MPPT Trackers": "10", "Cooling": "Smart Active Air" },
        iconClass: "bi-cpu-fill"
      },
      {
        name: "Hybrid Storage Inverter",
        desc: "Three-phase hybrid solar inverter allowing bidirectional grid control and active charging of industrial battery banks.",
        tag: "Battery Ready",
        specs: { "AC Power": "50 kW", "Battery Voltage": "200V - 800V", "Peak Efficiency": "98.2%", "Uptime": "99.9%" },
        iconClass: "bi-battery-charging"
      },
      {
        name: "Megawatt Central Substation",
        desc: "Containerized central inverter station designed for utility-scale solar parks, featuring medium voltage transformer coupling.",
        tag: "Utility Scale",
        specs: { "AC Power": "3.125 MW", "Output Voltage": "630 V", "Enclosure": "10ft Container", "Cooling": "Liquid Cool" },
        iconClass: "bi-boxes"
      },
      {
        name: "Industrial Smart Microinverter",
        desc: "High-power four-channel microinverter for commercial rooftops, optimizing output on a single-panel level.",
        tag: "Micro Tech",
        specs: { "Max Output": "2000 VA", "Peak Efficiency": "96.7%", "Channels": "4 Panels", "Communication": "Sub-1G Wireless" },
        iconClass: "bi-usb-mini"
      }
    ]
  },
  {
    id: "mounting-structures",
    name: "Mounting Structures",
    icon: "bi-building-fill-up",
    products: [
      {
        name: "Aluminum Module Rails",
        desc: "High-tensile extruded AL6005-T5 anodized rails for lightweight rooftop structural integrity.",
        tag: "Corrosion Proof",
        specs: { "Material": "Anodized Aluminum", "Grade": "AL6005-T5", "Span Limit": "Up to 3.2m", "Weight": "1.1 kg/m" },
        iconClass: "bi-distribute-vertical"
      },
      {
        name: "Galvanized Foundation Posts",
        desc: "Heavy-duty hot-dip galvanized steel ground screw posts for rapid ramming on utility-scale land layouts.",
        tag: "Heavy Duty",
        specs: { "Material": "Q235B / Q355B Steel", "Coating": "HDG > 80 Microns", "Length": "1.8m - 2.5m", "Uprooting Load": "45 kN" },
        iconClass: "bi-cone-striped"
      },
      {
        name: "Heavy Duty Base Plates",
        desc: "Pre-punched steel base plates designed to secure solar mounting structures safely to RCC floors and columns.",
        tag: "Structural Base",
        specs: { "Steel Grade": "Q235B", "Treatment": "Hot-Dip Galvanized", "Thickness": "8mm - 12mm", "Anchor Holes": "4 x M16" },
        iconClass: "bi-layers-half"
      },
      {
        name: "Sigma Profile Racking",
        desc: "Cold-formed Sigma layout beams providing superior bending moment capacity in high-wind velocity zones.",
        tag: "High Wind",
        specs: { "Shape": "Sigma Section", "Thickness": "2.0mm - 3.0mm", "Galvanization": "Z600 / HDG", "Wind Rating": "Up to 180 km/h" },
        iconClass: "bi-layout-sidebar-reverse"
      }
    ]
  },
  {
    id: "fasteners",
    name: "Fasteners",
    icon: "bi-nut",
    products: [
      {
        name: "Stainless Steel Hex Bolts",
        desc: "Grade A2-70 (SS304) and A4-80 (SS316) hex bolts designed for chemical and saline marine atmospheres.",
        tag: "Stainless 304/316",
        specs: { "Thread": "M8 / M10 / M12", "Standard": "DIN 933", "Material": "SS316 Marine Grade", "Tensile": "800 MPa" },
        iconClass: "bi-alt"
      },
      {
        name: "Chemical Anchor Foundation Bolts",
        desc: "High-strength expansion and chemical anchor bolts for secure mechanical fastening on concrete foundations.",
        tag: "Masonry Mount",
        specs: { "Bolt Type": "Chemical Anchor", "Size": "M16 x 150mm", "Embedment Depth": "125mm", "Pull-out Resistance": "62 kN" },
        iconClass: "bi-pin-angle"
      },
      {
        name: "Nylon Flanged Hex Nuts",
        desc: "Self-locking stainless steel flanged nuts with nylon collars to resist vibrations from heavy winds and tracking gears.",
        tag: "Anti-Loosening",
        specs: { "Material": "SS304", "Standard": "DIN 6926", "Locking Mech": "Nylon Ring Insert", "Hardness": "HV200" },
        iconClass: "bi-pci-card"
      },
      {
        name: "Spring Washers (SS316)",
        desc: "Dual-spring helical lock washers maintaining constant tension on structural module clamps.",
        tag: "Vibe Proof",
        specs: { "Type": "Helical Split Spring", "Standard": "DIN 127", "Inner Diameter": "8.1mm", "Hardness": "40-50 HRC" },
        iconClass: "bi-circle"
      }
    ]
  },
  {
    id: "earthing-materials",
    name: "Earthing Materials",
    icon: "bi-reception-1",
    products: [
      {
        name: "Galvanized GI Earthing Strip",
        desc: "Hot-dip galvanized flat iron grounding strip for general connection across module racks and inverter bays.",
        tag: "Grid Base",
        specs: { "Size": "25mm x 3mm", "Galvanization": "Z500 (>70µm)", "Conductivity": "15% IACS", "Roll Length": "50m" },
        iconClass: "bi-layout-text-window"
      },
      {
        name: "Solid Copper Grounding Strip",
        desc: "99.9% pure electrolytic copper flat strip designed for high-current discharge protection at HT substations.",
        tag: "Ultra Conductive",
        specs: { "Material": "Electrolytic Copper", "Purity": "99.9%", "Size": "25mm x 6mm", "Conductivity": "100% IACS" },
        iconClass: "bi-text-indent-left"
      },
      {
        name: "Chemical Earth Electrode",
        desc: "Heavy copper bonded steel electrode filled with advanced moisture-retaining conductive grounding compounds.",
        tag: "Low Resistance",
        specs: { "Rod Diameter": "17.2mm", "Length": "3.0m", "Copper Coat": "250 Microns", "Earth Resistance": "< 1 Ohm" },
        iconClass: "bi-magnet"
      },
      {
        name: "Heavy Duty Earth Pit Cover",
        desc: "High-grade fiberglass composite earth inspection pit cover designed for easy soil moisture checks.",
        tag: "Inspection",
        specs: { "Material": "Polypropylene / FRP", "Load Capacity": "5 Tons", "Diameter": "250mm", "Locking": "Dual Screwed" },
        iconClass: "bi-archive"
      }
    ]
  },
  {
    id: "lightning-protection",
    name: "Lightning Protection",
    icon: "bi-lightning-charge",
    products: [
      {
        name: "Early Streamer Emission (ESE) Arrestor",
        desc: "Advanced early streamer emission terminal providing up to 120m radius active shielding circle.",
        tag: "Active Protection",
        specs: { "Type": "ESE Terminal", "Protection Radius": "107m (Level IV)", "Material": "SS316", "Triggering Time": "60 µs" },
        iconClass: "bi-lightning-charge-fill"
      },
      {
        name: "Copper Air Terminal",
        desc: "Solid copper Franklin spike multi-point air terminal for structural mounting on substation structures.",
        tag: "Passive Spike",
        specs: { "Material": "99.9% Solid Copper", "Height": "1.0m", "Spikes": "4 Points", "Thread Connection": "M16" },
        iconClass: "bi-caret-up-fill"
      },
      {
        name: "Insulated Down Conductor",
        desc: "Triple-shielded lightning down-lead cable preventing high-voltage flashovers inside structural metal rails.",
        tag: "Safe Routing",
        specs: { "Core Size": "50 sq mm", "Insulation": "Cross-linked PE", "Impulse Rating": "100 kA", "Color": "Black" },
        iconClass: "bi-arrow-down-square"
      },
      {
        name: "Lightning Discharge Test Link",
        desc: "Disconnecting link box designed for regular electrical resistance testing of grounding loops.",
        tag: "Testing Port",
        specs: { "Enclosure": "IP65 Polycarbonate", "Terminal Block": "Heavy Brass", "Size": "120x80x50mm", "Mount": "Wall/Structure" },
        iconClass: "bi-toggle2-off"
      }
    ]
  },
  {
    id: "dc-components",
    name: "DC Side Components",
    icon: "bi-plug",
    products: [
      {
        name: "XLPO Solar DC Cable",
        desc: "Cross-linked polyolefin insulated copper DC wiring, halogen-free, UV-resistant, rated for 1500V DC.",
        tag: "1500V DC Rated",
        specs: { "Conductor Size": "4 / 6 sq mm", "Insulation": "Dual Layer XLPO", "Max Temp": "120°C", "Lifetime": "25 Years" },
        iconClass: "bi-distribute-horizontal"
      },
      {
        name: "Original MC4 Connector",
        desc: "Original solar connectors with premium copper snap lock contacts and IP68 waterproof ratings.",
        tag: "IP68 Contacts",
        specs: { "Current Rating": "30A", "Voltage": "1500V DC", "Contact Resistance": "<0.35 mOhm", "Protection": "IP68" },
        iconClass: "bi-link-45deg"
      },
      {
        name: "Smart DC Distribution Box (DCDB)",
        desc: "1500V DC string junction box with integrated fuses, surge protection devices (Type II), and DC breakers.",
        tag: "String Control",
        specs: { "Inputs": "16 Strings", "Outputs": "2 Outputs", "Enclosure": "IP66 Polyester", "Surge Protection": "Type II DC SPD" },
        iconClass: "bi-terminal-split"
      },
      {
        name: "High Voltage DC Fuses",
        desc: "Gg-class cylindrical 10x38mm DC fuses designed to isolate faulty strings up to 1500V.",
        tag: "Fuse Link",
        specs: { "Rating": "15A - 30A", "Interrupt Capacity": "50 kA", "Standard": "IEC 60269-6", "Size": "10x38 mm" },
        iconClass: "bi-dash-lg"
      }
    ]
  },
  {
    id: "ac-components",
    name: "AC Side Components",
    icon: "bi-outlet",
    products: [
      {
        name: "Industrial AC Distribution Box",
        desc: "AC junction panel fitted with MCCBs, digital energy meters, and AC SPD protection.",
        tag: "AC Output Control",
        specs: { "Current Rating": "250A", "Voltage": "415V AC", "Protection": "Type II AC SPD", "Enclosure": "IP65 CRCA Steel" },
        iconClass: "bi-terminal"
      },
      {
        name: "Power Control Center (PCC)",
        desc: "Fully modular low-voltage main switchboard with automatic air circuit breakers (ACB).",
        tag: "Main Switchboard",
        specs: { "Current Rating": "Up to 4000A", "Voltage": "690V", "Short Circuit": "65 kA / 1s", "Form Factor": "Form 4b" },
        iconClass: "bi-hdd-network"
      },
      {
        name: "LT Distribution Panel",
        desc: "Low tension distribution board designed to route clean commercial power into building utility grids.",
        tag: "Distribution",
        specs: { "Incomer": "800A MCCB", "Outgoings": "4 x 250A MCCB", "Metering": "Class 0.5S Multi", "Enclosure": "IP54 CRCA" },
        iconClass: "bi-server"
      },
      {
        name: "Oil-Immersed Step-Up Transformer",
        desc: "High-efficiency oil-immersed medium voltage step-up transformer designed to couple solar grids directly to regional utilities.",
        tag: "Grid Coupling",
        specs: { "Capacity": "3150 kVA", "Voltage Ratio": "0.63 kV / 33 kV", "Cooling": "ONAN", "Vector Group": "Dyn11" },
        iconClass: "bi-building-fill-gear"
      }
    ]
  },
  {
    id: "cable-management",
    name: "Cable Management",
    icon: "bi-hdd-stack",
    products: [
      {
        name: "Hot-Dip Galvanized Cable Tray",
        desc: "Perforated hot-dip galvanized cable trays designed to lay heavy power lines across roofing profiles safely.",
        tag: "HDG Tray",
        specs: { "Width": "100mm - 600mm", "Thickness": "2.0mm", "Galvanization": "HDG DIN 50976", "Length": "2.5m" },
        iconClass: "bi-menu-button-wide"
      },
      {
        name: "Industrial Heavy Duty Ladder",
        desc: "Welded steel ladder-type cable tray designed to support thick multi-core AC copper lines vertically.",
        tag: "Vertical Rigs",
        specs: { "Material": "Steel CRCA", "Rung Spacing": "250mm", "Side Height": "100mm", "Load Capacity": "120 kg/m" },
        iconClass: "bi-list-ol"
      },
      {
        name: "GI Steel Conduits",
        desc: "Threaded Class 4 hot-dip galvanized protective conduits preventing mechanical damage to string connections.",
        tag: "Conduit Guard",
        specs: { "Diameter": "25mm / 32mm", "Material": "Steel", "Wall Thickness": "1.8mm", "Standard": "BS 4568" },
        iconClass: "bi-record-circle"
      },
      {
        name: "Heavy Duty PVC Conduits",
        desc: "UV-stabilized, flame-retardant heavy-duty PVC flexible and rigid conduits for trench works.",
        tag: "FRLS PVC",
        specs: { "Diameter": "20mm - 50mm", "Type": "High Impact Rigid", "Flame Rating": "UL94 V-0", "UV Test": "1000 Hours" },
        iconClass: "bi-regex"
      }
    ]
  },
  {
    id: "civil-materials",
    name: "Civil Materials",
    icon: "bi-bricks",
    products: [
      {
        name: "Pre-Cast Concrete Foundation",
        desc: "C30/C37 concrete pre-cast ballast footings designed for quick ground racking installation with zero on-site curing times.",
        tag: "Pre-Cast Foundations",
        specs: { "Concrete Grade": "M30/M35", "Weight": "250 kg - 600 kg", "Anchors": "Pre-embedded M16", "Design": "Aerodynamic Ballast" },
        iconClass: "bi-square-fill"
      },
      {
        name: "Portland Cement (Grade 53)",
        desc: "High-grade Ordinary Portland Cement (OPC) formulated for extreme compression structural footings.",
        tag: "OPC 53 Grade",
        specs: { "Standard": "ASTM C150", "Setting Time": "30m initial", "Strength 28D": "53 MPa minimum", "Sulfate Res": "Moderate" },
        iconClass: "bi-box-seam"
      },
      {
        name: "Washed Quartz Sand",
        desc: "Sieved and washed quartz sand with low clay content, selected for structural civil mortar mixes.",
        tag: "Mortar Sand",
        specs: { "Grain Size": "0.5mm - 2.0mm", "Clay Content": "< 1%", "Purity": "98% SiO2", "Moisture": "< 0.5%" },
        iconClass: "bi-water"
      },
      {
        name: "High-Yield Reinforcement Steel",
        desc: "TMT Fe550 rebar rods providing superior elasticity and structural resistance inside wind-resisting concrete pads.",
        tag: "TMT Fe550 Rebars",
        specs: { "Grade": "Fe 550D TMT", "Standard": "IS 1786", "Diameter": "10mm - 20mm", "Elongation": "14.5% minimum" },
        iconClass: "bi-justify"
      }
    ]
  },
  {
    id: "electrical-accessories",
    name: "Electrical Accessories",
    icon: "bi-plug-fill",
    products: [
      {
        name: "Thermal Magnetic MCCB",
        desc: "Molded Case Circuit Breaker with adjustable magnetic trip and high short-circuit interrupt capacity.",
        tag: "MCCB Protection",
        specs: { "Rating": "100A - 630A", "Poles": "3P / 4P", "Interrupt Capacity": "50 kA at 415V", "Standard": "IEC 60947-2" },
        iconClass: "bi-toggle-on"
      },
      {
        name: "Miniature Circuit Breaker (MCB)",
        desc: "High-speed miniature circuit breakers designed to shield monitoring units from AC over-currents.",
        tag: "MCB Guard",
        specs: { "Rating": "6A - 63A", "Tripping Curve": "C / D Curves", "Poles": "1P - 4P", "Short Circuit": "10 kA" },
        iconClass: "bi-toggle-off"
      },
      {
        name: "Waterproof Junction Box",
        desc: "IP67 rated polycarbonate enclosure fitted with DIN rails and cable glands for clean signal routing.",
        tag: "IP67 Enclosure",
        specs: { "Material": "Polycarbonate", "Inlet Glands": "12 x PG11", "Seal Material": "Neoprene", "Impact Rating": "IK08" },
        iconClass: "bi-window"
      },
      {
        name: "Residual Current Breaker (RCCB)",
        desc: "Residual Current Circuit Breakers designed to instantly isolate circuits upon sensing micro-leakage currents.",
        tag: "Leakage Guard",
        specs: { "Sens Sensitivity": "30mA / 300mA", "Rating": "40A - 63A", "Trip Time": "< 40ms", "Type": "Type A / AC" },
        iconClass: "bi-shield-exclamation"
      }
    ]
  },
  {
    id: "monitoring-systems",
    name: "Monitoring Systems",
    icon: "bi-activity",
    products: [
      {
        name: "SCADA Core Data Server",
        desc: "Industrial central SCADA server platform with remote string-level diagnostics and predictive yield analysis.",
        tag: "Industrial SCADA",
        specs: { "Protocols": "Modbus RTU/TCP", "Diagnostics": "AI IV Curve Run", "Database": "Time-Series SQL", "Access": "Cloud API" },
        iconClass: "bi-graph-up"
      },
      {
        name: "Industrial Modbus Data Logger",
        desc: "Multi-channel hardware data logger, logging string currents, temperatures, and battery levels.",
        tag: "Modbus Logger",
        specs: { "RS485 Ports": "4 Ports", "LAN Port": "10/100 RJ45", "Internal Storage": "32GB EMMC", "Voltage Input": "9V - 36V DC" },
        iconClass: "bi-input-cursor"
      },
      {
        name: "Premium Solar Weather Station",
        desc: "All-in-one sensor array measuring global tilted irradiance (GTI), panel temperature, wind speed, and humidity.",
        tag: "Met Station",
        specs: { "Pyranometer": "Class A Thermopile", "Anemometer": "Ultrasonic 0-60m/s", "Output": "Modbus RS485", "Uptime": "99.9%" },
        iconClass: "bi-cloud-sun"
      },
      {
        name: "Class 0.5S Smart Energy Meter",
        desc: "Bi-directional net billing power meter with high precision current transformers for industrial coupling monitoring.",
        tag: "Net Meter",
        specs: { "Accuracy": "Class 0.5S", "Current Inputs": "External CT 5A", "Voltage Range": "100V - 480V", "Mount": "DIN Rail" },
        iconClass: "bi-speedometer"
      }
    ]
  },
  {
    id: "safety-equipment",
    name: "Safety Equipment",
    icon: "bi-shield-shaded",
    products: [
      {
        name: "CO2 Industrial Fire Extinguisher",
        desc: "Electrically non-conductive carbon dioxide fire suppression cylinder designed for high-voltage server rooms.",
        tag: "Fire Suppress",
        specs: { "Capacity": "4.5 kg / 6.8 kg", "Agent": "Liquid CO2", "Rating": "34B / C", "Hose Length": "1.2m" },
        iconClass: "bi-fire"
      },
      {
        name: "High Voltage Electrical Rubber Mat",
        desc: "ASTM D178 Class 2 dielectric insulation rubber matting placed in front of HT transformer switchgear panels.",
        tag: "Insulating Mat",
        specs: { "Thickness": "9.5mm", "Dielectric Proof": "20 kV AC", "Width": "1.0m", "Material": "Natural Rubber" },
        iconClass: "bi-layers"
      },
      {
        name: "Complete Technical PPE Kit",
        desc: "Certified on-site construction safety gear containing fall protection harnesses, insulated gloves, and glasses.",
        tag: "On-site PPE",
        specs: { "Harness Standard": "ANSI Z359.11", "Gloves Class": "Class 0 (1000V)", "Hard Hat": "Class E Dielectric", "Vest": "ANSI Class 2" },
        iconClass: "bi-person-badge"
      },
      {
        name: "Reflective Danger Safety Signage",
        desc: "Weatherproof high-visibility aluminum danger signs warnings of active high-voltage systems.",
        tag: "Warning Board",
        specs: { "Material": "0.8mm Aluminum", "Finish": "Prismatic Reflective", "UV Stability": "10 Years", "Text": "Danger High Voltage" },
        iconClass: "bi-exclamation-triangle"
      }
    ]
  },
  {
    id: "fencing",
    name: "Fencing Panels",
    icon: "bi-border-style",
    products: [
      {
        name: "Hot-Dip Galvanized Chain Link Fence",
        desc: "Heavy-duty chain link wire weave fencing mesh protecting land grids from wildlife and intruders.",
        tag: "HDG Chainlink",
        specs: { "Wire Diameter": "3.1mm", "Mesh Opening": "50x50 mm", "Height": "2.4m", "Galvanization": "Z275 (>38µm)" },
        iconClass: "bi-border"
      },
      {
        name: "Y-Post Tension Fence Posts",
        desc: "Structural hot-dip galvanized Y-profile posts fitted with razor wire mounting arms.",
        tag: "Y-Profile",
        specs: { "Material": "Steel Q235", "Length": "3.0m", "Thickness": "4mm", "Coating": "HDG DIN EN ISO 1461" },
        iconClass: "bi-bar-chart"
      },
      {
        name: "Secure Sliding Entry Gate",
        desc: "High-security industrial sliding steel access gate fitted with automated remote open gear wheels.",
        tag: "Automated Access",
        specs: { "Length": "6.0m", "Height": "2.4m", "Steel Profile": "50x50x2mm", "Actuator": "Heavy Duty Sliding" },
        iconClass: "bi-door-open"
      },
      {
        name: "Helical Razor Concertina Wire",
        desc: "High-tensile concertina razor wire coil, core galvanized, installed along post toppings.",
        tag: "Anti-Climb",
        specs: { "Coil Diameter": "450mm", "Blade Type": "CBT-65 Heavy Blade", "Core Tensile": "1450 MPa", "Length/Coil": "8m - 10m" },
        iconClass: "bi-bezier2"
      }
    ]
  },
  {
    id: "miscellaneous",
    name: "Miscellaneous Accessories",
    icon: "bi-collection",
    products: [
      {
        name: "Stainless Steel Cable Ties",
        desc: "UV-proof stainless steel lock ties, operating down to -80°C, holding high-tension string cable loops.",
        tag: "SS316 Ties",
        specs: { "Material": "Stainless Steel 316", "Length": "200mm / 300mm", "Width": "4.6mm", "Loop Tensile": "900N" },
        iconClass: "bi-tags"
      },
      {
        name: "Printable Wire Markers",
        desc: "Heat-shrinkable polyolefin identifier sleeves for easy troubleshooting of positive and negative terminal leads.",
        tag: "Wire Tagging",
        specs: { "Shrink Ratio": "3:1", "Material": "Polyolefin", "Print Standard": "UL224 / CSA", "Diameter": "4.8mm" },
        iconClass: "bi-bookmark"
      },
      {
        name: "Industrial Copper Wiring Ferrules",
        desc: "Anodized seamless copper cable ferrules designed to ensure perfect crimp connection on multi-strand copper cores.",
        tag: "Crimp Ferrules",
        specs: { "Material": "Electrolytic Copper", "Plating": "Electro-Tin Plated", "Size Range": "1.5 - 16 sq mm", "Standard": "DIN 46228" },
        iconClass: "bi-sticky"
      },
      {
        name: "Heavy Duty Cable Compression Lugs",
        desc: "Premium double-hole long-barrel electro-tin copper lugs for terminating grid-tied AC power lines.",
        tag: "Main Termination",
        specs: { "Material": "99.9% Electrolytic Copper", "Barrel Type": "Long Chamfered", "Bolt Hole": "2 x M12", "Current": "Up to 800A" },
        iconClass: "bi-magnet-fill"
      }
    ]
  }
];


// --- CASE STUDIES PORTFOLIO DATABASE ---
interface Project {
  name: string;
  capacity: string;
  location: string;
  client: string;
  type: string; // "utility" | "industrial" | "commercial" | "residential"
  year: number;
  imageUrl: string;
}

const portfolioDatabase: Project[] = [
  {
    name: "Adani Megawatt Solar Park",
    capacity: "150 MW",
    location: "Rajasthan, India",
    client: "Adani Power & Grid Group",
    type: "utility",
    year: 2024,
    imageUrl: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Mercedes Benz Giga-Assembly Roof",
    capacity: "12.5 MW",
    location: "Stuttgart, Germany",
    client: "Mercedes Benz AG",
    type: "industrial",
    year: 2025,
    imageUrl: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Vertex Smart Corporate Plaza Carport",
    capacity: "2.8 MW",
    location: "Sunnyvale, CA, USA",
    client: "Vertex Tech Real Estate",
    type: "commercial",
    year: 2024,
    imageUrl: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Greenfield Eco-Villas Estate grid",
    capacity: "850 kW",
    location: "Gold Coast, Australia",
    client: "EcoDev Property Group",
    type: "residential",
    year: 2025,
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Aditya Birla Chemical Plant Array",
    capacity: "8.5 MW",
    location: "Gujarat, India",
    client: "Birla Chemicals Ltd",
    type: "industrial",
    year: 2024,
    imageUrl: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Enel Green Greenfield Solar Farm",
    capacity: "220 MW",
    location: "Atacama Desert, Chile",
    client: "Enel Green Power S.A.",
    type: "utility",
    year: 2026,
    imageUrl: "https://images.unsplash.com/photo-1548613053-220e2a859d99?auto=format&fit=crop&w=800&q=80"
  }
];


// --- ROUTING SYSTEM ---
function handleHashRouting() {
  const fullHash = window.location.hash || "#home";
  const [routeHash, queryStr] = fullHash.split("?");
  const route = routeHash.replace("#", "");
  
  // Set default view ID
  let targetViewId = "view-" + route;
  
  // Validate if view section element actually exists, otherwise fallback to home
  let targetSection = document.getElementById(targetViewId);
  if (!targetSection) {
    targetViewId = "view-home";
    targetSection = document.getElementById(targetViewId)!;
  }
  
  // Update header and navigation items visibility
  const appHeader = document.getElementById("app-header");
  if (route === "compliance") {
    if (appHeader) {
      appHeader.style.setProperty("display", "none", "important");
    }
  } else {
    if (appHeader) {
      appHeader.style.setProperty("display", "block", "important");
    }
  }

  // Update active view classes
  const views = document.querySelectorAll(".app-view");
  views.forEach((view) => {
    if (view.id === targetViewId) {
      view.classList.remove("d-none");
      // Trigger a small reflow before fading in
      void view.getBoundingClientRect();
      view.classList.add("active");
    } else {
      view.classList.add("d-none");
      view.classList.remove("active");
    }
  });

  // Highlight active link in header navbar (and drop-downs)
  const navLinks = document.querySelectorAll(".custom-navbar .nav-link, .custom-navbar .dropdown-item");
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href) {
      const [linkHash] = href.split("?");
      if (linkHash === routeHash) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    }
  });

  // Scroll back to top
  window.scrollTo({ top: 0, behavior: "instant" });

  // Handle inner services scroll anchor matching
  if (route === "services" && queryStr) {
    const params = new URLSearchParams(queryStr);
    const sectionParam = params.get("section");
    if (sectionParam) {
      const targetSubAnchor = document.getElementById("service-section-" + sectionParam);
      if (targetSubAnchor) {
        setTimeout(() => {
          targetSubAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 150);
      }
    }
  }

  // Handle dynamic products catalog category tab redirection
  if (route === "products") {
    let targetCatId = "solar-modules";
    if (queryStr) {
      const params = new URLSearchParams(queryStr);
      const catParam = params.get("category");
      if (catParam) targetCatId = catParam;
    }
    renderActiveProductCategory(targetCatId);
  }
}


// --- PRODUCT COMPONENT IMAGE MAPPING ---
const productImageDatabase: Record<string, string[]> = {
  "solar-modules": [
    "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80"
  ],
  "inverters": [
    "https://images.unsplash.com/photo-1558441719-ff34b0524a24?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=600&q=80"
  ],
  "mounting-structures": [
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1534224039826-c7a0dea0e66a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80"
  ],
  "fasteners": [
    "https://images.unsplash.com/photo-1530124566582-ab0483c33440?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1610992015732-2449b76344cc?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1597423498214-000155562c58?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80"
  ],
  "earthing-materials": [
    "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1618944913480-b67ee16d7b77?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=600&q=80"
  ],
  "lightning-protection": [
    "https://images.unsplash.com/photo-1511268594014-0e9d3ea5c33e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1492011221367-f47e3ccd77a0?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=600&q=80"
  ],
  "dc-components": [
    "https://images.unsplash.com/photo-1558441719-ff34b0524a24?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1603969409447-ba8614ad10fa?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1498084393753-b411b2d26b34?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1506241537540-f94972410a90?auto=format&fit=crop&w=600&q=80"
  ],
  "ac-components": [
    "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80"
  ],
  "cable-management": [
    "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
  ],
  "civil-materials": [
    "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1604147706283-d7119b5b822c?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80"
  ],
  "electrical-accessories": [
    "https://images.unsplash.com/photo-1558441719-ff34b0524a24?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1498084393753-b411b2d26b34?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=600&q=80"
  ],
  "monitoring-systems": [
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&q=80"
  ],
  "safety-equipment": [
    "https://images.unsplash.com/photo-1606206591513-0c534471e42a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1597423498214-000155562c58?auto=format&fit=crop&w=600&q=80"
  ],
  "fencing": [
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1534224039826-c7a0dea0e66a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=80"
  ],
  "miscellaneous": [
    "https://images.unsplash.com/photo-1530124566582-ab0483c33440?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1610992015732-2449b76344cc?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1597423498214-000155562c58?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80"
  ]
};

// --- MEGA MENU COMPILER ---
function compileHeaderMegaMenu() {
  const megaGrid = document.getElementById("mega-menu-grid");
  if (!megaGrid) return;
  
  // Clear any existing content
  megaGrid.innerHTML = "";
  
  // Arrange categories into 5 columns containing 3 categories each to satisfy 15 categories
  const columnsCount = 5;
  const categoriesPerCol = 3;
  
  for (let c = 0; c < columnsCount; c++) {
    const colDiv = document.createElement("div");
    colDiv.className = "col-lg-2 col-md-4 col-sm-6 mb-3 d-flex flex-column gap-3";
    colDiv.id = `mega-col-${c}`;
    
    const startIndex = c * categoriesPerCol;
    const items = productDatabase.slice(startIndex, startIndex + categoriesPerCol);
    
    items.forEach((cat) => {
      const catLink = document.createElement("a");
      catLink.href = `#products?category=${cat.id}`;
      catLink.className = "category-menu-link d-flex align-items-center gap-2 p-2 rounded text-decoration-none";
      catLink.style.transition = "var(--transition-smooth)";
      
      catLink.innerHTML = `
        <span class="category-menu-icon-box d-flex align-items-center justify-content-center rounded" style="width: 32px; height: 32px; background-color: var(--accent-glow); color: var(--accent-color); transition: var(--transition-smooth);">
          <i class="bi ${cat.icon} fs-6"></i>
        </span>
        <span class="category-menu-text fw-semibold text-uppercase tracking-wider" style="font-size: 0.72rem; color: var(--text-primary); font-family: var(--font-sans); transition: var(--transition-smooth);">${cat.name}</span>
      `;
      
      // When clicking, collapse the Bootstrap mega menu dropdown manually
      catLink.addEventListener("click", () => {
        const productsDropdownEl = document.getElementById("productsDropdown");
        if (productsDropdownEl) {
          const bsDropdown = (window as any).bootstrap?.Dropdown?.getInstance(productsDropdownEl);
          bsDropdown?.hide();
        }
      });
      
      colDiv.appendChild(catLink);
    });
    
    megaGrid.appendChild(colDiv);
  }
}


// --- PRODUCTS CATALOG RENDERER (Sticky vertical tabs controller) ---
let currentCategoryActive = "solar-modules";

function compileProductsCatalogTabs() {
  const tabsList = document.getElementById("products-tabs-list");
  if (!tabsList) return;
  
  tabsList.innerHTML = "";
  
  productDatabase.forEach((cat) => {
    const tabBtn = document.createElement("button");
    tabBtn.className = "product-tab-btn";
    tabBtn.id = `tab-btn-${cat.id}`;
    tabBtn.type = "button";
    tabBtn.innerHTML = `<i class="bi ${cat.icon} me-2"></i> ${cat.name}`;
    
    tabBtn.addEventListener("click", () => {
      // Set hash quietly or redirect
      window.location.hash = `#products?category=${cat.id}`;
    });
    
    tabsList.appendChild(tabBtn);
  });
}

function renderActiveProductCategory(catId: string) {
  currentCategoryActive = catId;
  const activeCategory = productDatabase.find((cat) => cat.id === catId) || productDatabase[0];
  
  // Highlight tab button
  const tabBtns = document.querySelectorAll(".product-tab-btn");
  tabBtns.forEach((btn) => {
    if (btn.id === `tab-btn-${activeCategory.id}`) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  
  // Update Header Row Text
  const titleEl = document.getElementById("current-category-title");
  const countEl = document.getElementById("current-category-count");
  if (titleEl) titleEl.textContent = activeCategory.name;
  if (countEl) countEl.textContent = `${activeCategory.products.length} Products Displayed`;
  
  // Render Product Cards
  const productsGrid = document.getElementById("products-grid");
  if (!productsGrid) return;
  
  productsGrid.innerHTML = "";
  
  activeCategory.products.forEach((prod, idx) => {
    const colCard = document.createElement("div");
    colCard.className = "col-md-6 col-xl-4";
    
    // Build specs table lines
    let specTableHtml = "";
    Object.entries(prod.specs).forEach(([key, val]) => {
      specTableHtml += `
        <div class="d-flex justify-content-between py-1 font-mono text-xs" style="border-bottom: 1px solid var(--border-color); color: var(--text-secondary);">
          <span class="fw-semibold">${key}:</span>
          <span>${val}</span>
        </div>`;
    });
    
    // Get high quality real image for the product index in the active category
    const catImages = productImageDatabase[activeCategory.id] || productImageDatabase["solar-modules"];
    const imageUrl = catImages[idx % 4];
    
    colCard.innerHTML = `
      <div class="product-card h-100" id="prod-card-${prod.name.toLowerCase().replace(/\s+/g, "-")}">
        <div class="product-image-container">
          <span class="product-tag">${prod.tag}</span>
          <img src="${imageUrl}" alt="${prod.name}" loading="lazy" referrerPolicy="no-referrer">
        </div>
        <div class="p-4 d-flex flex-column flex-grow-1">
          <h4 class="h5 mb-2 font-display fw-bold" style="font-size: 1rem; color: var(--text-primary);">${prod.name}</h4>
          <p class="text-muted small flex-grow-1 mb-3" style="font-size: 0.8rem; line-height: 1.5;">${prod.desc}</p>
          <div class="mb-4 p-2 rounded" style="background-color: var(--bg-app); border: 1px solid var(--border-color);">
            ${specTableHtml}
          </div>
          <button class="btn btn-primary-custom w-100 mt-auto enquire-btn" data-product="${prod.name}">Enquire Commercial Specs</button>
        </div>
      </div>
    `;
    
    // Wire up dynamic Quote triggering from product cards
    const btn = colCard.querySelector(".enquire-btn");
    btn?.addEventListener("click", () => {
      const subjectSelect = document.getElementById("contact-subject") as HTMLSelectElement | null;
      const messageArea = document.getElementById("contact-message") as HTMLTextAreaElement | null;
      
      if (subjectSelect) {
        subjectSelect.value = "products";
      }
      if (messageArea) {
        messageArea.value = `Hello Virgin Energy. I am writing to request a full technical datasheet and pricing for: ${prod.name}.\nOur commercial installation targets: `;
      }
      window.location.hash = "#contact";
    });
    
    productsGrid.appendChild(colCard);
  });
}


// --- PORTFOLIO SYSTEM (Masonry Grid with dynamic Sector filters) ---
function compilePortfolioGrid(filterSector: string = "all") {
  const portfolioGrid = document.getElementById("portfolio-grid");
  if (!portfolioGrid) return;
  
  portfolioGrid.innerHTML = "";
  
  const filteredProjects = filterSector === "all" 
    ? portfolioDatabase 
    : portfolioDatabase.filter((p) => p.type === filterSector);
    
  filteredProjects.forEach((proj, idx) => {
    const colDiv = document.createElement("div");
    colDiv.className = "col-md-6 col-lg-4";
    colDiv.id = `portfolio-col-${idx}`;
    
    colDiv.innerHTML = `
      <div class="portfolio-card" style="background-image: url('${proj.imageUrl}'); background-size: cover; background-position: center;">
        <div class="portfolio-img-overlay"></div>
        <div class="portfolio-card-content">
          <span class="badge bg-warning text-dark mb-2 text-capitalize">${proj.type}</span>
          <h4 class="h4 mb-1">${proj.name}</h4>
          <p class="text-light-50 small mb-0"><i class="bi bi-geo-alt-fill text-warning me-1"></i> ${proj.location}</p>
          <div class="portfolio-specs">
            <hr class="border-secondary my-2">
            <div class="row text-white-50 small">
              <div class="col-6 mb-1">Capacity: <strong>${proj.capacity}</strong></div>
              <div class="col-6 mb-1">Year: <strong>${proj.year}</strong></div>
              <div class="col-12">Client: <strong>${proj.client}</strong></div>
            </div>
            <button class="btn btn-sm btn-outline-warning w-100 mt-3 consult-proj-btn" data-proj="${proj.name}">View Case Study Files</button>
          </div>
        </div>
      </div>
    `;
    
    // Wire up project consultation quick button
    const btn = colDiv.querySelector(".consult-proj-btn");
    btn?.addEventListener("click", () => {
      const subjectSelect = document.getElementById("contact-subject") as HTMLSelectElement | null;
      const messageArea = document.getElementById("contact-message") as HTMLTextAreaElement | null;
      if (subjectSelect) {
        subjectSelect.value = "epc";
      }
      if (messageArea) {
        messageArea.value = `Hello Virgin Energy. I am highly interested in reviewing the engineering files, performance yield details, and structural plans for the: ${proj.name}.\nOur team is drafting a similar project in: `;
      }
      window.location.hash = "#contact";
    });
    
    portfolioGrid.appendChild(colDiv);
  });
}

function initPortfolioFilters() {
  const filterBtns = document.querySelectorAll("#portfolio-filters-container .filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      
      const filterValue = btn.getAttribute("data-filter") || "all";
      compilePortfolioGrid(filterValue);
    });
  });
}


// --- CLIENT CONTACT FORM INTEGRATION ---
function initContactForm() {
  const form = document.getElementById("contact-form") as HTMLFormElement | null;
  const successBanner = document.getElementById("contact-success-banner");
  const ticketNoSpan = document.getElementById("contact-ticket-no");
  
  if (!form) return;
  
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add("was-validated");
      return;
    }
    
    // Process form
    form.classList.remove("was-validated");
    
    // Generate secure tracking code
    const ticketNo = "VE-" + Math.floor(1000 + Math.random() * 9000);
    if (ticketNoSpan) ticketNoSpan.textContent = ticketNo;
    
    // Show success banner
    if (successBanner) {
      successBanner.classList.remove("d-none");
    }
    
    // Disable submit button and inputs temporarily to prevent duplicates
    const submitBtn = document.getElementById("contact-submit-btn") as HTMLButtonElement | null;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Request Forwarded Successfully";
    }
    
    // Reset form after a small delay
    setTimeout(() => {
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Request";
      }
      setTimeout(() => {
        if (successBanner) successBanner.classList.add("d-none");
      }, 5000);
    }, 1500);
  });
}


// --- CAREER RECRUITMENT SYSTEM (Apply Modal controller) ---
function initCareersApplyActions() {
  const applyTriggers = document.querySelectorAll(".apply-btn-trigger");
  const appliedJobNameInput = document.getElementById("applied-job-name") as HTMLInputElement | null;
  const applyForm = document.getElementById("apply-job-form") as HTMLFormElement | null;
  const applySuccessBox = document.getElementById("apply-success-box");
  const applyCodeSpan = document.getElementById("apply-code");
  const applyModalEl = document.getElementById("applyModal");
  
  applyTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const jobName = btn.getAttribute("data-job") || "Solar Engineer";
      if (appliedJobNameInput) {
        appliedJobNameInput.value = jobName;
      }
      
      // Open Bootstrap modal safely
      if (applyModalEl && (window as any).bootstrap?.Modal) {
        const bsModal = new (window as any).bootstrap.Modal(applyModalEl);
        bsModal.show();
      }
    });
  });
  
  if (applyForm) {
    applyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      if (!applyForm.checkValidity()) {
        e.stopPropagation();
        applyForm.classList.add("was-validated");
        return;
      }
      
      applyForm.classList.remove("was-validated");
      
      // Generate applicant tracking ticket
      const appCode = "HR-" + Math.floor(100 + Math.random() * 900);
      if (applyCodeSpan) applyCodeSpan.textContent = appCode;
      
      // Show success
      if (applySuccessBox) applySuccessBox.classList.remove("d-none");
      
      const submitBtn = document.getElementById("apply-form-submit-btn") as HTMLButtonElement | null;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Application Sent";
      }
      
      setTimeout(() => {
        applyForm.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Submit Application";
        }
        
        // Hide modal and success after a delay
        setTimeout(() => {
          if (applySuccessBox) applySuccessBox.classList.add("d-none");
          if (applyModalEl && (window as any).bootstrap?.Modal) {
            const bsModal = (window as any).bootstrap.Modal.getInstance(applyModalEl);
            bsModal?.hide();
          }
        }, 1500);
      }, 1500);
    });
  }
}


// --- COMPREHENSIVE SITE SEARCH ENGINE ---
interface SearchItem {
  title: string;
  category: string;
  link: string;
}

const searchableDatabase: SearchItem[] = [
  // Products
  { title: "Mono PERC High Output Panel", category: "Solar Modules", link: "#products?category=solar-modules" },
  { title: "TOPCon Bifacial Panel", category: "Solar Modules", link: "#products?category=solar-modules" },
  { title: "Glass-Glass Bifacial Module", category: "Solar Modules", link: "#products?category=solar-modules" },
  { title: "Smart Multi-MPPT String Inverter", category: "Inverters", link: "#products?category=inverters" },
  { title: "Hybrid Storage Inverter", category: "Inverters", link: "#products?category=inverters" },
  { title: "SCADA Core Data Server", category: "Monitoring Systems", link: "#products?category=monitoring-systems" },
  // Projects
  { title: "Thar Desert Megawatt Park", category: "Utility Case Study", link: "#portfolio" },
  { title: "Mercedes Benz Giga-Assembly Roof", category: "Industrial Case Study", link: "#portfolio" },
  { title: "Vertex Smart Corporate Plaza Carport", category: "Commercial Case Study", link: "#portfolio" },
  // Compliance & Standards
  { title: "ISO 9001 Quality Certificate", category: "Compliance & Standards", link: "#compliance" },
  { title: "ISO 14001 Environmental Protection", category: "Compliance & Standards", link: "#compliance" },
  { title: "ISO 45001 Site Safety Rules", category: "Compliance & Standards", link: "#compliance" },
  { title: "Government Grid Connection Compliance", category: "Compliance & Standards", link: "#compliance" },
  // Services
  { title: "Utility Scale Multi-Megawatt Power Parks", category: "Services", link: "#services?section=utility" },
  { title: "Commercial & Industrial Solar Arrays", category: "Services", link: "#services?section=commercial" },
  { title: "Custom Galvanized Steel Mounting Structures", category: "Services", link: "#services?section=structures" },
  { title: "Elite Residential Solar Platforms", category: "Services", link: "#services?section=residential" }
];

function initSearchEngine() {
  const trigger = document.getElementById("search-trigger");
  const modal = document.getElementById("search-modal");
  const closeBtn = document.getElementById("search-close-btn");
  const input = document.getElementById("search-input-field") as HTMLInputElement | null;
  const resultsBox = document.getElementById("search-results-box");
  const submitBtn = document.getElementById("search-submit-btn");
  
  if (!trigger || !modal || !closeBtn) return;
  
  // Open search modal
  trigger.addEventListener("click", () => {
    modal.classList.add("active");
    if (input) {
      setTimeout(() => input.focus(), 150);
    }
  });
  
  // Close search modal
  closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
    if (input) input.value = "";
    if (resultsBox) {
      resultsBox.classList.add("d-none");
      resultsBox.innerHTML = "";
    }
  });
  
  // Handle click outside of the search box
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
      if (input) input.value = "";
      if (resultsBox) {
        resultsBox.classList.add("d-none");
        resultsBox.innerHTML = "";
      }
    }
  });

  const performSearch = () => {
    if (!input || !resultsBox) return;
    const query = input.value.trim().toLowerCase();
    
    if (query.length < 2) {
      resultsBox.classList.add("d-none");
      resultsBox.innerHTML = "";
      return;
    }
    
    const matched = searchableDatabase.filter((item) => 
      item.title.toLowerCase().includes(query) || 
      item.category.toLowerCase().includes(query)
    );
    
    resultsBox.classList.remove("d-none");
    resultsBox.innerHTML = "";
    
    if (matched.length === 0) {
      resultsBox.innerHTML = `<div class="p-2 text-white-50 text-center small">No matching results found for: <code>${input.value}</code></div>`;
      return;
    }
    
    matched.forEach((item) => {
      const matchItem = document.createElement("a");
      matchItem.href = item.link;
      matchItem.className = "d-block text-white text-decoration-none p-2 border-bottom border-secondary hover-bg-dark";
      matchItem.style.transition = "background 0.2s";
      
      matchItem.innerHTML = `
        <div class="d-flex justify-content-between align-items-center">
          <span class="fw-semibold small">${item.title}</span>
          <span class="badge bg-warning text-dark text-xs">${item.category}</span>
        </div>
      `;
      
      matchItem.addEventListener("click", () => {
        modal.classList.remove("active");
        input.value = "";
        resultsBox.classList.add("d-none");
      });
      
      resultsBox.appendChild(matchItem);
    });
  };

  if (input) {
    input.addEventListener("input", performSearch);
  }
  if (submitBtn) {
    submitBtn.addEventListener("click", performSearch);
  }
}


// --- NEWSLETTER INTAKE ---
function initNewsletter() {
  const btn = document.getElementById("newsletter-btn") as HTMLButtonElement | null;
  const input = document.getElementById("newsletter-email") as HTMLInputElement | null;
  if (!btn || !input) return;
  
  btn.addEventListener("click", () => {
    const val = input.value.trim();
    if (!val || !val.includes("@")) {
      alert("Please enter a valid corporate email address.");
      return;
    }
    
    btn.disabled = true;
    input.disabled = true;
    btn.innerHTML = `<i class="bi bi-check-lg"></i>`;
    
    setTimeout(() => {
      alert(`Thank you for subscribing to Virgin Energy insights! Updates will be sent to: ${val}`);
      input.value = "";
      btn.disabled = false;
      input.disabled = false;
      btn.innerHTML = `<i class="bi bi-send"></i>`;
    }, 1000);
  });
}


// --- FINANCIAL HIGHLIGHTS ANIMS ON INVESTOR VIEW ---
function animateFinancialCharts() {
  const bars = document.querySelectorAll(".chart-bar-fill") as NodeListOf<HTMLElement>;
  bars.forEach((bar) => {
    // Read the style width assigned in HTML and set it dynamically with transitions
    const finalWidth = bar.style.width;
    bar.style.width = "0";
    setTimeout(() => {
      bar.style.width = finalWidth;
    }, 400);
  });
}

// --- DYNAMIC LIGHT / DARK THEME TOGGLE CONTROLLER ---
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle-btn");
  const toggleIcon = document.getElementById("theme-toggle-icon");
  if (!toggleBtn || !toggleIcon) return;

  const currentTheme = localStorage.getItem("theme");
  if (currentTheme === "dark") {
    document.body.classList.add("dark-theme");
    toggleIcon.className = "bi bi-sun-fill fs-5";
  } else {
    document.body.classList.remove("dark-theme");
    toggleIcon.className = "bi bi-moon-fill fs-5";
  }

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const isDark = document.body.classList.contains("dark-theme");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    toggleIcon.className = isDark ? "bi bi-sun-fill fs-5" : "bi bi-moon-fill fs-5";
  });
}


// --- INITIALIZER BOOTSTRAP ---
document.addEventListener("DOMContentLoaded", () => {
  // 0. Initialize theme mode immediately
  initThemeToggle();

  // 1. Compile Mega Menu columns dynamically
  compileHeaderMegaMenu();
  
  // 2. Compile Products Sidebar category tabs
  compileProductsCatalogTabs();
  
  // 3. Compile Project Portfolio cards
  compilePortfolioGrid("all");
  initPortfolioFilters();
  
  // 4. Set up Client Form validators
  initContactForm();
  initCareersApplyActions();
  initNewsletter();
  
  // 5. Initialize Site Search Modal
  initSearchEngine();
  
  // 6. Start Router & Listen to URL Hash changes
  window.addEventListener("hashchange", handleHashRouting);
  
  // Set initial route
  handleHashRouting();

  // Watch for financial highlights visibility to animate chart
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateFinancialCharts();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  const chartSection = document.getElementById("financial-highlights");
  if (chartSection) {
    observer.observe(chartSection);
  }
});
