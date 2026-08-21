export interface ApplianceService {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  shortDescription: string;
  description: string;
  commonProblems: string[];
  features: string[];
  image: string;
}

export const INITIAL_SERVICES: ApplianceService[] = [
  {
    id: "refrigerator",
    name: "Refrigerator",
    slug: "refrigerator",
    iconName: "Refrigerator",
    shortDescription: "Expert single-door, double-door, and side-by-side fridge repair at your doorstep.",
    description: "Your refrigerator is the heart of your kitchen. We specialize in fast, reliable doorstep repair for all major refrigerator cooling issues, compressor faults, thermostat problems, and gas leakage.",
    commonProblems: [
      "Refrigerator not cooling properly",
      "Compressor making unusual loud noise",
      "Water leakage inside or under fridge",
      "Excess frost formation in freezer",
      "Fridge light not working or power failure",
      "Gas refill & leak repair needed"
    ],
    features: [
      "Doorstep diagnosis and repair",
      "Only 100% genuine spare parts used",
      "Gas charging and compressor repair",
      "Same-day quick turnaround"
    ],
    image: "/images/refrigerator.svg"
  },
  {
    id: "washing-machine",
    name: "Washing Machine",
    slug: "washing-machine",
    iconName: "WashingMachine",
    shortDescription: "Prompt repair for front-load, top-load, and semi-automatic washing machines.",
    description: "Tired of clothes not spinning or water overflow? We offer complete repair services for all types of washing machines including front load, top load, and semi-automatic models.",
    commonProblems: [
      "Washing machine not spinning or vibrating excessively",
      "Water not draining out after cycle",
      "Drum not rotating during wash cycle",
      "Control board (PCB) display error codes",
      "Water leakage from bottom door seal",
      "Machine not powering on"
    ],
    features: [
      "Expert PCB circuit board repair",
      "Motor and belt replacement",
      "Drain pump clearing & replacement",
      "Door seal & bearing replacement"
    ],
    image: "/images/washing-machine.svg"
  },
  {
    id: "air-conditioner",
    name: "Air Conditioner",
    slug: "air-conditioner",
    iconName: "AirConditioner",
    shortDescription: "Complete AC servicing, gas filling, cooling issue fixes, and PCB repairs.",
    description: "Stay comfortable all year round with our professional split and window AC repair, deep jet foam cleaning, refrigerant gas topping, and electrical fault fixing.",
    commonProblems: [
      "AC blowing warm air instead of cold air",
      "Water dripping or leaking from indoor unit",
      "Unusual rattling or humming noise from outdoor unit",
      "AC turning off automatically after few minutes",
      "Foul odor coming from air vents",
      "Remote control sensor or PCB not responding"
    ],
    features: [
      "Deep pressure jet foam cleaning",
      "R32 / R410 / R22 gas refilling & leak fixing",
      "Capacitor & fan motor replacement",
      "PCB repair and installation support"
    ],
    image: "/images/air-conditioner.svg"
  },
  {
    id: "microwave",
    name: "Microwave Oven",
    slug: "microwave",
    iconName: "Microwave",
    shortDescription: "Fast fixes for heating failures, spark issues, turntable stops, and touchpad faults.",
    description: "Don't let a faulty microwave disrupt your kitchen routine. We repair solo, grill, and convection microwave ovens safely and efficiently.",
    commonProblems: [
      "Microwave runs but food remains cold",
      "Sparks or burning smell inside microwave cavity",
      "Glass turntable plate not spinning",
      "Touchpad buttons not responding",
      "Microwave trips house main fuse when started",
      "Door latch or interlock switch broken"
    ],
    features: [
      "Magnetron & high voltage transformer replacement",
      "Touch membrane panel repair",
      "Diode and fuse replacement",
      "Electrical safety inspection"
    ],
    image: "/images/microwave.svg"
  },
  {
    id: "led-tv",
    name: "LED TV",
    slug: "led-tv",
    iconName: "Tv",
    shortDescription: "Precision repair for screen backlight, sound-no-picture, power supply & motherboard.",
    description: "Professional LED, OLED, and Smart TV repair services. We fix backlight issues, display panel lines, sound faults, and power motherboard glitches.",
    commonProblems: [
      "Audio is working fine but black screen (backlight failure)",
      "Horizontal or vertical color lines on display screen",
      "TV red indicator light blinking but won't power on",
      "No sound output from TV speakers",
      "HDMI ports or Wi-Fi connectivity not working",
      "Screen flickering constantly"
    ],
    features: [
      "LED strip backlight replacement",
      "Motherboard and power board micro-soldering",
      "Panel bonded ribbon cable repair",
      "Display clarity restoration"
    ],
    image: "/images/led-tv.svg"
  },
  {
    id: "water-purifier",
    name: "Water Purifier",
    slug: "water-purifier",
    iconName: "Droplets",
    shortDescription: "RO, UV & UF purifier filter replacement, booster pump repair, and leak fixing.",
    description: "Ensure your family gets 100% clean drinking water with our expert RO water purifier filter changing, UV lamp replacement, and taste calibration service.",
    commonProblems: [
      "Water purifier taste has changed or foul smell",
      "Slow water flow or tank taking too long to fill",
      "Continuous water wastage from drain pipe",
      "Purifier auto-shutoff sensor failure causing overflow",
      "Loud vibrating noise from booster pump",
      "Water leakage from filter housings"
    ],
    features: [
      "High quality RO membrane replacement",
      "Sediment & pre-carbon filter refresh",
      "Booster pump & SMPS repair",
      "TDS calibration for safe drinking water"
    ],
    image: "/images/water-purifier.svg"
  },
  {
    id: "geyser",
    name: "Water Heater (Geyser)",
    slug: "geyser",
    iconName: "Flame",
    shortDescription: "Storage & instant geyser element replacement, thermostat repair, and de-scaling.",
    description: "Get hot water restored instantly. We repair electric and gas water heaters, fixing heating elements, thermostats, shock risks, and tank leaks.",
    commonProblems: [
      "Geyser not heating water at all",
      "Water taking extremely long to get hot",
      "Electric shock feeling on tap or geyser body",
      "Thermostat tripping house circuit breaker",
      "Water dripping from pressure valve or tank",
      "Bad burning smell when geyser turns on"
    ],
    features: [
      "Heavy duty heating element replacement",
      "Thermostat & safety cut-out replacement",
      "Deep tank descaling & cleaning",
      "Pressure safety valve inspection"
    ],
    image: "/images/geyser.svg"
  },
  {
    id: "chimney",
    name: "Kitchen Chimney",
    slug: "chimney",
    iconName: "Wind",
    shortDescription: "Deep filter cleaning, motor replacement, suction restoration & auto-clean repair.",
    description: "Keep your kitchen smoke and oil-free. We clean baffle filters, fix suction motors, repair touch/gesture controls, and clear grease buildup.",
    commonProblems: [
      "Chimney suction power has become very weak",
      "Motor making heavy humming or grinding noise",
      "Oil dripping heavily from filter tray onto stove",
      "Touch panel or motion gesture control not responding",
      "Auto-clean heating element not working",
      "Chimney light bulb blown"
    ],
    features: [
      "Deep degreasing and chemical filter washing",
      "Suction motor winding & replacement",
      "Duct pipe replacement & sealing",
      "Control panel circuit fixing"
    ],
    image: "/images/chimney.svg"
  },
  {
    id: "dishwasher",
    name: "Dishwasher",
    slug: "dishwasher",
    iconName: "Utensils",
    shortDescription: "Drainage fixes, spray arm unblocking, heating element & detergent dispenser repairs.",
    description: "Get sparkling clean dishes again. We diagnose and repair built-in and free-standing dishwashers for water heating, draining, and wash cycle errors.",
    commonProblems: [
      "Dishes coming out dirty or white residue left behind",
      "Water standing at bottom of dishwasher",
      "Spray arms not rotating during wash cycle",
      "Dishwasher door latch won't lock properly",
      "Error code displayed on screen (E09, E15, etc.)",
      "Leaking water onto kitchen floor"
    ],
    features: [
      "Circulation pump & drain pump clearing",
      "Heating element replacement",
      "Spray arm descaling",
      "Door latch & gasket seal replacement"
    ],
    image: "/images/dishwasher.svg"
  },
  {
    id: "mixer-grinder",
    name: "Mixer Grinder",
    slug: "mixer-grinder",
    iconName: "RotateCw",
    shortDescription: "Motor coupler replacement, blade sharpening, jar repair, and speed control fixes.",
    description: "Quick doorstep repair for mixer grinders and food processors. We fix broken couplers, burnt motors, loose blades, and speed rotary switches.",
    commonProblems: [
      "Mixer motor runs but jar blades not turning (broken coupler)",
      "Burning smell or sparks from motor housing",
      "Overload protector switch tripping repeatedly",
      "Rotary speed switch stuck or broken",
      "Jar leakage from bottom rubber gasket",
      "Excessive noise and vibration during grinding"
    ],
    features: [
      "Motor armature rewinding & replacement",
      "Original rubber/plastic coupler fitting",
      "Overload protector switch replacement",
      "Jar coupler and blade alignment"
    ],
    image: "/images/mixer-grinder.svg"
  }
];

export const BRANDS_LIST = [
  { name: "LG", category: "All Appliances" },
  { name: "Samsung", category: "All Appliances" },
  { name: "Whirlpool", category: "Fridge & Washing Machine" },
  { name: "IFB", category: "Washing Machine & Microwave" },
  { name: "Bosch", category: "Washing Machine & Dishwasher" },
  { name: "Godrej", category: "Fridge & AC" },
  { name: "Haier", category: "Fridge & AC" },
  { name: "Panasonic", category: "TV, AC & Microwave" },
  { name: "Voltas", category: "Air Conditioner & Commercial" },
  { name: "Blue Star", category: "AC & Water Coolers" }
];

export const REVIEWS_LIST = [
  {
    id: "1",
    customerName: "Rajesh Kumar",
    location: "Green Park",
    rating: 5,
    text: "Siddhi Electronics repaired my Double Door Samsung Fridge on the very same day I booked! The technician was polite, brought original spare parts, and explained the compressor issue clearly. Highly recommended!",
    applianceName: "Refrigerator Repair",
    verified: true,
    date: "2 days ago"
  },
  {
    id: "2",
    customerName: "Priya Sharma",
    location: "Downtown",
    rating: 5,
    text: "My IFB Front Load Washing Machine stopped spinning right before the weekend. Called Siddhi Electronics and he visited within 2 hours. Very clean work and honest communication.",
    applianceName: "Washing Machine Repair",
    verified: true,
    date: "1 week ago"
  },
  {
    id: "3",
    customerName: "Amit Patel",
    location: "North Sector",
    rating: 5,
    text: "Professional AC deep cleaning and gas filling service! Our split AC wasn't cooling at all due to gas leak. Repaired the leak and refilled gas. Super cool air now!",
    applianceName: "Air Conditioner Repair",
    verified: true,
    date: "2 weeks ago"
  },
  {
    id: "4",
    customerName: "Meena Sundaram",
    location: "West Suburbs",
    rating: 5,
    text: "Our Kent RO Water Purifier had a filter overflow problem. Quick service, genuine filter replacement, and very reasonable service charge. No hidden costs!",
    applianceName: "Water Purifier Repair",
    verified: true,
    date: "3 weeks ago"
  },
  {
    id: "5",
    customerName: "Vikram Malhotra",
    location: "Central City",
    rating: 5,
    text: "Fixed the backlight display error on our 55-inch LG Smart LED TV in under an hour. Saved us from buying a new expensive TV! Outstanding technical knowledge.",
    applianceName: "LED TV Repair",
    verified: true,
    date: "1 month ago"
  },
  {
    id: "6",
    customerName: "Sunita Roy",
    location: "Sunrise Enclave",
    rating: 5,
    text: "Our IFB Convection Microwave stopped heating food completely. The owner inspected the magnetron on-site and replaced it with a genuine part. Working like brand new again!",
    applianceName: "Microwave Oven Repair",
    verified: true,
    date: "1 month ago"
  }
];

export const FAQ_ITEMS = [
  {
    question: "How do I book an appliance repair service?",
    answer: "Booking is simple! Click on 'Book a Service' button anywhere on our website, select your appliance, enter your phone number and location, choose a preferred time slot, and submit. You can also call us directly or message us on WhatsApp."
  },
  {
    question: "Do you repair all major appliance brands?",
    answer: "Yes! We service all leading brands including LG, Samsung, Whirlpool, IFB, Bosch, Godrej, Haier, Panasonic, Voltas, Blue Star, Kent, Faber, and more."
  },
  {
    question: "How quickly will you contact me after I book?",
    answer: "We usually call you back within 15 to 30 minutes of receiving your booking request to confirm your exact location and schedule the visit."
  },
  {
    question: "Do you use genuine spare parts for repairs?",
    answer: "Absolutely. We only use 100% original and manufacturer-recommended spare parts to ensure long-lasting appliance health and safety."
  },
  {
    question: "Is doorstep repair available in my area?",
    answer: "Yes, we provide 100% doorstep repairs across all major neighborhoods and surrounding sectors. You don't need to transport your heavy appliance anywhere."
  },
  {
    question: "What if the same problem happens again after repair?",
    answer: "We offer a peace-of-mind service warranty on our repairs and replaced spare parts. If any issue reoccurs within the warranty period, we fix it at zero extra charge."
  }
];

export const BUSINESS_INFO = {
  name: "Siddhi Electronics & Appliance Repair",
  owner: "Direct Owner Service",
  phone: "+91 98765 43210",
  formattedPhone: "+919876543210",
  whatsapp: "+919876543210",
  email: "support@siddhielectronics.com",
  businessHours: "Monday - Sunday: 8:00 AM - 9:00 PM",
  serviceAreas: [
    "Downtown",
    "North Sector",
    "West Suburbs",
    "Central City",
    "Green Park",
    "Sunrise Enclave",
    "Royal Gardens",
    "Tech Park Zone"
  ]
};
