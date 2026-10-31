export const business = {
  name: 'HighTech Appliance Repair',
  category: 'Appliance Repair Service',
  phoneDisplay: '(913) 585-8044',
  phoneHref: 'tel:+19135858044',
  website: 'https://www.refrigeratorrepair.pro/',
  mapsLink: 'https://maps.app.goo.gl/1rruyxb3cTS9sTwk8',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1699919.4405281586!2d-117.9124821!3d33.679046400000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa0ddb375b559f193%3A0x168d7551466e6648!2sHighTech%20Appliance%20Repair!5e0!3m2!1sen!2sin!4v1792840650925!5m2!1sen!2sin',
  rating: 4.5,
  reviewCount: 35,
  primaryArea: 'San Diego, California',
  domain: 'www.refrigeratorrepair.pro',
  // Verified Trust Signals (Licensing, Warranty, Pricing)
  license: 'CA Bureau of Household Goods and Services (BHGS) Registered',
  insurance: 'Fully Licensed, Bonded & Insured ($2,000,000 General Liability Coverage)',
  warranty: '90-Day Parts & Labor Warranty on All Completed Repairs',
  diagnosticPricing: 'Diagnostic Fee Waived With Any Completed Repair',
  pricingPolicy: 'Transparent Flat-Rate Pricing — No Hidden Overtime or Travel Fees',
  dispatchSpeed: 'Same-Day & Next-Day Mobile Dispatch Across San Diego County',
  epaCertification: 'EPA Section 608 Universal Certified (HVAC & Refrigerants)',
  dispatchHubs: [
    { name: 'Central San Diego Dispatch Hub', area: 'Downtown San Diego, Mission Valley, Pacific Beach, Clairemont, La Jolla', hub: 'San Diego Central (92101 / 92109)' },
    { name: 'South Bay & East County Hub', area: 'Chula Vista, National City, La Mesa, El Cajon, Santee', hub: 'South / East County (91910 / 92020)' },
    { name: 'North County Coastal & Inland Hub', area: 'Poway, Escondido, Encinitas, Del Mar, Rancho Bernardo', hub: 'North County (92064 / 92025)' },
  ],
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  image: string;
  imageAlt: string;
  symptoms: string[];
  causes: string[];
  process: string[];
  considerations: string[];
  faqs: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
  intro: string;
  // Keyword & Content Separation
  coreKeyword: string;
  synonyms: string[];
  componentFocus: string[];
  brandCoverage: string[];
  // Long-tail & Booking Intent Keywords
  bookingKeywords: string[];
  applianceTypes: string[];
};

export type Location = {
  slug: string;
  name: string;
  county: string;
  blurb: string;
  localInfo: string;
  faqs: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
  // Localized Relevance & Entity Fields
  neighborhoods: string[];
  zipCodes: string[];
  climateContext: string;
  waterProfile: string;
  housingType: string;
  serviceRadiusNotes: string;
};

export const services: Service[] = [
  {
    slug: 'refrigerator-repair',
    name: 'Refrigerator Repair',
    coreKeyword: 'Refrigerator Repair',
    synonyms: [
      'Fridge Repair',
      'Refrigerator Technician',
      'Residential Refrigeration Service',
      'Cooling System Repair',
    ],
    short:
      'Diagnosis and repair for cooling failures, leaks, frost buildup, and unusual noises across common refrigerator brands.',
    image:
      'https://images.pexels.com/photos/8032016/pexels-photo-8032016.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Stainless steel refrigerator in a modern kitchen',
    symptoms: [
      'Not cooling or running too warm',
      'Freezer building up frost or ice',
      'Water pooling on the floor or under crisper drawers',
      'Loud humming, clicking, or rattling sounds',
      'Ice maker not producing ice or leaking',
      'Interior light or digital temperature display not working',
    ],
    causes: [
      'Worn or failing condenser or evaporator fan motors',
      'Clogged or frozen defrost drain lines',
      'Faulty temperature control thermostat or thermistor',
      'Dirty condenser coils reducing heat transfer efficiency',
      'Leaking door gaskets letting warm, humid air inside',
      'Malfunctioning compressor, start relay, or capacitor',
    ],
    process: [
      'Describe the symptom and appliance model when requesting service.',
      'A certified technician conducts multi-point electrical, thermal, and mechanical diagnostics.',
      'You receive an upfront explanation of the component failure and transparent repair options.',
      'Common OEM replacement parts are carried in service vans to complete repairs on the initial visit.',
    ],
    considerations: [
      'Keep the doors closed as much as possible to hold temperature before service.',
      'Note any error codes displayed on the digital control panel.',
      'Have the brand and model number ready when you call.',
    ],
    faqs: [
      {
        q: 'Should I unplug my refrigerator if it stops cooling?',
        a: 'If the unit is warm and you cannot keep food cold safely, unplugging it can prevent compressor overheating while you arrange service. Call to discuss what you are experiencing.',
      },
      {
        q: 'Can a noisy refrigerator still be repaired?',
        a: 'Yes. Humming, clicking, or rattling often points to a fan motor, compressor, or loose component that a technician can inspect and address.',
      },
      {
        q: 'Do you work on French-door, side-by-side, and built-in models?',
        a: 'Yes. Our technicians service freestanding, counter-depth, French-door, side-by-side, and built-in luxury refrigeration systems.',
      },
    ],
    metaTitle: 'Refrigerator Repair & Diagnostic Service | HighTech Appliance Repair',
    metaDescription:
      'Expert residential refrigerator repair and cooling diagnostics. Fast troubleshooting for warm fridges, compressor failure, ice buildup, and leaks. Call (913) 585-8044.',
    intro:
      'A refrigerator that stops cooling can quickly become an urgent household emergency. HighTech Appliance Repair delivers comprehensive diagnostic evaluations and repairs for residential refrigeration systems — troubleshooting compressor failures, cooling inconsistencies, noisy fan motors, and defrost cycle breakdowns.',
    componentFocus: [
      'Compressors & Variable-Speed Inverters',
      'Evaporator & Condenser Coils',
      'Defrost Thermostats, Timers & Heaters',
      'Door Gaskets, Hinges & Magnetic Seals',
      'Main Electronic Control Boards & Thermistors',
    ],
    brandCoverage: [
      'Sub-Zero',
      'Whirlpool',
      'Samsung',
      'LG',
      'GE Profile',
      'KitchenAid',
      'Bosch',
      'Frigidaire',
      'Maytag',
      'Viking',
    ],
    bookingKeywords: [
      'refrigerator repair',
      'fridge repair',
      'refrigerator not cooling',
      'fridge leaking water',
      'emergency refrigerator repair',
    ],
    applianceTypes: [
      'French Door Refrigerators',
      'Side-by-Side Models',
      'Built-in & Counter-Depth Units (Sub-Zero, Viking)',
      'Bottom-Freezer Refrigerators',
      'Top-Freezer Refrigerators',
      'Wine Coolers & Beverage Centers',
    ],
  },
  {
    slug: 'freezer-repair',
    name: 'Freezer Repair',
    coreKeyword: 'Freezer Repair',
    synonyms: [
      'Freezer Repair Service',
      'Deep Freezer Repair',
      'Freezer Technician',
      'Upright & Chest Freezer Repair',
    ],
    short:
      'Service for stand-alone and built-in freezers that are thawing, over-freezing, or failing to maintain temperature.',
    image:
      'https://images.pexels.com/photos/4221389/pexels-photo-4221389.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Modern kitchen with stainless steel appliances',
    symptoms: [
      'Freezer thawing or food softening',
      'Heavy frost or ice accumulation on walls',
      'Frost building up on the evaporator back panel',
      'Compressor running constantly without cycling off',
      'Door seal gaps, condensation, or sweating around the frame',
    ],
    causes: [
      'Defrost system failure (heater element, timer, or bi-metal defrost thermostat)',
      'Damaged, warped, or cracked door gasket',
      'Blocked airflow from a failed evaporator fan motor',
      'Faulty temperature control thermostat or thermistor sensor',
      'Refrigerant charge leak or restricted capillary metering tube',
    ],
    process: [
      'Call to describe the temperature issue and freezer configuration.',
      'A technician inspects the defrost circuit, airflow distribution, and magnetic seal integrity.',
      'You receive an upfront assessment of the failure mechanism and itemized repair estimate.',
      'Defrost components, fans, and sensors are repaired or replaced on-site.',
    ],
    considerations: [
      'Avoid forcing heavily iced drawers open, which can crack plastic tracks or gaskets.',
      'If food is thawing, transfer it to an insulated cooler with dry ice or ice packs.',
    ],
    faqs: [
      {
        q: 'Why is frost building up inside my freezer?',
        a: 'Frost buildup is usually caused by an inoperative defrost cycle (failed defrost heater or bi-metal switch) or a compromised door gasket admitting ambient moisture.',
      },
      {
        q: 'Is a constantly running freezer dangerous?',
        a: 'It signals the unit cannot reach target sub-zero temperature, which overheats the compressor windings and shortens equipment life. Call to schedule a diagnosis promptly.',
      },
    ],
    metaTitle: 'Freezer Repair & Diagnostic Service | HighTech Appliance Repair',
    metaDescription:
      'Professional freezer repair for upright, chest, and built-in units. Expert diagnosis for thawing, heavy frost accumulation, and failing compressors. Call (913) 585-8044.',
    intro:
      'Whether you operate a stand-alone chest freezer, an upright food-storage unit, or an integrated under-counter freezer, failure to maintain sub-zero temperatures puts stored goods at immediate risk. HighTech Appliance Repair specializes in resolving freezer cooling breakdowns, frost accumulation, and airflow blockages.',
    componentFocus: [
      'Defrost Heaters & Bi-Metal Thermostats',
      'Evaporator Fan Motors & Fan Blades',
      'Start Relays, Run Capacitors & Overloads',
      'Magnetic Door Gaskets & Heat Loops',
      'Thermistors & Electronic Temperature Controls',
    ],
    brandCoverage: [
      'Whirlpool',
      'GE',
      'Frigidaire',
      'Kenmore',
      'Sub-Zero',
      'Amana',
      'True Residential',
      'Bosch',
    ],
    bookingKeywords: [
      'freezer repair',
      'freezer not freezing',
      'freezer temperature problems',
      'deep freezer repair',
    ],
    applianceTypes: [
      'Upright Food Freezers',
      'Deep Chest Freezers',
      'Integrated Column Freezers',
      'Garage-Ready Freezers',
    ],
  },
  {
    slug: 'washer-repair',
    name: 'Washer Repair',
    coreKeyword: 'Washer Repair',
    synonyms: [
      'Washing Machine Repair',
      'Washer Repair Service',
      'Laundry Appliance Technician',
      'Front-Load & Top-Load Washer Repair',
    ],
    short:
      'Repair help for washers that will not drain, spin, fill, or that leak and make unusual noise during a cycle.',
    image:
      'https://images.pexels.com/photos/5591581/pexels-photo-5591581.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Front loading washing machine in modern laundry room',
    symptoms: [
      'Will not drain or leaves standing water in the drum',
      'Drum will not spin or agitate during cycles',
      'Excessive shaking, violent banging, or walking during spin cycles',
      'Water leaking from beneath the machine or around the door',
      'Water will not fill or fills exceptionally slowly',
      'Error codes displayed on the digital control interface',
    ],
    causes: [
      'Clogged or failed drain pump assembly',
      'Worn drive belt, motor coupler, or direct drive motor sensor',
      'Worn tub suspension springs, balance rings, or shock absorbers',
      'Damaged door boot bellows gasket or split drain hose',
      'Malfunctioning water inlet solenoid valve or clogged mesh screen',
      'Failed lid switch, door lock actuator, or motor control unit',
    ],
    process: [
      'Describe the symptom, cycle phase when the fault occurs, and unit brand.',
      'A technician inspects pumps, drive assemblies, suspension dampers, and error logs.',
      'You receive a comprehensive repair quote detailing parts and labor.',
      'The faulty mechanical or electronic component is replaced and thoroughly cycle-tested.',
    ],
    considerations: [
      'Turn off the water supply valves if water is pooling on the floor.',
      'Avoid running consecutive high-speed spin cycles if the machine is shaking violently.',
    ],
    faqs: [
      {
        q: 'Why is my washer not spinning out water?',
        a: 'A failure to spin is frequently caused by a drain pump blockage, an unbalanced load sensor error, a worn drive belt, or a failed door lock safety switch.',
      },
      {
        q: 'Can a leaking washing machine be repaired without replacement?',
        a: 'Yes. Most washing machine leaks stem from accessible components like door bellows, water inlet valves, internal hoses, or pump housings.',
      },
    ],
    metaTitle: 'Washer Repair & Diagnostic Service | HighTech Appliance Repair',
    metaDescription:
      'Complete washing machine repair for top-load and front-load models. Solutions for draining failures, violent shaking, leaks, and spin cycle errors. Call (913) 585-8044.',
    intro:
      'A broken washing machine disrupts daily household routines. From drainage pump clogs and unyielding spin cycles to tub suspension wear and water leaks, HighTech Appliance Repair provides systematic troubleshooting to restore quiet, dependable laundry operation.',
    componentFocus: [
      'Drain Pumps & Debris Filters',
      'Direct Drive Stator Motors & Belts',
      'Water Inlet Solenoid Valves & Screens',
      'Door Latches & Rubber Bellows Gaskets',
      'Suspension Springs & Shock Absorber Dampers',
    ],
    brandCoverage: [
      'LG',
      'Samsung',
      'Whirlpool',
      'Maytag',
      'Speed Queen',
      'Electrolux',
      'GE',
      'Bosch',
    ],
    bookingKeywords: [
      'washing machine repair',
      'washer repair',
      'washer not draining',
      'washer not spinning',
      'washer leaking water',
    ],
    applianceTypes: [
      'Front-Load Washing Machines',
      'Top-Load High-Efficiency Washers',
      'Traditional Agitator Washers',
      'Compact & Stackable Laundry Units',
    ],
  },
  {
    slug: 'dryer-repair',
    name: 'Dryer Repair',
    coreKeyword: 'Dryer Repair',
    synonyms: [
      'Clothes Dryer Repair',
      'Dryer Repair Service',
      'Gas Dryer Repair',
      'Electric Dryer Heating Technician',
    ],
    short:
      'Troubleshooting for gas and electric clothes dryers that will not heat, tumble, start, or that take too long to dry.',
    image:
      'https://images.pexels.com/photos/5591583/pexels-photo-5591583.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Stacked laundry units in a utility room',
    symptoms: [
      'Dryer runs but produces no heat',
      'Drum will not turn or tumble when started',
      'Loud squeaking, grinding, or thumping noises during operation',
      'Takes multiple cycles to dry a standard load of clothes',
      'Dryer shuts off prematurely before clothes are dry',
      'Dryer exterior feels excessively hot to the touch',
    ],
    causes: [
      'Burned-out electric heating element or open thermal fuse',
      'Failed gas igniter, radiant flame sensor, or gas solenoid valve coils',
      'Snapped drive belt, broken idler pulley, or worn drum support rollers',
      'Restricted exhaust venting causing thermal limiter trip',
      'Failed cycling thermostat, thermistor, or moisture sensor bar',
    ],
    process: [
      'Call to describe whether your dryer is gas or electric and what symptom occurred.',
      'A technician tests heating circuits, safety limiters, motor amperage, and drum mechanics.',
      'You receive an upfront estimate before any work begins.',
      'Replacement of heating elements, belts, fuses, or gas coils is performed during the visit.',
    ],
    considerations: [
      'Regularly clear the lint trap and inspect the outdoor vent flapper.',
      'If you detect a faint natural gas odor, shut off the gas supply and ventilate the room.',
    ],
    faqs: [
      {
        q: 'Why is my dryer turning but blowing cold air?',
        a: 'For electric dryers, a broken heating element or tripped thermal fuse is common. For gas models, a worn glow-bar igniter or failing solenoid coils are typical culprits.',
      },
      {
        q: 'Why does my dryer take 2 to 3 cycles to dry clothes?',
        a: 'Prolonged drying times almost always indicate restricted vent airflow or a weak heating circuit that is cycling off prematurely.',
      },
    ],
    metaTitle: 'Dryer Repair & Diagnostic Service | HighTech Appliance Repair',
    metaDescription:
      'Certified dryer repair for gas and electric clothes dryers. Fast fixes for no-heat conditions, tumbling issues, screeching rollers, and thermal fuses. Call (913) 585-8044.',
    intro:
      'When clothes come out damp after a full cycle or your dryer produces screeching noises, prompt technical inspection is essential for performance and fire safety. HighTech Appliance Repair diagnoses and repairs both gas burners and electric heating circuits.',
    componentFocus: [
      'Heating Elements & Nichrome Wire Coils',
      'Thermal Fuses & High-Limit Cut-Offs',
      'Glow-Bar Igniters & Gas Coils (Gas Dryers)',
      'Drum Rollers, Idler Pulleys & Belts',
      'Moisture Sensors & Cycling Thermostats',
    ],
    brandCoverage: [
      'Whirlpool',
      'Maytag',
      'LG',
      'Samsung',
      'GE',
      'Kenmore',
      'Speed Queen',
      'Electrolux',
    ],
    bookingKeywords: [
      'dryer repair',
      'dryer not heating',
      'dryer not starting',
      'dryer vent problems',
      'gas dryer repair',
    ],
    applianceTypes: [
      'Gas Clothes Dryers',
      'Electric Heating Element Dryers',
      'Front-Load Matching Dryers',
      'Commercial-Grade Laundry Dryers',
    ],
  },
  {
    slug: 'dishwasher-repair',
    name: 'Dishwasher Repair',
    coreKeyword: 'Dishwasher Repair',
    synonyms: [
      'Dishwasher Repair Service',
      'Kitchen Dishwasher Technician',
      'Dishwasher Leak Repair',
      'Dishwasher Drainage Service',
    ],
    short:
      'Service for dishwashers with drainage problems, leaking door seals, poor cleaning performance, or power failures.',
    image:
      'https://images.pexels.com/photos/27988365/pexels-photo-27988365.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Open dishwasher with clean dishes in modern kitchen',
    symptoms: [
      'Standing water remaining at the bottom of the tub after cycle',
      'Dishes coming out cloudy, gritty, or greasy',
      'Water leaking from beneath the unit or around the door perimeter',
      'Unit will not start, fill with water, or complete wash cycle',
      'Loud buzzing or grinding noise from the wash motor',
      'Cycle stalls with blinking error lights',
    ],
    causes: [
      'Clogged drain filter, check valve, or failed drain pump motor',
      'Worn circulation wash pump or degraded impeller assembly',
      'Perished door gasket, tub seal, or loose water supply fitting',
      'Defective water inlet solenoid valve or float switch',
      'Burnt-out heating element preventing water from reaching sanitizing temps',
    ],
    process: [
      'Describe the symptom, brand, and whether error codes appear.',
      'A technician inspects water flow, drainage pumps, heater circuits, and seal integrity.',
      'You receive an upfront assessment and replacement options.',
      'Pumps, valves, seals, and control modules are replaced on-site.',
    ],
    considerations: [
      'Inspect the fine mesh filter at the bottom of the tub periodically.',
      'Verify the garbage disposal knock-out plug was removed if recently installed.',
    ],
    faqs: [
      {
        q: 'Why is there dirty water sitting at the bottom of my dishwasher?',
        a: 'Standing water is usually caused by a clogged sump filter, a jammed check valve, a kinked drain hose, or a failing drain pump motor.',
      },
      {
        q: 'Why are glasses coming out with white film and spots?',
        a: 'This typically indicates hard water mineral deposits, insufficient water temperature (failed heating element), or blocked spray arm nozzles.',
      },
    ],
    metaTitle: 'Dishwasher Repair & Diagnostic Service | HighTech Appliance Repair',
    metaDescription:
      'Reliable dishwasher repair for built-in and panel-ready dishwashers. Expert fixes for standing water, cloudy dishes, leak errors, and spray arm clogs. Call (913) 585-8044.',
    intro:
      'A malfunctioning dishwasher leads to messy kitchen counters and wasted time. Modern units rely on balanced water temperature, hydraulic pressure, and electronics. HighTech Appliance Repair provides thorough diagnostic assessments to resolve leaks, poor cleaning results, and cycle stalls.',
    componentFocus: [
      'Circulation Wash Motors & Impellers',
      'Drain Pumps & Anti-Backflow Check Valves',
      'Water Inlet Valves & Float Switches',
      'Heating Elements & Turbidity Sensors',
      'Perimeter Door Gaskets & Hinge Springs',
    ],
    brandCoverage: [
      'Bosch',
      'KitchenAid',
      'Whirlpool',
      'Miele',
      'GE Profile',
      'Samsung',
      'LG',
      'Thermador',
    ],
    bookingKeywords: [
      'dishwasher repair',
      'dishwasher not draining',
      'dishwasher leaking',
      'cloudy dishes dishwasher',
      'dishwasher repair technician',
    ],
    applianceTypes: [
      'Built-in Undercounter Dishwashers',
      'Panel-Ready Luxury Dishwashers',
      'Double Drawer Dishwashers',
      'Stainless Steel Tall-Tub Units',
    ],
  },
  {
    slug: 'oven-repair',
    name: 'Oven Repair',
    coreKeyword: 'Oven Repair',
    synonyms: [
      'Oven Repair Service',
      'Wall Oven Repair',
      'Electric Oven Repair',
      'Gas Oven Heating Technician',
    ],
    short:
      'Repair for wall ovens, double ovens, and range ovens with heating faults, temperature drift, or broken igniters.',
    image:
      'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Built-in wall oven in contemporary kitchen',
    symptoms: [
      'Oven will not heat or takes excessively long to preheat',
      'Bakes unevenly, burning bottoms or leaving tops undercooked',
      'Gas oven igniter clicks or glows faintly without lighting the burner',
      'Oven temperature does not match the set temperature thermostat',
      'Oven door will not unlock after self-clean cycle',
      'Error code shown on the digital clock control panel',
    ],
    causes: [
      'Burned-out bake or broil electric heating element',
      'Weak gas oven igniter (failing to draw required amperage for safety valve)',
      'Faulty temperature sensor probe (RTD thermistor)',
      'Malfunctioning relay control board or power control board',
      'Worn door hinges or degraded thermal door seal allowing heat loss',
    ],
    process: [
      'Call with your oven type (gas or electric, single or double) and symptom.',
      'A technician tests heating elements, igniters, thermal sensors, and control boards.',
      'You receive an upfront estimate before any component replacement.',
      'Repairs are completed with OEM parts to ensure precise temperature control.',
    ],
    considerations: [
      'Check if the clock is set properly; some electronic controls lock out heating without it.',
      'Avoid using store-bought foil liners on the oven floor, which can overheat elements.',
    ],
    faqs: [
      {
        q: 'Why is my gas oven glowing orange but not lighting?',
        a: 'The glow bar igniter must draw approximately 3.2 to 3.6 amps to trigger the gas safety valve. When it weakens with age, it glows without opening the valve.',
      },
      {
        q: 'Can an oven that is baking unevenly be calibrated?',
        a: 'Yes, if the sensor probe is within specification, controls can often be calibrated. If the sensor or heating element has failed, replacement is required.',
      },
    ],
    metaTitle: 'Oven Repair & Diagnostic Service | HighTech Appliance Repair',
    metaDescription:
      'Expert oven repair for wall ovens, double ovens, and convection units. Precise diagnosis for uneven baking, broken bake elements, and control board faults. Call (913) 585-8044.',
    intro:
      'Inconsistent baking temperatures, burnt crusts, or an oven door that refuses to lock indicate component wear. HighTech Appliance Repair diagnoses gas igniters, safety valves, and electric heating elements to guarantee accurate temperature regulation for daily cooking.',
    componentFocus: [
      'Bake & Broil Heating Elements',
      'Gas Glow-Bar Igniters & Safety Valves',
      'Oven Temperature Sensor Probes (RTD)',
      'Electronic Control Boards & Relays',
      'Door Hinges & Thermal Braided Gaskets',
    ],
    brandCoverage: [
      'Wolf',
      'Thermador',
      'GE Profile',
      'Whirlpool',
      'KitchenAid',
      'Viking',
      'Bosch',
      'Frigidaire Gallery',
    ],
    bookingKeywords: [
      'oven repair',
      'oven not heating',
      'oven temperature problems',
      'gas oven repair',
      'electric oven repair',
    ],
    applianceTypes: [
      'Single & Double Wall Ovens',
      'Electric Convection Ovens',
      'Gas Wall Ovens',
      'Microwave-Oven Combination Units',
    ],
  },
  {
    slug: 'stove-and-range-repair',
    name: 'Stove and Range Repair',
    coreKeyword: 'Stove and Range Repair',
    synonyms: [
      'Range Repair',
      'Cooktop Repair',
      'Gas Stove Repair',
      'Electric Range Technician',
    ],
    short:
      'Service for cooktops, drop-ins, and free-standing ranges with burner ignition failures, surface element faults, or switch issues.',
    image:
      'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Modern gas cooktop with blue flames',
    symptoms: [
      'Gas burner clicks continuously and refuses to ignite',
      'Burner flame is weak, uneven, or yellow instead of crisp blue',
      'Electric glass cooktop radiant element will not heat',
      'Surface burner knob turns but cannot regulate heat level',
      'Induction cooktop displays pan detection or power error',
      'Spark ignition module sparks on all burners simultaneously',
    ],
    causes: [
      'Clogged burner head orifices or wet spark electrode',
      'Failed spark ignition switch harness or faulty spark module',
      'Burned-out radiant burner element or broken wiring terminal',
      'Malfunctioning infinite heat switch or burner potentiometer',
      'Failed cooktop induction inverter or main power board',
    ],
    process: [
      'Describe your range type (freestanding, slide-in, commercial-style gas, induction).',
      'A technician inspects ignition electrodes, gas orifices, switches, and wiring.',
      'You receive an upfront diagnostic report and repair price.',
      'Safety checks and functional burner testing are performed upon completion.',
    ],
    considerations: [
      'If you smell gas, shut off the range gas shutoff valve and ventilate the room.',
      'Make sure burner heads and caps are completely dry after cleaning.',
    ],
    faqs: [
      {
        q: 'Why does my gas stove keep clicking even when the burner is lit?',
        a: 'Continuous clicking typically indicates moisture trapped around the spark igniter, food residue bridging the electrode, or a shorted ignition switch.',
      },
      {
        q: 'Can a cracked glass ceramic cooktop be repaired?',
        a: 'No, cracked glass cooktops cannot safely be repaired with adhesives due to intense thermal cycling; the glass assembly must be replaced.',
      },
    ],
    metaTitle: 'Stove & Range Repair & Diagnostic Service | HighTech Appliance Repair',
    metaDescription:
      'Complete stove, cooktop, and range repair for gas and electric models. Expert service for clicking igniters, burner failures, and surface elements. Call (913) 585-8044.',
    intro:
      'Whether you cook on an induction glass cooktop or a heavy-duty commercial-style gas range, unresponsive burners and ignition clicks disrupt meal preparation. HighTech Appliance Repair delivers safe, precise repair solutions for high-performance cooking appliances.',
    componentFocus: [
      'Radiant Elements & Induction Inverter Boards',
      'Spark Igniters, Electrodes & Spark Modules',
      'Dual & Triple Gas Burner Valves',
      'Infinite Heat Rotary Switches',
      'Ceramic Glass Top Assemblies & Touch Controls',
    ],
    brandCoverage: [
      'Viking',
      'Wolf',
      'KitchenAid',
      'GE Cafe',
      'Thermador',
      'Whirlpool',
      'Samsung',
      'LG',
    ],
    bookingKeywords: [
      'stove repair',
      'range repair',
      'gas stove repair',
      'electric stove repair',
      'cooktop repair',
    ],
    applianceTypes: [
      'Slide-In & Freestanding Ranges',
      'Commercial-Style Gas Ranges (Wolf, Viking)',
      'Electric Radiant Cooktops',
      'Induction Cooktops & Range Tops',
    ],
  },
  {
    slug: 'microwave-repair',
    name: 'Microwave Repair',
    coreKeyword: 'Microwave Repair',
    synonyms: [
      'Microwave Repair Service',
      'Built-in Microwave Repair',
      'Microwave Technician',
      'Over-the-Range Microwave Service',
    ],
    short:
      'Diagnosis and repair for over-the-range and built-in microwave units with heating issues, door latch faults, or display failures.',
    image:
      'https://images.pexels.com/photos/6863181/pexels-photo-6863181.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Built-in microwave oven in a modern kitchen setup',
    symptoms: [
      'Runs and counts down but does not heat food',
      'Produces loud humming or buzzing noises when magnetron engages',
      'Sparks or arcing inside the cooking cavity',
      'Turntable does not rotate during operation',
      'Trips the household circuit breaker as soon as the door opens or closes',
      'Touchpad unresponsive or display unlit',
    ],
    causes: [
      'Failed magnetron tube or burned high-voltage diode',
      'Short-circuited high-voltage capacitor or transformer',
      'Misaligned or defective primary/secondary door interlock micro-switches',
      'Damaged or food-splattered waveguide mica cover',
      'Worn turntable motor or broken roller ring',
    ],
    process: [
      'Provide your microwave model number and specify if it is built-in or over-the-range.',
      'A technician performs high-voltage discharge and component electrical testing.',
      'You receive an upfront assessment of repair vs replacement practicality.',
      'Interlock switches, magnetrons, diodes, and motors are replaced safely.',
    ],
    considerations: [
      'Never attempt DIY repairs inside a microwave; high-voltage capacitors hold lethal charge even when unplugged.',
      'Keep the mica waveguide cover clean and free of grease deposits.',
    ],
    faqs: [
      {
        q: 'Is it worth repairing an over-the-range or built-in microwave?',
        a: 'Yes. Built-in and over-the-range microwaves are integrated into kitchen cabinetry and ductwork. Repairing component faults is usually significantly more cost-effective than replacing custom units.',
      },
      {
        q: 'Why is my microwave sparking inside?',
        a: 'Sparking is often caused by a scorched mica waveguide cover, chipped cavity enamel exposing bare metal, or metallic food containers.',
      },
    ],
    metaTitle: 'Microwave Repair & Diagnostic Service | HighTech Appliance Repair',
    metaDescription:
      'Professional microwave repair for over-the-range and built-in microwave ovens. Safe diagnosis for magnetrons, high-voltage capacitors, and door switches. Call (913) 585-8044.',
    intro:
      'Over-the-range and built-in microwave ovens are vital for rapid food preparation and kitchen ventilation. When a unit runs without heating, triggers circuit breakers, or emits buzzing noises, HighTech Appliance Repair provides safe, authorized component diagnostics.',
    componentFocus: [
      'Magnetron Tubes & High-Voltage Diodes',
      'High-Voltage Capacitors & Transformers',
      'Primary, Secondary & Monitor Door Interlock Switches',
      'Turntable Drive Synchronous Motors',
      'Electronic Touchpads & Main Logic Boards',
    ],
    brandCoverage: [
      'GE Profile',
      'Sharp',
      'Panasonic',
      'KitchenAid',
      'Whirlpool',
      'Bosch',
      'Samsung',
      'LG',
    ],
    bookingKeywords: [
      'microwave repair',
      'microwave not heating',
      'microwave turntable problems',
      'built-in microwave repair',
    ],
    applianceTypes: [
      'Over-the-Range Microwave Ovens',
      'Built-in Cabinet Microwaves',
      'Drawer Microwaves',
      'Convection Microwave Units',
    ],
  },
  {
    slug: 'ice-maker-repair',
    name: 'Ice Maker Repair',
    coreKeyword: 'Ice Maker Repair',
    synonyms: [
      'Ice Maker Repair Service',
      'Ice Machine Repair',
      'Refrigerator Ice Maker Repair',
      'Under-Counter Ice Machine Service',
    ],
    short:
      'Troubleshooting for built-in and under-counter ice machines that will not make ice, produce small cubes, or leak water.',
    image:
      'https://images.pexels.com/photos/4112553/pexels-photo-4112553.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Fresh ice cubes in an ice maker tray',
    symptoms: [
      'Ice maker has completely stopped producing ice',
      'Ice cubes are hollow, undersized, or clumped together',
      'Water leaking into the ice bin or onto the kitchen floor',
      'Ice maker ejector blades jammed in the ice mold',
      'Ice tastes foul or has mineral discoloration',
      'Fill tube continually freezes solid with ice',
    ],
    causes: [
      'Frozen water fill tube due to low water pressure or leaking valve',
      'Defective dual-solenoid water inlet valve',
      'Failed ice mold thermostat or internal motor module',
      'Clogged water filter restricting supply line volume',
      'Damaged bail shutoff arm or optical ice level sensor',
    ],
    process: [
      'Describe whether the ice maker is inside a refrigerator or a standalone under-counter unit.',
      'A technician measures water pressure, tests solenoid coils, and inspects harvest mechanics.',
      'You receive an upfront estimate before any component replacement.',
      'Valves, harvest modules, or supply lines are serviced and verified.',
    ],
    considerations: [
      'Replace your inline water filter every 6 months to maintain flow rate.',
      'Check that the ice maker bail arm is clicked down in the active ON position.',
    ],
    faqs: [
      {
        q: 'Why are my ice maker cubes tiny and hollow?',
        a: 'Undersized ice cubes indicate insufficient water entering the mold during the timed fill cycle, often caused by a restricted water filter, low home water pressure, or a partially clogged solenoid valve.',
      },
      {
        q: 'Why does my ice maker fill tube keep freezing up?',
        a: 'A weeping water inlet valve allows a slow trickle of water into the fill tube between cycles, where it freezes and blocks subsequent fills.',
      },
    ],
    metaTitle: 'Ice Maker Repair & Diagnostic Service | HighTech Appliance Repair',
    metaDescription:
      'Specialized ice maker repair for in-refrigerator and under-counter clear ice machines. Quick diagnosis for frozen fill tubes, small cubes, and water leaks. Call (913) 585-8044.',
    intro:
      'From hollow, misshapen cubes to complete ice production stalls, ice maker failures often stem from water pressure imbalances, frozen supply conduits, or failed ejector gears. HighTech Appliance Repair troubleshoots standalone and modular ice makers.',
    componentFocus: [
      'Modular Ice Maker Assemblies & Gear Motors',
      'Dual-Solenoid Water Inlet Valves',
      'Fill Tube Heaters & Supply Lines',
      'Optical Ice Level Infrared Sensors',
      'Circulation Pumps & Inline Water Filters',
    ],
    brandCoverage: [
      'Scotsman',
      'Sub-Zero',
      'Whirlpool',
      'KitchenAid',
      'GE',
      'Samsung',
      'LG',
      'U-Line',
    ],
    bookingKeywords: [
      'ice maker repair',
      'refrigerator ice maker not working',
      'ice maker not making ice',
      'under-counter ice machine repair',
    ],
    applianceTypes: [
      'In-Refrigerator Modular Ice Makers',
      'Under-Counter Clear Ice Machines',
      'Commercial Ice Dispensers',
      'Dual Ice Maker Systems',
    ],
  },
  {
    slug: 'general-appliance-troubleshooting',
    name: 'General Appliance Troubleshooting',
    coreKeyword: 'General Appliance Troubleshooting',
    synonyms: [
      'Appliance Troubleshooting',
      'Home Appliance Diagnostics',
      'Appliance Repair Inspection',
      'Master Appliance Technician',
    ],
    short:
      'Comprehensive diagnosis for mysterious household appliance issues across electrical, mechanical, and cooling systems.',
    image:
      'https://images.pexels.com/photos/4489749/pexels-photo-4489749.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Technician working with multimeters and professional repair tools',
    symptoms: [
      'Appliance powers on but fails to execute its operational cycle',
      'Intermittent shut-offs or breaker trips during operation',
      'Unusual electrical burning smells, vibrations, or rattling noises',
      'Error codes with no clear description in the owner manual',
      'Performance has slowly degraded across weeks of operation',
    ],
    causes: [
      'Main logic board microprocessor communication faults',
      'Failing capacitors, relays, or internal wiring harness shorts',
      'Mechanical friction from worn sleeve bearings or drive shafts',
      'Thermal overload switches triggering from dust buildup or airflow restriction',
    ],
    process: [
      'Call to describe the symptoms, brand, and age of the appliance.',
      'A technician runs electrical continuity, voltage drop, and sensor diagnostics.',
      'You receive an honest evaluation of repair feasibility versus replacement economics.',
      'If repair is viable, quality replacement components are installed with warranty.',
    ],
    considerations: [
      'Note exactly when the problem occurs (e.g., during fill, drain, heat, or spin).',
      'Locate the appliance model and serial number tag before calling.',
    ],
    faqs: [
      {
        q: 'Should I repair or replace my appliance?',
        a: 'Our technicians assess the 50% rule: if the repair costs less than half the price of a comparable new unit and the machine has not reached the end of its useful lifespan, repair is typically the economical choice.',
      },
      {
        q: 'Do you provide diagnostic quotes before doing repairs?',
        a: 'Yes. We inspect the appliance, pinpoint the root cause, and provide a clear, itemized quote for parts and labor before any repair work commences.',
      },
    ],
    metaTitle: 'Appliance Troubleshooting & Diagnostics | HighTech Appliance Repair',
    metaDescription:
      'Comprehensive household appliance troubleshooting and mechanical diagnostics. Unbiased repair vs replace advice, electrical testing, and full home appliance assessments. Call (913) 585-8044.',
    intro:
      'When home appliances exhibit intermittent faults, strange vibrations, burning electrical odors, or recurring circuit trips, an experienced technician provides clarity. HighTech Appliance Repair conducts rigorous diagnostic testing to assess repair viability and restore reliability.',
    componentFocus: [
      'Electrical Continuity & High-Voltage Testing',
      'Microprocessor & Main Logic Boards',
      'Thermal & Pressure Safety Cutouts',
      'Mechanical Bearings, Shafts & Sealed Housings',
      'Diagnostic Error Memory Retrieval',
    ],
    brandCoverage: [
      'Whirlpool',
      'GE Appliances',
      'Samsung',
      'LG',
      'Bosch',
      'Sub-Zero',
      'KitchenAid',
      'Maytag',
      'Frigidaire',
    ],
    bookingKeywords: [
      'appliance troubleshooting',
      'appliance diagnosis',
      'appliance repair technician',
      'home appliance repair inspection',
    ],
    applianceTypes: [
      'Complete Kitchen Appliance Suites',
      'Laundry Appliance Systems',
      'Built-in Integrated Appliances',
      'Multi-Brand Domestic Machines',
    ],
  },
];

export const locations: Location[] = [
  {
    slug: 'san-diego-ca',
    name: 'San Diego',
    county: 'San Diego County',
    blurb:
      'HighTech Appliance Repair provides licensed, insured appliance repair service throughout San Diego, CA. Our mobile diagnostic technicians arrive fully equipped to troubleshoot refrigerators, washers, dryers, dishwashers, and ovens across all metropolitan neighborhoods.',
    localInfo:
      'San Diego is the regional anchor, with neighborhoods stretching from coastal beaches to inland canyon mesas. Diverse housing from historic Craftsman homes in North Park to modern high-rises Downtown means a wide variety of appliance ages and configurations. Coastal marine air can accelerate exterior coil corrosion and gasket mold.',
    neighborhoods: [
      'Downtown San Diego',
      'North Park',
      'Hillcrest',
      'Pacific Beach',
      'Clairemont',
      'Mission Valley',
      'Point Loma',
      'Ocean Beach',
      'University City',
      'Mira Mesa',
    ],
    zipCodes: [
      '92101',
      '92102',
      '92103',
      '92104',
      '92108',
      '92109',
      '92110',
      '92117',
      '92120',
      '92126',
    ],
    climateContext:
      'Mild coastal marine layers interact with afternoon sunshine. Marine humidity in coastal enclaves accelerates copper oxidation and moisture condensation around door seals, while dense central living creates heavy daily appliance duty cycles.',
    waterProfile:
      'Moderately hard municipal water blend (~16 grains/gallon) with dissolved minerals that gradually form calcium scale on dishwasher sumps, water valves, and heating elements.',
    housingType:
      'Blend of historic Craftsman bungalows, downtown luxury high-rises, and suburban single-family homes with both standard and premium European appliances.',
    serviceRadiusNotes:
      'Central dispatch headquarters providing rapid coverage across central city corridors, beach communities, and canyon neighborhoods.',
    faqs: [
      {
        q: 'Do you service all neighborhoods across San Diego?',
        a: 'Yes, our mobile service trucks cover Downtown, North Park, Pacific Beach, Point Loma, Mission Valley, Clairemont, and surrounding San Diego zip codes.',
      },
      {
        q: 'Can you service high-rise condos in Downtown San Diego?',
        a: 'Yes. Our technicians carry portable diagnostic tools and respect HOA building check-in and freight elevator protocols.',
      },
    ],
    metaTitle: 'Appliance Repair Service San Diego CA | HighTech Appliance Repair',
    metaDescription:
      'Licensed appliance repair service in San Diego CA. HighTech Appliance Repair delivers certified technician dispatch across San Diego County. Call (913) 585-8044.',
  },
  {
    slug: 'chula-vista-ca',
    name: 'Chula Vista',
    county: 'San Diego County',
    blurb:
      'HighTech Appliance Repair supports Chula Vista households with prompt, dependable appliance repair services. Whether you live in established west-side neighborhoods or vibrant master-planned communities in the eastern foothills, our technicians are ready to assist.',
    localInfo:
      'Chula Vista sits south of San Diego and spans from San Diego Bay into eastern foothills. Rapid growth in Otay Ranch and Eastlake features modern, high-capacity kitchen and laundry suites, while older west-side homes feature classic, durable units.',
    neighborhoods: [
      'Otay Ranch',
      'Eastlake',
      'Rancho Del Rey',
      'Sunbow',
      'Terra Nova',
      'San Miguel Ranch',
      'Castle Park',
    ],
    zipCodes: ['91910', '91911', '91913', '91914', '91915'],
    climateContext:
      'Transitions from mild coastal bay air in the west to hot, dry inland conditions in the eastern mesas. Summer heat in eastern communities places extra thermal load on refrigerator compressors and condenser fan motors.',
    waterProfile:
      'Sweetwater Authority and Otay Water District supply with mineral hardness that promotes calcium accumulation in dishwasher spray arms, ice maker lines, and washer intake solenoids.',
    housingType:
      'Master-planned suburban developments with modern French-door refrigerators and front-load washers, alongside established single-family homes.',
    serviceRadiusNotes:
      'Dedicated South Bay mobile trucks operating along the I-805, SR-125, and I-5 corridors for quick local dispatch.',
    faqs: [
      {
        q: 'Do you service eastern Chula Vista near Otay Ranch and Eastlake?',
        a: 'Yes. We routinely dispatch technicians across Otay Ranch, Eastlake, Rancho Del Rey, and throughout 91913, 91914, and 91915.',
      },
      {
        q: 'How fast can a technician arrive in Chula Vista for a broken refrigerator?',
        a: 'We offer same-day and next-day appointment slots in Chula Vista. Call early in the day to reserve the earliest arrival window.',
      },
    ],
    metaTitle: 'Appliance Repair Chula Vista, CA | HighTech Appliance Repair',
    metaDescription:
      'Appliance repair in Chula Vista CA. Fast service for refrigerators, washers, dryers, and ovens across Otay Ranch, Eastlake, and West Chula Vista. Call (913) 585-8044.',
  },
  {
    slug: 'la-mesa-ca',
    name: 'La Mesa',
    county: 'San Diego County',
    blurb:
      'HighTech Appliance Repair serves homeowners throughout La Mesa, helping resolve cooling failures, heating breakdowns, and mechanical malfunctions in common household appliances.',
    localInfo:
      'Known as the "Jewel of the Hills," La Mesa sits inland east of San Diego. Its elevated terrain and scenic hills experience hotter summer days than the coast, putting sustained thermal strain on refrigeration compressors, start relays, and condenser coils.',
    neighborhoods: [
      'The Village',
      'Mount Helix',
      'Grossmont',
      'Lake Murray',
      'Rolando Knoll',
      'Windsor Hills',
    ],
    zipCodes: ['91941', '91942', '91943', '91944'],
    climateContext:
      'Warm, arid inland summers with trapped canyon heat. Higher ambient temperatures require refrigerators and freezers to run longer cooling cycles to maintain food-safe temperatures.',
    waterProfile:
      'Helix Water District supply with elevated mineral hardness that can create lime scale build-up in water dispensers, ice machines, and washer fill valves.',
    housingType:
      'Established mid-century ranch homes, historic Village properties, and custom hillside homes on Mount Helix with a mix of vintage and modern appliances.',
    serviceRadiusNotes:
      'Rapid East County service dispatch covering the I-8 and SR-125 junctions with stocked service vans.',
    faqs: [
      {
        q: 'Do you service Mount Helix and the Grossmont area in La Mesa?',
        a: 'Yes, our service vehicles travel throughout Mount Helix, Grossmont, Lake Murray, and the historic Village of La Mesa.',
      },
      {
        q: 'Can hot La Mesa summers cause refrigerator failures?',
        a: 'Yes. High ambient indoor temperatures force condenser fans and compressors to operate constantly. Dirty coils during heatwaves frequently trigger thermal shutdowns.',
      },
    ],
    metaTitle: 'Appliance Repair La Mesa, CA | HighTech Appliance Repair',
    metaDescription:
      'Dependable appliance repair in La Mesa CA. Troubleshooting refrigerators, ovens, washers, and dryers across The Village, Mount Helix, and Grossmont. Call (913) 585-8044.',
  },
  {
    slug: 'el-cajon-ca',
    name: 'El Cajon',
    county: 'San Diego County',
    blurb:
      'HighTech Appliance Repair provides experienced appliance troubleshooting across El Cajon and the surrounding valley. When intense inland summer temperatures put your appliances under stress, our technicians respond quickly.',
    localInfo:
      'El Cajon sits in a distinct valley basin that traps heat, creating summer temperatures often 10 to 15 degrees higher than coastal San Diego. This environmental factor makes cooling maintenance for refrigerators and freezers particularly vital.',
    neighborhoods: [
      'Bostonia',
      'Fletcher Hills',
      'Granite Hills',
      'Singing Hills',
      'Rancho San Diego',
      'Winter Gardens',
    ],
    zipCodes: ['92019', '92020', '92021', '92022'],
    climateContext:
      'Extreme summer heat waves frequently exceeding 100°F. High thermal stress on refrigeration start relays, condenser fan motors, and compressor overload protectors.',
    waterProfile:
      'Padre Dam and Helix Water District distribution featuring significant mineral content that requires regular descaling of laundry and dishwasher water pathways.',
    housingType:
      'Spacious valley residential properties, established ranch homes, and multi-family communities with heavy daily laundry and refrigeration loads.',
    serviceRadiusNotes:
      'Full valley mobile coverage along the I-8 and SR-67 corridors with critical replacement parts stocked on board.',
    faqs: [
      {
        q: 'My freezer is thawing during an El Cajon heatwave. What should I do?',
        a: 'Keep the freezer doors shut to preserve cold air and call us immediately. We prioritize cooling failures to prevent food loss.',
      },
      {
        q: 'Do you service Fletcher Hills and Granite Hills in El Cajon?',
        a: 'Yes. We provide complete service across Fletcher Hills, Granite Hills, Bostonia, and Rancho San Diego.',
      },
    ],
    metaTitle: 'Appliance Repair El Cajon, CA | HighTech Appliance Repair',
    metaDescription:
      'Expert appliance repair in El Cajon CA. Fast same-day service for refrigerators, freezers, dryers, and ovens across Fletcher Hills and Bostonia. Call (913) 585-8044.',
  },
  {
    slug: 'santee-ca',
    name: 'Santee',
    county: 'San Diego County',
    blurb:
      'HighTech Appliance Repair helps Santee families keep their home appliances operating at peak efficiency. From noisy laundry machines to warm refrigerators, our team delivers transparent quotes and professional repairs.',
    localInfo:
      'Santee is an inland East County city along the San Diego River. With a strong family-oriented suburban character and warm climate, household appliances here see continuous, heavy usage.',
    neighborhoods: [
      'Carlton Hills',
      'Carlton Oaks',
      'Weston',
      'River Park',
      'Sky Ranch',
      'Mast Park',
    ],
    zipCodes: ['92071', '92072'],
    climateContext:
      'Inland river valley microclimate with sustained dry summer heat. Refrigerators run longer cooling cycles and dryers require clear outdoor exhaust venting to prevent overheating.',
    waterProfile:
      'Padre Dam Municipal Water District; mineral deposits frequent in ice maker solenoid valves and dishwasher heating elements over time.',
    housingType:
      'Suburban family subdivisions, golf-course adjacent homes in Carlton Oaks, and contemporary developments in Weston.',
    serviceRadiusNotes:
      'Active technician routes along SR-52 and SR-125 providing convenient scheduling for busy East County households.',
    faqs: [
      {
        q: 'Do you service Carlton Hills and the newer Weston community in Santee?',
        a: 'Yes, our service coverage includes Carlton Hills, Carlton Oaks, Weston, Sky Ranch, and all Santee residential neighborhoods.',
      },
      {
        q: 'Can you repair a washer that shakes violently during spin cycles in Santee?',
        a: 'Yes. Worn shock absorbers, damaged balance rings, or broken suspension springs are common repairs we resolve quickly.',
      },
    ],
    metaTitle: 'Appliance Repair Santee, CA | HighTech Appliance Repair',
    metaDescription:
      'Professional appliance repair in Santee CA. Fast fixes for washers, dryers, refrigerators, and dishwashers across Carlton Hills and River Walk. Call (913) 585-8044.',
  },
  {
    slug: 'poway-ca',
    name: 'Poway',
    county: 'San Diego County',
    blurb:
      'HighTech Appliance Repair delivers specialized appliance repair services throughout Poway. We understand the performance requirements of large residential properties and luxury built-in appliance configurations.',
    localInfo:
      'Known as the "City in the Country," Poway features expansive custom homes, equestrian properties, and upscale estates. Kitchens here frequently showcase high-end built-in refrigerators and commercial-style cooking ranges.',
    neighborhoods: [
      'Old Poway',
      'Green Valley',
      'High Valley',
      'Bridlewood',
      'Valle Verde',
      'The Heritage',
    ],
    zipCodes: ['92064', '92074'],
    climateContext:
      'Hot inland summer temperatures combined with significant day-to-night temperature swings. Thermal expansion can affect door gaskets and rubber water seals.',
    waterProfile:
      'City of Poway water system; mineral sediment requires periodic intake filter cleansing on ice makers and high-efficiency washing machines.',
    housingType:
      'Custom single-family estates and executive homes featuring premium built-in appliances including Sub-Zero, Wolf, Thermador, and Viking.',
    serviceRadiusNotes:
      'North County inland technician routes operating via Poway Road and Espola Road with specialized tooling for luxury brands.',
    faqs: [
      {
        q: 'Do you work on luxury built-in refrigerators and double ovens in Poway?',
        a: 'Yes. We have specialized expertise in Sub-Zero, Thermador, Viking, Wolf, and GE Monogram built-in appliances.',
      },
      {
        q: 'Do you provide appliance repair in Green Valley and Bridlewood?',
        a: 'Yes. We service all Poway areas from Old Poway to Green Valley, High Valley, Bridlewood, and The Heritage.',
      },
    ],
    metaTitle: 'Appliance Repair Poway, CA | HighTech Appliance Repair',
    metaDescription:
      'Reliable appliance repair in Poway CA. Certified service for built-in refrigerators, double ovens, cooktops, and washers across Green Valley and High Valley. Call (913) 585-8044.',
  },
  {
    slug: 'national-city-ca',
    name: 'National City',
    county: 'San Diego County',
    blurb:
      'HighTech Appliance Repair provides responsive, cost-effective appliance repair services in National City. Whether dealing with a leaking washer or an unignited stove burner, our technicians deliver honest evaluations.',
    localInfo:
      'National City lies directly south of downtown San Diego along San Diego Bay. As one of the oldest cities in the region, it features a mix of historic bungalows, vibrant urban neighborhoods, and multi-family apartments.',
    neighborhoods: [
      'Old Town National City',
      'Lincoln Acres',
      'Las Palmas',
      'El Toyon',
      'Kimball',
      'Central Commercial',
    ],
    zipCodes: ['91950', '91951'],
    climateContext:
      'Coastal bay proximity results in morning marine fog and elevated ambient humidity. Moisture exposure can accelerate electrical terminal corrosion and surface oxidation on older appliance panels.',
    waterProfile:
      'Sweetwater Authority water system; moderate hardness with sediment accumulation requiring periodic checkups on water inlet screens.',
    housingType:
      'Historic South Bay neighborhoods, classic California bungalows, and multi-family residential complexes requiring versatile, affordable repairs.',
    serviceRadiusNotes:
      'Regular mobile dispatch along the I-5 and I-805 corridors ensuring prompt morning and afternoon appointments.',
    faqs: [
      {
        q: 'Do you provide appliance repair for rental properties in National City?',
        a: 'Yes. We work closely with landlords, property managers, and homeowners in National City for fast turnaround repairs.',
      },
      {
        q: 'Can you repair a gas stove burner that refuses to ignite?',
        a: 'Yes. Clogged ignition ports, wet spark electrodes, or faulty spark modules are diagnosed and repaired on-site.',
      },
    ],
    metaTitle: 'Appliance Repair National City, CA | HighTech Appliance Repair',
    metaDescription:
      'Prompt appliance repair in National City CA. Trusted troubleshooting for refrigerators, stoves, washers, and dryers across Lincoln Acres and Old Town. Call (913) 585-8044.',
  },
  {
    slug: 'la-jolla-ca',
    name: 'La Jolla',
    county: 'San Diego County',
    blurb:
      'HighTech Appliance Repair delivers white-glove appliance repair service throughout La Jolla. We specialize in precision diagnostics for premium residential kitchens and coastal estates.',
    localInfo:
      'La Jolla is an affluent coastal community known for rugged coastline, sea breezes, and architectural residences. Direct exposure to ocean air creates distinct environmental challenges for appliances, including salt-induced coil corrosion.',
    neighborhoods: [
      'The Village',
      'La Jolla Shores',
      'Bird Rock',
      'Windansea',
      'Muirlands',
      'La Jolla Farms',
      'Torrey Pines',
    ],
    zipCodes: ['92037', '92038'],
    climateContext:
      'Direct marine exposure with constant ocean air and dense fog. Airborne salt can cause accelerated galvanic corrosion on copper cooling lines, electrical terminals, and stainless steel hardware.',
    waterProfile:
      'City of San Diego municipal supply; coastal humidity combined with dissolved mineral solids demands premium water filtration and descaling care.',
    housingType:
      'World-class oceanfront villas, architectural modern estates, and luxury condominiums featuring high-end integrated refrigeration and cooking suites.',
    serviceRadiusNotes:
      'Discreet, highly trained mobile technicians with clean protective floor runners and specialized tooling for delicate custom cabinetry.',
    faqs: [
      {
        q: 'Do you specialize in luxury brands like Sub-Zero and Miele in La Jolla?',
        a: 'Yes. Our technicians are experienced with built-in Sub-Zero refrigeration, Miele dishwashers, Thermador ranges, and Viking cooking units.',
      },
      {
        q: 'How does coastal salt air affect appliances in La Jolla?',
        a: 'Salt-laden marine air accelerates corrosion on condenser coils and electrical connectors, and can cause door gaskets to harden prematurely.',
      },
    ],
    metaTitle: 'Appliance Repair La Jolla, CA | HighTech Appliance Repair',
    metaDescription:
      'Premier appliance repair in La Jolla CA. Expert technicians for luxury built-in refrigerators, wine coolers, dishwashers, and ovens across Bird Rock and The Village. Call (913) 585-8044.',
  },
  {
    slug: 'escondido-ca',
    name: 'Escondido',
    county: 'San Diego County',
    blurb:
      'HighTech Appliance Repair provides dependable, full-service household appliance repairs in Escondido. We help North County inland homeowners keep their refrigerators cold, their dryers hot, and their dishwashers clean.',
    localInfo:
      'Escondido is an inland North County hub nestled in a picturesque valley surrounded by citrus groves and hills. Hot summer temperatures and hard mineral water make appliance maintenance essential for home comfort.',
    neighborhoods: [
      'Historic Downtown',
      'Felicita',
      'Hidden Meadows',
      'Eureka Springs',
      'Country Club',
      'East Grove',
    ],
    zipCodes: ['92025', '92026', '92027', '92029', '92030', '92033'],
    climateContext:
      'Inland valley microclimate with high summer temperatures and sharp day-to-night temperature changes. Intense daytime heat creates peak cooling loads for sealed refrigeration systems.',
    waterProfile:
      'Escondido Municipal & Rincon del Diablo Water District; hard water conditions that frequently precipitate calcium scaling on heating elements and solenoid plungers.',
    housingType:
      'Historic citrus homesteads, expansive hillside properties, and modern suburban family subdivisions requiring versatile multi-brand expertise.',
    serviceRadiusNotes:
      'Covering North County inland routes along I-15 and SR-78 with fully stocked parts inventories for rapid turnaround.',
    faqs: [
      {
        q: 'Do you service Hidden Meadows and Felicita in Escondido?',
        a: 'Yes, our service trucks travel throughout Escondido, including Hidden Meadows, Felicita, Eureka Springs, and the Country Club neighborhood.',
      },
      {
        q: 'Can hard water in Escondido damage my dishwasher or washing machine?',
        a: 'Yes. Calcium deposits frequently restrict water inlet valves and coat heating elements, causing cloudy glassware and slow filling cycles.',
      },
    ],
    metaTitle: 'Appliance Repair Escondido, CA | HighTech Appliance Repair',
    metaDescription:
      'Trusted appliance repair in Escondido CA. Fast repairs for refrigerators, freezers, washers, and dryers across Felicita, Hidden Meadows, and Downtown. Call (913) 585-8044.',
  },
  {
    slug: 'encinitas-ca',
    name: 'Encinitas',
    county: 'San Diego County',
    blurb:
      'HighTech Appliance Repair helps Encinitas coastal and inland households keep their appliances running smoothly. From coastal moisture troubleshooting to quiet dishwasher repairs, our technicians are ready.',
    localInfo:
      'Encinitas is a vibrant coastal community in North County spanning famous surf beaches like Swami’s up into the equestrian community of Olivenhain. Appliances here experience coastal salt air on the west and inland warmth in the east.',
    neighborhoods: [
      'Old Encinitas',
      'Leucadia',
      'Cardiff-by-the-Sea',
      'Olivenhain',
      'Encinitas Highlands',
    ],
    zipCodes: ['92024'],
    climateContext:
      'Coastal North County oceanfront climate where sea mist and morning humidity can cause door seal sweating, hinge oxidation, and moisture buildup behind electronic control panels.',
    waterProfile:
      'San Dieguito Water District & Olivenhain Municipal Water District; moderate mineral content requiring occasional valve and spray arm clearing.',
    housingType:
      'Mix of custom beach cottages in Leucadia, modern coastal estates in Cardiff, and sprawling equestrian properties in Olivenhain with premium appliances.',
    serviceRadiusNotes:
      'Coastal North County technician routes covering Highway 101, El Camino Real, and Manchester Avenue for prompt service.',
    faqs: [
      {
        q: 'Do you service Cardiff-by-the-Sea and Leucadia in Encinitas?',
        a: 'Yes. We cover all Encinitas communities including Cardiff, Leucadia, Old Encinitas, and Olivenhain.',
      },
      {
        q: 'Why does my refrigerator door seal sweat in Encinitas?',
        a: 'High coastal humidity can cause condensation along door gaskets if the internal door heater loop is failing or the gasket seal has minor air gaps.',
      },
    ],
    metaTitle: 'Appliance Repair Encinitas, CA | HighTech Appliance Repair',
    metaDescription:
      'Expert appliance repair in Encinitas CA. Precision service for refrigerators, dishwashers, and washers across Leucadia, Cardiff, and Olivenhain. Call (913) 585-8044.',
  },
];

export const heroImage =
  'https://images.pexels.com/photos/38264265/pexels-photo-38264265.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
export const aboutImage =
  'https://images.pexels.com/photos/6870326/pexels-photo-6870326.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
export const sanDiegoImage =
  'https://images.pexels.com/photos/35120557/pexels-photo-35120557.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
export function getLocation(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}

export function getServicesRelated(slug: string): Service[] {
  return services.filter((s) => s.slug !== slug).slice(0, 4);
}

export function serviceLocationPath(serviceSlug: string, locationSlug: string) {
  return `/${serviceSlug}-${locationSlug}`;
}

export function allServiceLocationPaths() {
  const paths: { serviceSlug: string; locationSlug: string; path: string }[] =
    [];
  for (const s of services) {
    for (const l of locations) {
      paths.push({
        serviceSlug: s.slug,
        locationSlug: l.slug,
        path: serviceLocationPath(s.slug, l.slug),
      });
    }
  }
  return paths;
}

// SEO & Cannibalization Prevention Helpers
export function getServiceLocationMeta(service: Service, location: Location) {
  const isSanDiego = location.slug === 'san-diego-ca';
  
  if (isSanDiego) {
    return {
      title: `${service.name} San Diego, CA | Same-Day Appliance Service`,
      description: `Need ${service.name.toLowerCase()} in San Diego, CA? Get professional help for ${service.name.toLowerCase()}s that are not cooling, leaking, or making unusual noises. Call today to schedule service.`,
      h1: `Professional ${service.name} in San Diego, CA`,
      primaryKeyword: `${service.name} San Diego`,
      tagline: `San Diego's Trusted ${service.synonyms[0] || service.name} Specialists`,
    };
  }

  const primarySynonym = service.synonyms[0] || 'Appliance Repair';
  const secondarySynonym = service.synonyms[1] || 'Technician';

  return {
    title: `${service.name} ${location.name}, CA | Same-Day Appliance Service`,
    description: `Need ${service.name.toLowerCase()} in ${location.name}, CA? Get professional help for ${service.name.toLowerCase()}s that are not cooling, leaking, or making unusual noises. Call today to schedule service.`,
    h1: `Professional ${service.name} in ${location.name}, CA`,
    primaryKeyword: `${service.name} ${location.name}`,
    tagline: `Trusted ${primarySynonym} & Certified ${secondarySynonym} in ${location.name}, CA`,
  };
}

export function getServiceLocationKeywords(service: Service, location: Location): string[] {
  const primarySyn = service.synonyms[0] || 'Repair';
  const secondarySyn = service.synonyms[1] || 'Technician';
  const symptomPhrases = (service.bookingKeywords || []).slice(2, 4).map(
    (kw) => `${kw} ${location.name}`
  );

  return [
    `${service.name} ${location.name}`,
    `${service.name} in ${location.name} CA`,
    `${primarySyn} ${location.name}`,
    `${secondarySyn} ${location.name}`,
    ...symptomPhrases,
    `Same day ${service.name.toLowerCase()} ${location.name}`,
    `Emergency ${service.name.toLowerCase()} ${location.name}`,
  ];
}

export function getLocalApplianceInsight(service: Service, location: Location): {
  headline: string;
  environmentalChallenge: string;
  localRemedy: string;
} {
  const isCooling =
    service.slug === 'refrigerator-repair' ||
    service.slug === 'freezer-repair' ||
    service.slug === 'ice-maker-repair';
  const isWater =
    service.slug === 'washer-repair' ||
    service.slug === 'dishwasher-repair';
  const isThermalCooking =
    service.slug === 'dryer-repair' ||
    service.slug === 'oven-repair' ||
    service.slug === 'stove-and-range-repair' ||
    service.slug === 'microwave-repair';

  const isCoastal =
    location.slug === 'la-jolla-ca' ||
    location.slug === 'encinitas-ca' ||
    location.slug === 'national-city-ca' ||
    location.slug === 'san-diego-ca';

  if (isCooling) {
    if (isCoastal) {
      return {
        headline: `Coastal Moisture & Salt Fog Impact on ${service.name} in ${location.name}`,
        environmentalChallenge: `In ${location.name}'s coastal marine environment, airborne salt spray and persistent morning fog can settle onto outdoor intake vents and copper refrigeration lines. This accelerates galvanic corrosion on delicate condenser fins and causes magnetic door seals to collect condensation and develop mildew.`,
        localRemedy: `Our ${location.name} technicians clean condenser coils with specialized non-corrosive solvents, lubricate and align door gaskets, and inspect sealed system tubing to prevent moisture-induced refrigerant leaks.`,
      };
    } else {
      return {
        headline: `Inland Heat Stress on ${service.name} in ${location.name}`,
        environmentalChallenge: `During ${location.name}'s hot inland summers, high ambient room and garage temperatures force refrigeration compressors to cycle continuously. If condenser coils are even slightly coated in household dust, head pressure climbs, frequently tripping the thermal overload protector or burning out start relays.`,
        localRemedy: `Our local diagnostic checkup includes testing compressor running amperage, inspecting the condenser fan motor RPM, and ensuring at least 2 inches of rear ventilation clearance to safeguard your refrigeration unit during valley heat waves.`,
      };
    }
  }

  if (isWater) {
    return {
      headline: `Water Mineral Hardness & Drainage in ${location.name}`,
      environmentalChallenge: `${location.name}'s municipal water profile contains dissolved calcium and magnesium minerals (${location.waterProfile.split(';')[0]}). Over time, this mineral scale accumulates inside solenoid water inlet valves, coats heating elements, and restricts dishwasher spray arm micro-orifices and washer pump impellers.`,
      localRemedy: `We clear mineral sediment from fine intake screens, descale internal pressure sensors, and inspect drain pump check valves to restore proper water flow and leak-free cycles across ${location.name} homes.`,
    };
  }

  if (isThermalCooking) {
    if (isCoastal) {
      return {
        headline: `Moisture & Ignition Performance in ${location.name}`,
        environmentalChallenge: `In coastal ${location.name}, elevated humidity levels can affect spark igniter electrodes on gas ranges and corrode thermal limiter terminal connections on dryers and ovens, resulting in continuous burner clicking or premature element cycling.`,
        localRemedy: `Our technicians inspect spark module grounding, clean electrode ignition ports, and verify electrical contact resistance to ensure immediate heating and safe operation.`,
      };
    } else {
      return {
        headline: `Thermal Cycling & Ventilation in ${location.name}`,
        environmentalChallenge: `Inland valley temperatures in ${location.name} create higher ambient temperatures inside laundry rooms and kitchens. Dryers and ovens running in warm ambient conditions experience higher cabinet temperatures, which can cause thermal safety cut-off fuses to open if exhaust ducting has even minor lint resistance.`,
        localRemedy: `We measure operating temperatures with infrared thermometers, calibrate electronic thermostat sensors, and verify exhaust backpressure to prevent recurring thermal shutdowns.`,
      };
    }
  }

  return {
    headline: `Local Appliance Diagnostics for ${location.name} Residences`,
    environmentalChallenge: `${location.name} households experience unique operating conditions shaped by ${location.climateContext.toLowerCase()} These factors, combined with ${location.housingType.toLowerCase()}, require specialized multi-brand diagnostic expertise.`,
    localRemedy: `HighTech Appliance Repair provides tailored electrical, mechanical, and thermal troubleshooting designed specifically for ${location.name} homeowners, ensuring transparent quotes and reliable long-term performance.`,
  };
}

export type CompletedRepair = {
  id: string;
  serviceSlug: string;
  locationSlug: string;
  title: string;
  appliance: string;
  brand: string;
  neighborhood: string;
  issue: string;
  diagnosis: string;
  solution: string;
  turnaround: string;
  warranty: string;
};

export const completedRepairs: CompletedRepair[] = [
  {
    id: 'rep-1',
    serviceSlug: 'refrigerator-repair',
    locationSlug: 'san-diego-ca',
    title: 'French-Door Cooling Recovery & Drain Line Flush',
    appliance: 'French Door Refrigerator',
    brand: 'Whirlpool',
    neighborhood: 'North Park, San Diego',
    issue: 'Fresh food compartment warm (52°F); water pooling under vegetable crisper drawers.',
    diagnosis: 'Defrost drain trough frozen shut causing water backup; failing inverter compressor start relay.',
    solution: 'Thawed and heat-flushed drain tube; installed OEM start relay and calibrated thermistor sensor.',
    turnaround: '1.5 Hours',
    warranty: '90-Day Parts & Labor',
  },
  {
    id: 'rep-2',
    serviceSlug: 'refrigerator-repair',
    locationSlug: 'la-jolla-ca',
    title: 'Built-in Dual Compressor Diagnostics & Evaporator Service',
    appliance: 'Built-in 42" Refrigerator',
    brand: 'Sub-Zero',
    neighborhood: 'Bird Rock, La Jolla',
    issue: 'Temperature fluctuation alarm buzzing; evaporator fan motor running hot.',
    diagnosis: 'Coastal marine salt dust insulating condenser coils; thermistor resistance drift.',
    solution: 'Descaled and cleared condenser airflow with non-corrosive vacuum; installed new OEM thermistors.',
    turnaround: '2.0 Hours',
    warranty: '90-Day Parts & Labor',
  },
  {
    id: 'rep-3',
    serviceSlug: 'refrigerator-repair',
    locationSlug: 'chula-vista-ca',
    title: 'Ice Maker Assembly & Water Valve Replacement',
    appliance: 'French Door Refrigerator',
    brand: 'Samsung',
    neighborhood: 'Eastlake, Chula Vista',
    issue: 'Ice maker stopped harvesting cubes; water leaking behind freezer kickplate.',
    diagnosis: 'Defective ice maker drive motor gear and weeping dual-solenoid water intake valve.',
    solution: 'Installed upgraded DA97 ice maker harvest unit and new dual-solenoid water valve assembly.',
    turnaround: '1.0 Hour',
    warranty: '90-Day Parts & Labor',
  },
  {
    id: 'rep-4',
    serviceSlug: 'washer-repair',
    locationSlug: 'el-cajon-ca',
    title: 'Direct-Drive Drain Pump & Stator Sensor Replacement',
    appliance: 'Front-Load Washing Machine',
    brand: 'LG',
    neighborhood: 'Fletcher Hills, El Cajon',
    issue: 'Washer stopping mid-cycle with OE error code; standing water remaining in drum.',
    diagnosis: 'Burnt drain pump motor winding and debris blockage in coin trap filter.',
    solution: 'Flushed pump housing; installed heavy-duty OEM drain pump assembly and tested high-speed spin.',
    turnaround: '1.0 Hour',
    warranty: '90-Day Parts & Labor',
  },
  {
    id: 'rep-5',
    serviceSlug: 'dryer-repair',
    locationSlug: 'la-mesa-ca',
    title: 'Gas Dryer Glow-Bar Igniter & Thermal Fuse Repair',
    appliance: 'Gas Clothes Dryer',
    brand: 'Maytag',
    neighborhood: 'The Village, La Mesa',
    issue: 'Dryer tumbling normally but blowing cold air without heating.',
    diagnosis: 'Worn glow-bar igniter failed amp-draw requirement for gas safety valve; open thermal fuse.',
    solution: 'Replaced silicon carbide igniter and high-limit thermal safety fuse; verified burner flame pattern.',
    turnaround: '1.0 Hour',
    warranty: '90-Day Parts & Labor',
  },
  {
    id: 'rep-6',
    serviceSlug: 'dishwasher-repair',
    locationSlug: 'encinitas-ca',
    title: 'Circulation Wash Motor & Drainage Valve Service',
    appliance: 'Built-in Dishwasher',
    brand: 'Bosch 800 Series',
    neighborhood: 'Cardiff-by-the-Sea, Encinitas',
    issue: 'E24 drain error code; glasses emerging with cloudy residue.',
    diagnosis: 'Calcium hard-water mineral buildup inside drain impeller and failed non-return check valve.',
    solution: 'Cleared mineral scale; replaced check valve and sanitized circulation pump water paths.',
    turnaround: '1.25 Hours',
    warranty: '90-Day Parts & Labor',
  },
  {
    id: 'rep-7',
    serviceSlug: 'oven-repair',
    locationSlug: 'poway-ca',
    title: 'Wall Oven Bake Element & Temperature Sensor Calibration',
    appliance: 'Double Wall Oven',
    brand: 'GE Profile',
    neighborhood: 'Green Valley, Poway',
    issue: 'Oven undercooking roasts; actual temperature 45°F lower than digital thermostat setting.',
    diagnosis: 'Weakened lower bake element showing high electrical resistance; out-of-spec RTD sensor.',
    solution: 'Installed OEM concealed bake element and fresh RTD temperature probe; calibrated digital control.',
    turnaround: '1.5 Hours',
    warranty: '90-Day Parts & Labor',
  },
  {
    id: 'rep-8',
    serviceSlug: 'freezer-repair',
    locationSlug: 'escondido-ca',
    title: 'Upright Freezer Defrost Heater & Thermostat Service',
    appliance: 'Frost-Free Upright Freezer',
    brand: 'Frigidaire',
    neighborhood: 'Felicita, Escondido',
    issue: 'Heavy frost accumulation on back wall; food in upper shelves softening.',
    diagnosis: 'Open bi-metal defrost thermostat and failed defrost heating element.',
    solution: 'Replaced defrost heater assembly and bi-metal cutout; manually cycled defrost timer.',
    turnaround: '1.25 Hours',
    warranty: '90-Day Parts & Labor',
  },
  {
    id: 'rep-9',
    serviceSlug: 'stove-and-range-repair',
    locationSlug: 'santee-ca',
    title: 'Gas Range Spark Module & Burner Electrode Repair',
    appliance: '5-Burner Gas Range',
    brand: 'KitchenAid',
    neighborhood: 'Carlton Hills, Santee',
    issue: 'Power burner clicking endlessly without catching flame.',
    diagnosis: 'Corroded spark switch harness and clogged gas burner orifice port.',
    solution: 'Cleaned brass orifice; installed new spark switch harness and aligned electrode gap.',
    turnaround: '1.0 Hour',
    warranty: '90-Day Parts & Labor',
  },
  {
    id: 'rep-10',
    serviceSlug: 'microwave-repair',
    locationSlug: 'national-city-ca',
    title: 'Over-The-Range Magnetron & Interlock Switch Service',
    appliance: 'Over-The-Range Microwave',
    brand: 'GE Profile',
    neighborhood: 'Old Town, National City',
    issue: 'Microwave counting down but not heating; humming noise.',
    diagnosis: 'Shorted high-voltage diode and degraded magnetron tube.',
    solution: 'Discharged high-voltage capacitor; installed OEM magnetron and high-voltage diode.',
    turnaround: '1.0 Hour',
    warranty: '90-Day Parts & Labor',
  },
  {
    id: 'rep-11',
    serviceSlug: 'ice-maker-repair',
    locationSlug: 'san-diego-ca',
    title: 'Under-Counter Clear Ice Machine Circulation Pump Repair',
    appliance: 'Under-Counter Clear Ice Machine',
    brand: 'Scotsman',
    neighborhood: 'Downtown San Diego',
    issue: 'Hollow, malformed cubes; water backing up in collection trough.',
    diagnosis: 'Lime scale restricted water grid distribution and failing circulation pump.',
    solution: 'Descaled grid with food-grade nickel-safe solution; replaced circulation pump.',
    turnaround: '1.5 Hours',
    warranty: '90-Day Parts & Labor',
  },
  {
    id: 'rep-12',
    serviceSlug: 'general-appliance-troubleshooting',
    locationSlug: 'san-diego-ca',
    title: 'Kitchen Suite Electrical Circuit Diagnostics',
    appliance: 'Multi-Appliance Suite',
    brand: 'Bosch & Whirlpool',
    neighborhood: 'Clairemont, San Diego',
    issue: 'Intermittent circuit breaker tripping when dishwasher and microwave run simultaneously.',
    diagnosis: 'Loose neutral wire at appliance terminal block creating high electrical resistance.',
    solution: 'Re-terminated junction box connections, tested voltage drop under load, and verified amperage.',
    turnaround: '1.0 Hour',
    warranty: '90-Day Parts & Labor',
  },
];

export function getCompletedRepairFor(serviceSlug: string, locationSlug?: string): CompletedRepair {
  if (locationSlug) {
    const exact = completedRepairs.find(
      (r) => r.serviceSlug === serviceSlug && r.locationSlug === locationSlug
    );
    if (exact) return exact;
  }
  const matchService = completedRepairs.find((r) => r.serviceSlug === serviceSlug);
  if (matchService) return matchService;
  return completedRepairs[0];
}
