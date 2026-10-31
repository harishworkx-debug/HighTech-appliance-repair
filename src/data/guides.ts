export type Guide = {
  slug: string;
  title: string;
  targetKeyword: string;
  excerpt: string;
  readTime: string;
  date: string;
  category: string;
  relatedServiceSlug: string;
  metaTitle: string;
  metaDescription: string;
  sections: {
    heading: string;
    content: string[];
    checklist?: string[];
  }[];
};

export const guides: Guide[] = [
  {
    slug: 'why-is-my-refrigerator-not-cooling',
    title: 'Why Is My Refrigerator Not Cooling? 6 Common Causes & Fixes',
    targetKeyword: 'refrigerator not cooling',
    excerpt:
      'If your refrigerator is running warm or food is spoiling, discover the 6 most common mechanical and airflow faults behind cooling failures and when to call a technician.',
    readTime: '6 min read',
    date: '2026-10-31',
    category: 'Refrigeration',
    relatedServiceSlug: 'refrigerator-repair',
    metaTitle: 'Why Is My Refrigerator Not Cooling? Causes & Fixes | HighTech Repair',
    metaDescription:
      'Is your refrigerator not cooling? Learn the 6 most common causes including dirty coils, failed fan motors, and start relays, plus DIY checks vs. professional repairs.',
    sections: [
      {
        heading: '1. Dirty or Dust-Coated Condenser Coils',
        content: [
          'Condenser coils dissipate the heat extracted from inside your refrigerator. Over 6 to 12 months, pet hair, dust, and kitchen grease collect on these coils, severely impeding heat transfer.',
          'When coils cannot shed heat, the compressor runs continuously, head pressure spikes, and the fresh food compartment warms up above 40°F.',
        ],
        checklist: [
          'Unplug the refrigerator and locate coils underneath or behind the unit.',
          'Use a dedicated coil cleaning brush and vacuum attachment to dislodge debris.',
          'Ensure at least 2 inches of rear clearance for proper convective airflow.',
        ],
      },
      {
        heading: '2. Failed Evaporator Fan Motor',
        content: [
          'The evaporator fan draws air across the cold evaporator coils in the freezer and circulates chilled air into the refrigerator compartment.',
          'If you hear groaning or chirping sounds from the freezer, or if the freezer is freezing but the fresh food section is warm, the fan motor or blade has likely failed.',
        ],
      },
      {
        heading: '3. Malfunctioning Defrost System (Frozen Coils)',
        content: [
          'Modern frost-free refrigerators cycle a defrost heater every 8 to 12 hours. If the defrost timer, bi-metal thermostat, or heating element fails, dense frost accumulates across the evaporator fins.',
          'Eventually, the frost turns to a solid block of ice, choking off airflow entirely.',
        ],
      },
      {
        heading: '4. Faulty Compressor Start Relay or Capacitor',
        content: [
          'If your refrigerator is completely silent or emits an intermittent clicking noise every few minutes from the rear bottom, the compressor start relay has likely overheated and failed.',
          'When the start relay fails, the compressor cannot turn over, stopping the refrigeration cycle completely.',
        ],
      },
      {
        heading: 'When to Call a Professional Appliance Technician',
        content: [
          'While vacuuming condenser coils is a simple homeowner maintenance task, diagnosing sealed-system refrigerant leaks, testing compressor winding resistance, and replacing electronic inverter control boards require certified technician instruments.',
        ],
      },
    ],
  },
  {
    slug: 'refrigerator-leaking-water',
    title: 'Refrigerator Leaking Water: Causes and Solutions',
    targetKeyword: 'refrigerator leaking water',
    excerpt:
      'Puddles inside crisper drawers or water pooling on your kitchen floor? Learn the step-by-step causes of refrigerator water leaks and how to resolve them.',
    readTime: '5 min read',
    date: '2026-10-31',
    category: 'Refrigeration',
    relatedServiceSlug: 'refrigerator-repair',
    metaTitle: 'Refrigerator Leaking Water: Causes & Fixes | HighTech Repair',
    metaDescription:
      'Got water leaking from your refrigerator? Discover how to fix clogged defrost drains, cracked drain pans, and leaking ice maker water inlet valves.',
    sections: [
      {
        heading: '1. Clogged or Frozen Defrost Drain Line',
        content: [
          'By far the most common cause of refrigerator leaks: during normal defrost cycles, melted frost drains into a small funnel at the bottom of the freezer compartment.',
          'If food particles, ice crystals, or mineral scale clog this drain tube, meltwater backs up, freezes into a sheet on the freezer floor, and eventually overflows into the crisper drawers or onto the kitchen floor.',
        ],
      },
      {
        heading: '2. Leaking Water Inlet Valve or Supply Line',
        content: [
          'Refrigerators with ice makers and door water dispensers have pressurized 1/4" water lines connected to a dual-solenoid valve behind the lower rear access panel.',
          'Over time, plastic compression fittings can crack, or solenoid seals can develop slow drips that run under the refrigerator onto your floorboards.',
        ],
      },
      {
        heading: '3. Cracked or Misaligned Drain Condensation Pan',
        content: [
          'Beneath the refrigerator sits a plastic drain pan where defrost water naturally evaporates from the warmth of the compressor. If this pan is cracked or shifted, water drips directly onto your flooring.',
        ],
      },
    ],
  },
  {
    slug: 'refrigerator-repair-cost-san-diego',
    title: 'How Much Does Refrigerator Repair Cost in San Diego? (2026 Pricing Guide)',
    targetKeyword: 'refrigerator repair cost San Diego',
    excerpt:
      'Transparent breakdown of refrigerator repair costs in San Diego County: diagnostic fees, common part replacement prices, and repair vs replace benchmarks.',
    readTime: '7 min read',
    date: '2026-10-31',
    category: 'Pricing Guide',
    relatedServiceSlug: 'refrigerator-repair',
    metaTitle: 'Refrigerator Repair Cost San Diego (2026 Guide) | HighTech Appliance',
    metaDescription:
      'Wondering how much refrigerator repair costs in San Diego, CA? See average prices for fan motors, start relays, defrost systems, and compressor repairs.',
    sections: [
      {
        heading: 'Average Refrigerator Repair Costs in San Diego',
        content: [
          'In San Diego County, most common residential refrigerator repairs typically range between $150 and $450, depending on the component failed and unit configuration.',
          'HighTech Appliance Repair utilizes upfront flat-rate pricing. When you approve the repair, your diagnostic service fee is 100% waived into the completed job cost.',
        ],
      },
      {
        heading: 'Cost Breakdown by Common Repair Job',
        content: [
          '• Compressor Start Relay / Capacitor: $150 – $240',
          '• Evaporator or Condenser Fan Motor: $180 – $320',
          '• Defrost Heater / Thermostat System: $200 – $350',
          '• Ice Maker Assembly Replacement: $220 – $380',
          '• Water Inlet Dual-Solenoid Valve: $175 – $280',
          '• Main Electronic Control Board: $260 – $480',
          '• Sealed System / Inverter Compressor: $650 – $1,200+',
        ],
      },
      {
        heading: 'The 50% Rule: When to Repair vs. When to Replace',
        content: [
          'If your refrigerator is under 8 years old and the repair quote is less than 50% of the replacement cost of a comparable new unit, repairing is virtually always the economically wise decision.',
        ],
      },
    ],
  },
  {
    slug: 'why-is-my-washing-machine-not-spinning',
    title: 'Why Is My Washing Machine Not Spinning? Troubleshooting & Fixes',
    targetKeyword: 'washer not spinning',
    excerpt:
      'Clothes coming out dripping wet? Discover why front-load and top-load washers stop spinning and what mechanical parts need inspection.',
    readTime: '5 min read',
    date: '2026-10-31',
    category: 'Laundry',
    relatedServiceSlug: 'washer-repair',
    metaTitle: 'Why Is My Washing Machine Not Spinning? Causes & Fixes | HighTech Repair',
    metaDescription:
      'Washer not spinning clothes dry? Troubleshoot failed lid switches, drain pump clogs, worn direct-drive motors, and unbalanced drum sensors.',
    sections: [
      {
        heading: '1. Drain Pump Obstruction or Failure',
        content: [
          'Modern washing machines will not initiate high-speed spin until water is completely evacuated from the drum. If a coin, hairpin, or debris clogs the drain pump or coin trap, the washer halts before the spin cycle.',
        ],
      },
      {
        heading: '2. Failed Door Lock Switch or Lid Latch',
        content: [
          'For user safety, front-load and top-load washers verify that the door is firmly locked before activating high-speed spin. If the door lock actuator switch fails electrically, spin cycle is prohibited.',
        ],
      },
      {
        heading: '3. Worn Drive Belt or Direct-Drive Motor Coupling',
        content: [
          'On belt-driven models, a stretched or snapped belt prevents motor torque from rotating the tub. On direct-drive units, a cracked motor coupler or failed rotor position sensor causes motor stalling.',
        ],
      },
    ],
  },
  {
    slug: 'dryer-not-heating',
    title: 'Dryer Not Heating? Common Reasons for Gas & Electric Dryers',
    targetKeyword: 'dryer not heating',
    excerpt:
      'Dryer drum turning but clothes stay cold and damp? Compare the failure causes between electric heating elements and gas dryer igniters.',
    readTime: '6 min read',
    date: '2026-10-31',
    category: 'Laundry',
    relatedServiceSlug: 'dryer-repair',
    metaTitle: 'Dryer Not Heating? Common Reasons for Gas & Electric | HighTech Repair',
    metaDescription:
      'Dryer turning but not producing heat? Discover the most common causes: burned heating elements, blown thermal fuses, bad igniters, and clogged vents.',
    sections: [
      {
        heading: '1. Blown Thermal Safety Fuse',
        content: [
          'The thermal fuse is a critical fire-prevention safety device. If exhaust vent ductwork is restricted with lint buildup, internal cabinet temperatures climb until the thermal fuse opens, cutting power to the heating element or burner.',
        ],
      },
      {
        heading: '2. Burned-Out Electric Heating Element',
        content: [
          'Electric dryers rely on coiled nichrome resistance wire that glows red-hot under 240V power. Over years of thermal cycling, the wire breaks, causing the drum to tumble with zero heat.',
        ],
      },
      {
        heading: '3. Weakened Gas Glow-Bar Igniter or Solenoid Coils',
        content: [
          'On gas dryers, a silicon carbide igniter must draw 3.2 to 3.6 amps to trigger the gas valve. When the igniter weakens, it glows orange without opening the safety valve, leaving clothes cold.',
        ],
      },
    ],
  },
  {
    slug: 'dishwasher-not-draining-water',
    title: 'Dishwasher Not Draining Water: Step-by-Step Fixes for Homeowners',
    targetKeyword: 'dishwasher not draining',
    excerpt:
      'Standing dirty water pooling in the bottom of your dishwasher? Follow this step-by-step checklist to clear clogs and test the drain pump.',
    readTime: '5 min read',
    date: '2026-10-31',
    category: 'Kitchen',
    relatedServiceSlug: 'dishwasher-repair',
    metaTitle: 'Dishwasher Not Draining Water: Step-by-Step Fixes | HighTech Repair',
    metaDescription:
      'Standing dirty water in your dishwasher? Learn how to clear clogged sump filters, inspect garbage disposal knockouts, and test drain pump impellers.',
    sections: [
      {
        heading: '1. Clogged Sump Filter Basket',
        content: [
          'Food debris, lemon seeds, and broken glassware collect in the cylindrical filter at the base of your dishwasher tub. Twist and lift the filter to rinse away grease under hot running water.',
        ],
      },
      {
        heading: '2. Garbage Disposal Knockout Plug',
        content: [
          'If you recently replaced your kitchen sink garbage disposal, the plastic knockout plug inside the disposal dishwasher inlet nipple must be punched out. If left intact, the dishwasher cannot pump out water.',
        ],
      },
      {
        heading: '3. Jammed Check Valve or Failed Drain Pump',
        content: [
          'A rubber flapper check valve prevents dirty wastewater from returning to the tub. If debris wedges it open, or if the drain pump impeller motor is burnt out, standing water remains after cycle completion.',
        ],
      },
    ],
  },
  {
    slug: 'oven-not-heating-properly',
    title: 'Oven Not Heating Properly: Gas & Electric Diagnosis Guide',
    targetKeyword: 'oven not heating',
    excerpt:
      'Uneven baking, long preheat times, or an oven that stays lukewarm? Diagnose failed bake elements, weak gas igniters, and temperature sensor drift.',
    readTime: '5 min read',
    date: '2026-10-31',
    category: 'Cooking',
    relatedServiceSlug: 'oven-repair',
    metaTitle: 'Oven Not Heating Properly: Gas & Electric Diagnosis | HighTech Repair',
    metaDescription:
      'Oven not heating up or baking unevenly? Learn how to troubleshoot broken bake elements, weak gas igniters, and out-of-spec RTD temperature sensors.',
    sections: [
      {
        heading: '1. Burned Bake Heating Element (Electric Ovens)',
        content: [
          'Look closely at the lower heating element. If you see blistering, cracking, discoloration, or an absence of red glow during preheat, the element has burned out.',
        ],
      },
      {
        heading: '2. Weak Gas Glow-Bar Igniter (Gas Ovens)',
        content: [
          'Gas ovens utilize a glow bar igniter. When it ages, it takes longer and longer to reach the resistance threshold required to open the bi-metal gas safety valve, resulting in 30-40 minute preheat times.',
        ],
      },
      {
        heading: '3. Temperature Sensor Probe Out of Calibration',
        content: [
          'The RTD sensor probe inside the oven cavity regulates temperature. If its electrical resistance drifts away from the standard 1,080 ohms at room temperature, the control board cycles heat off prematurely.',
        ],
      },
    ],
  },
  {
    slug: 'refrigerator-repair-or-replace',
    title: 'Is It Worth Repairing an Old Refrigerator? (Decision Checklist)',
    targetKeyword: 'refrigerator repair or replace',
    excerpt:
      'Facing an expensive refrigerator repair? Review the appliance age, failure type, replacement delivery lead times, and financial payback before deciding.',
    readTime: '6 min read',
    date: '2026-10-31',
    category: 'Buying Advice',
    relatedServiceSlug: 'refrigerator-repair',
    metaTitle: 'Is It Worth Repairing an Old Refrigerator? | HighTech Repair Guide',
    metaDescription:
      'Should you repair or replace your refrigerator? Follow our technician guide: age benchmarks, common repair costs vs replacement prices, and luxury built-in factors.',
    sections: [
      {
        heading: '1. The Age Benchmark: Expected Lifespan',
        content: [
          'Most modern freestanding refrigerators have an expected operational lifespan of 10 to 14 years. Premium built-in models (such as Sub-Zero, Viking, and Thermador) are engineered for 20+ years of continuous service with periodic component servicing.',
        ],
      },
      {
        heading: '2. Type of Failure: Minor Part vs. Sealed System',
        content: [
          'Components like fan motors, start relays, defrost heaters, door gaskets, and ice maker valves are affordable to replace and restore like-new performance.',
          'Conversely, if a 12-year-old budget refrigerator has an internal cabinet refrigerant leak inside foam insulation, replacement is usually indicated.',
        ],
      },
    ],
  },
  {
    slug: 'how-often-should-you-clean-refrigerator-coils',
    title: 'How Often Should You Clean Refrigerator Coils? (And How to Do It)',
    targetKeyword: 'clean refrigerator coils',
    excerpt:
      'Cleaning your refrigerator condenser coils reduces electrical energy consumption by up to 25% and doubles compressor life. Here is the technician recommended routine.',
    readTime: '4 min read',
    date: '2026-10-31',
    category: 'Maintenance',
    relatedServiceSlug: 'refrigerator-repair',
    metaTitle: 'How Often Should You Clean Refrigerator Coils? | HighTech Maintenance',
    metaDescription:
      'Learn how often to clean refrigerator condenser coils (every 6 to 12 months) and step-by-step instructions to prevent costly compressor failure.',
    sections: [
      {
        heading: 'Why Condenser Coil Cleaning Matters',
        content: [
          'Dust and pet dander act as a thermal blanket over condenser tubing, preventing the refrigerant from cooling. This forces the compressor to run twice as long, drastically increasing your monthly electricity bill and shortening compressor lifespan.',
        ],
      },
      {
        heading: 'Recommended Cleaning Frequency',
        content: [
          '• Homes without pets: Clean once every 12 months.',
          '• Homes with shedding dogs or cats: Clean every 6 months.',
          '• Units in dusty garages or hot inland microclimates (El Cajon, Escondido): Clean every 4 to 6 months.',
        ],
      },
    ],
  },
  {
    slug: 'refrigerator-making-loud-noise',
    title: 'Refrigerator Making Loud Noise: What Those Sounds Mean',
    targetKeyword: 'refrigerator making noise',
    excerpt:
      'Clicking, buzzing, vibrating, or rattling sounds coming from your fridge? Identify the source before major component breakdown occurs.',
    readTime: '5 min read',
    date: '2026-10-31',
    category: 'Refrigeration',
    relatedServiceSlug: 'refrigerator-repair',
    metaTitle: 'Refrigerator Making Loud Noise: Diagnosing Sounds | HighTech Repair',
    metaDescription:
      'Refrigerator humming, clicking, or rattling? Decode your refrigerator noises and learn which sounds point to fan motors, start relays, or compressors.',
    sections: [
      {
        heading: '1. Repetitive Clicking Every 2 to 3 Minutes',
        content: [
          'If your refrigerator clicks and then hums faintly for 5 seconds before shutting off, the compressor start relay is failing or the compressor motor is seized.',
        ],
      },
      {
        heading: '2. High-Pitched Chirping or Squealing from Freezer',
        content: [
          'A chirping, whirring, or groaning sound from inside the freezer compartment that stops when you open the door points directly to a failing evaporator fan motor bearing.',
        ],
      },
      {
        heading: '3. Vibrating or Rattling from Bottom Rear',
        content: [
          'A vibrating hum often stems from the condenser fan hitting stray wires, or a loose defrost drip pan vibrating against metal refrigerator tubing.',
        ],
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

