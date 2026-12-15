export interface CoursePackage {
  id: string;
  title: string;
  category: "car" | "bike" | "refresher" | "license";
  badge?: string;
  popular?: boolean;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  sessions: string;
  vehicle: string;
  timing: string;
  inclusions: string[];
  /** Set to true when owner provides confirmed exact rupee price */
  priceConfirmed: boolean;
  price?: number;
  priceDisplay?: string;
}

export interface AdditionalService {
  id: string;
  title: string;
  shortDescription: string;
  details: string[];
  ctaLabel: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageUrl: string;
  aspect: "landscape" | "portrait" | "square";
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export const SITE_CONFIG = {
  name: "Sridhar Motor Driving School",
  legalName: "Sridhar Motor Driving School",
  shortName: "SMDS",
  tagline: "Learn to Drive. Build Confidence for Every Journey.",
  description:
    "Professional driving lessons, two-wheeler licence assistance, and RTO licence assistance across Bengaluru — Austin Town and Koramangala branches. Patient 1-on-1 instruction focused on defensive driving and real-world urban navigation.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sridhardrivingschool.in",
  location: {
    streetAddress: "Austin Town, Neelasandra Main Road",
    neighborhood: "Austin Town",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560047",
    country: "India",
    fullAddress: "Austin Town, Neelasandra, Bengaluru, Karnataka 560047, India",
    landmark: "Near Austin Town Ground / Neelasandra Post",
    branches: [
      {
        name: "Austin Town Branch",
        neighborhood: "Austin Town",
        streetAddress: "Austin Town, Neelasandra Main Road",
        city: "Bengaluru",
        state: "Karnataka",
        postalCode: "560047",
        landmark: "Near Austin Town Ground / Neelasandra Post",
        areas: "Victoria Layout, Richmond Town, Shanthi Nagar, Ulsoor, and central Bengaluru",
        geo: { latitude: 12.9615, longitude: 77.6163 },
      },
      {
        name: "Koramangala Branch",
        neighborhood: "Koramangala",
        streetAddress: "Koramangala, Bengaluru",
        city: "Bengaluru",
        state: "Karnataka",
        postalCode: "560034",
        landmark: "Near Koramangala Club Road",
        areas: "HSR Layout, BTM Layout, Indiranagar, Sarjapur Road, and East Bengaluru",
        geo: { latitude: 12.9352, longitude: 77.6245 },
      },
    ],
    geo: {
      latitude: 12.9615,
      longitude: 77.6163,
    },
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Austin+Town+Bengaluru+Karnataka+560047",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Austin%20Town%20Bengaluru%20Karnataka%20560047&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  contact: {
    phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || "+91 73959 07950",
    phoneClean: "917395907950",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917395907950",
    email: process.env.OWNER_EMAIL || "info@sridhardrivingschool.in",
    workingHours: {
      weekdays: "6:00 AM – 7:30 PM",
      saturdays: "6:00 AM – 7:30 PM",
      sundays: "7:00 AM – 1:00 PM",
      summary: "Monday – Saturday: 6:00 AM – 7:30 PM | Sunday: 7:00 AM – 1:00 PM",
    },
  },
  whatsappPrefill: {
    general:
      "Hello Sridhar Motor Driving School, I would like to enquire about driving training and courses at your Bengaluru branch.",
    course: (courseName: string) =>
      `Hello Sridhar Motor Driving School, I am interested in enquiring about the "${courseName}" at your Bengaluru branch. Please share the batch timings and details.`,
    enquirySummary: (name: string, course: string, phone: string) =>
      `Hello Sridhar Motor Driving School, my name is ${name} (Phone: ${phone}). I submitted an enquiry for "${course}" through your website and would like to confirm batch availability.`,
  },
  announcement: {
    enabled: false,
    message: "New batches starting this week at our Austin Town & Koramangala branches. Morning & evening slots available.",
    ctaText: "Enquire Now",
    ctaLink: "#enquiry",
  },
  trustPillars: [
    {
      title: "1-on-1 Dedicated Guidance",
      description:
        "Every session is strictly one student per instructor. You receive focused, patient corrections without sharing behind-the-wheel time.",
      icon: "UserCheck",
    },
    {
      title: "Dual-Control Safety Fleet",
      description:
        "Training cars equipped with government-standard instructor dual brake and clutch controls for complete peace of mind while learning.",
      icon: "ShieldCheck",
    },
    {
      title: "Bengaluru Road Mastery",
      description:
        "Practical training covering bumper-to-bumper traffic, roundabout navigation, reverse parking, signal discipline, and tight alley navigation.",
      icon: "Compass",
    },
    {
      title: "RTO Licence Assistance",
      description:
        "Step-by-step guidance for learner licence (LLR) and permanent driving licence (DL) application, documentation, and RTO test-track drill.",
      icon: "FileCheck2",
    },
  ],
  courses: [
    {
      id: "four-wheeler-comprehensive",
      title: "Complete Car Driving Course (4-Wheeler)",
      category: "car",
      badge: "Most Popular",
      popular: true,
      shortDescription:
        "Designed for complete beginners. Master clutch-brake control, steering balance, gear shifts, parking techniques, and Bengaluru city traffic.",
      fullDescription:
        "Our flagship training program takes you from zero driving knowledge to a safe, independent motorist. Learn vehicle mechanics, dashboard warning lights, clutch balancing without engine stall, reverse parking, incline starts, and defensive driving.",
      duration: "15 to 20 Days",
      sessions: "Daily 1-Hour Practical Sessions",
      vehicle: "Dual-Control Hatchback / Sedan",
      timing: "Flexible slots (6:00 AM – 7:30 PM)",
      inclusions: [
        "1-on-1 instructor guidance in dual-control vehicle",
        "Clutch control, biting-point mastery & gear changes",
        "Reverse, parallel, and angle parking training",
        "Steep incline & hill start practice",
        "Peak-hour city traffic & junction navigation",
        "RTO driving test route orientation",
      ],
      priceConfirmed: false,
      priceDisplay: "Enquire for Fee Details",
    },
    {
      id: "refresher-confidence-course",
      title: "Confidence & Refresher Driving Course",
      category: "refresher",
      badge: "For Licence Holders",
      popular: false,
      shortDescription:
        "Have a driving licence but feel hesitant in Bangalore traffic? Rebuild your road confidence, master tight lane clearance, and navigate city junctions smoothly.",
      fullDescription:
        "A focused refresher tailored for individuals who already hold a driving licence but haven't driven regularly. We customise each session around your specific pain points—night driving, peak-hour bottlenecks, hill starts, or parallel parking in tight spaces.",
      duration: "7 to 10 Days",
      sessions: "Customised 1-Hour Practical Sessions",
      vehicle: "School Car or Own Vehicle Training Option",
      timing: "Morning or Evening Peak Slots",
      inclusions: [
        "Personalised assessment of current driving comfort",
        "Intensive peak-hour traffic practice (MG Road / Indiranagar / Koramangala roads)",
        "Overcoming hesitation and fear of stalling",
        "Tight U-turns, lane discipline, and mirror calibration",
        "Night driving practice session",
        "Optional transition to your personal car with instructor guidance",
      ],
      priceConfirmed: false,
      priceDisplay: "Enquire for Fee Details",
    },
    {
      id: "two-wheeler-license-assistance",
      title: "Two-Wheeler Licence Assistance (Scooter & Motorcycle)",
      category: "bike",
      badge: "RTO Guidance",
      popular: false,
      shortDescription:
        "End-to-end RTO licence process support for two-wheelers—Learner Licence (LLR) documentation, test-slot booking, and RTO riding-test preparation for scooters and motorcycles.",
      fullDescription:
        "Most riders pick up two-wheeler skills through everyday practice, but the paperwork and RTO test can be confusing. We help you navigate the full licence journey—from Learner Licence (LLR) application and document preparation to booking your riding-test slot and understanding the RTO two-wheeler test-track requirements—so you can apply with confidence and clarity.",
      duration: "Consultation + Test Prep",
      sessions: "RTO Process Guidance & Mock Test Runs",
      vehicle: "Your Own Scooter or Motorcycle",
      timing: "Aligned with RTO Slot Booking",
      inclusions: [
        "Learner Licence (LLR) application & document checklist",
        "Road signs and two-wheeler traffic rules briefing",
        "Sarathi Parivahan portal test-slot booking support",
        "RTO two-wheeler test-track layout ('8' and figure-8) orientation",
        "Pre-test vehicle check and documentation review",
        "Note: Final licences are granted solely by Karnataka RTO",
      ],
      priceConfirmed: false,
      priceDisplay: "Enquire for Fee Details",
    },
    {
      id: "license-consultation-assistance",
      title: "RTO Licence Assistance & Test Preparation",
      category: "license",
      badge: "Advisory & Guidance",
      popular: false,
      shortDescription:
        "Complete RTO guidance for Learner Licence (LLR) and Permanent Driving Licence (DL) test-track preparation and official procedural consultation.",
      fullDescription:
        "We guide candidates through official Karnataka Transport Department procedures. Includes document checklist assistance, Sarathi portal slot booking support, and thorough mock test runs replicating official RTO track layouts ('H' track and '8' track).",
      duration: "Consultation + Mock Test",
      sessions: "Full RTO Track Simulation Session",
      vehicle: "RTO-Compliant Training Vehicle",
      timing: "Synchronised with RTO slot booking",
      inclusions: [
        "LLR application guidance & required documentation review",
        "Road signs and mandatory traffic rules briefing",
        "Sarathi Parivahan portal appointment scheduling support",
        "Pre-test vehicle check and trial runs on 'H' and '8' track simulations",
        "RTO inspector evaluation criteria explanation",
        "Note: Final driving licences are granted solely by Karnataka RTO",
      ],
      priceConfirmed: false,
      priceDisplay: "Enquire for Fee Details",
    },
  ] as CoursePackage[],
  additionalServices: [
    {
      id: "personal-car-familiarisation",
      title: "Own-Car Familiarisation & Handover Practice",
      shortDescription:
        "Transition smoothly from our training car to your personal vehicle. Our instructor accompanies you to calibrate clutch feel, car dimensions, and home parking entry.",
      details: [
        "Vehicle dimension awareness (bonnet and boot perception)",
        "Home gate and apartment basement ramp parking drills",
        "Clutch bite and accelerator feel adjustments for your specific model",
      ],
      ctaLabel: "Enquire About Own-Car Practice",
    },
    {
      id: "city-junction-drill",
      title: "City Junction & Roundabout Navigation Drills",
      shortDescription:
        "Focused practice for busy city intersections, roundabout entries and exits, signal discipline, and confident lane changes in dense Bengaluru traffic.",
      details: [
        "Roundabout entry, circulation, and exit etiquette",
        "Correct use of indicators, blind spot head checks, and mirror adjustments",
        "Tight junction clearance and pedestrian-aware stopping",
      ],
      ctaLabel: "Enquire About Junction Drills",
    },
    {
      id: "night-rain-driving",
      title: "Night-Time & Wet-Weather Driving Drills",
      shortDescription:
        "Techniques for handling glare from oncoming high beams, wet asphalt braking distances, defogging windshields, and navigating dimly lit roads.",
      details: [
        "Headlight beam switching (low vs high beam etiquette)",
        "Windshield defogger and wiper speed management",
        "Hazard identification in low visibility",
      ],
      ctaLabel: "Enquire About Night Sessions",
    },
    {
      id: "rto-endorsement-consultation",
      title: "Licence Renewal & Endorsement Consultation",
      shortDescription:
        "Guidance for address change, commercial badge endorsement, expired licence renewal, or international driving permit (IDP) process support.",
      details: [
        "Clarification on applicable Karnataka RTO rules and paperwork",
        "Medical certificate Form 1-A guidance for senior motorists",
        "Procedural assistance for name/address updates on Parivahan",
      ],
      ctaLabel: "Enquire About Licence Services",
    },
  ] as AdditionalService[],
  gallery: [
    {
      id: "g1",
      title: "Modern Training Car Fleet",
      category: "Fleet & Safety",
      caption: "Dual-control training cars maintained to strict safety standards for city learning.",
      imageUrl: "/Fleet.webp",
      aspect: "landscape",
    },
    {
      id: "g2",
      title: "Steering & Dashboard Mastery",
      category: "Instruction",
      caption: "Step-by-step orientation of automotive controls, mirror calibration, and pedal sensitivity.",
      imageUrl: "/Dashboard.webp",
      aspect: "landscape",
    },
    {
      id: "g3",
      title: "City Traffic Navigation Practice",
      category: "Real Driving",
      caption: "Real-world experience navigating urban intersections, roundabouts, and busy streets.",
      imageUrl: "/Navigation.webp",
      aspect: "landscape",
    },
    {
      id: "g4",
      title: "1-on-1 Patient Coaching",
      category: "Guidance",
      caption: "Dedicated, supportive instructor guidance to help students build natural road confidence.",
      imageUrl: "/Training.webp",
      aspect: "portrait",
    },
    {
      id: "g5",
      title: "Reverse & Parallel Parking Drills",
      category: "Skills",
      caption: "Clear marker techniques to master parking in tight residential and commercial slots.",
      imageUrl: "/Reverse.webp",
      aspect: "landscape",
    },
    {
      id: "g6",
      title: "Our Training Car",
      category: "Fleet & Safety",
      caption: "Well-maintained dual-control training car with patient instructors, ready for safe, confident learning.",
      imageUrl: "/WhiteCar.webp",
      aspect: "landscape",
    },
  ] as GalleryItem[],
  faqs: [
    {
      question: "What driving courses do you offer at Sridhar Motor Driving School?",
      answer:
        "We offer comprehensive 4-wheeler (car) training for complete beginners, refresher and confidence-building courses for existing licence holders, two-wheeler licence process guidance for scooters and motorcycles, and RTO driving test preparation and guidance — available at both our Austin Town and Koramangala branches.",
      category: "Courses",
    },
    {
      question: "How do I enquire about course fees and batch timings?",
      answer:
        "You can send an enquiry using our website form below, call us directly at our Bengaluru contact number, or click the 'Enquire on WhatsApp' button. We will promptly share the current batch openings, slot timings, and detailed fee structure based on your specific vehicle and training requirements.",
      category: "Fees & Enrolment",
    },
    {
      question: "How long does the complete car driving course take?",
      answer:
        "Our standard beginner 4-wheeler course typically spans 15 to 20 days with daily 1-hour practical behind-the-wheel sessions. Weekend-only batches and customised refresher schedules are also available upon request.",
      category: "Schedule",
    },
    {
      question: "What are your training hours during the week?",
      answer:
        "We operate flexible batches to accommodate college students, working professionals, and homemakers. Our morning slots run from 6:00 AM to 10:00 AM, and afternoon/evening slots run from 3:30 PM to 7:30 PM, Monday through Saturday. Sunday morning sessions are available from 7:00 AM to 1:00 PM.",
      category: "Schedule",
    },
    {
      question: "Do you provide assistance with the RTO Driving Licence process?",
      answer:
        "Yes. We guide you through the Karnataka Transport Department (Sarathi Parivahan) portal requirements, document verification for Learner Licence (LLR) and Permanent Driving Licence (DL), and conduct thorough mock drills for the official RTO track driving test. Please note that the final grant of any licence is decided solely by the Motor Vehicle Inspectors at the competent Regional Transport Office.",
      category: "Licence & RTO",
    },
    {
      question: "Will I learn in a dual-control safety vehicle?",
      answer:
        "Yes. All our training cars are fitted with RTO-approved dual-control safety pedal systems (instructor brake and clutch), ensuring complete protection and safety during your learning phase on public roads.",
      category: "Safety",
    },
    {
      question: "Where are you located in Bengaluru?",
      answer:
        "We serve learners from two convenient branches — Austin Town and Koramangala. Our Austin Town centre (Neelasandra) is easily accessible from Victoria Layout, Richmond Town, Shanthi Nagar, Ulsoor, and central Bengaluru. Our Koramangala centre serves HSR Layout, BTM Layout, Indiranagar, Sarjapur Road, and East Bengaluru. Visit the location section for addresses and map directions.",
      category: "Location",
    },
    {
      question: "Can I practice in my own car after completing basic training?",
      answer:
        "Yes. We offer an 'Own-Car Familiarisation' module where an experienced instructor accompanies you in your personal car to help you get used to its dimensions, clutch sensitivity, and parking in your building basement or street.",
      category: "Courses",
    },
  ] as FaqItem[],
};
