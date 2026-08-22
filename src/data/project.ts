// Central project data. Edit RATE_PER_SQFT to change all pricing on the site.
export const RATE_PER_SQFT = 2799;

export const site = {
  name: "Mahalakshmi Nagar",
  tagline: "CMDA & RERA Approved Residential Villa Plots",
  location: "Nathambedu, Thiruninravur, Thiruvallur District",
  developer: "Mahalakshmi Enterprises",
  since: 1999,
  phone: "+919962619121",
  whatsapp: "919962619121",
  email: "sales@sathyaeliteproperties.com",
  address:
    "Mahalakshmi Nagar, Nathamedu Village (Pakkam-B as per Patta), Thiruvallur Taluk, Thiruvallur District, Tamil Nadu",
};

export const highlights = [
  { label: "Phase 1", value: "48 plots + 3 commercial", note: "52,839 sqft" },
  { label: "Phase 2", value: "70 plots", note: "59,960 sqft" },
  { label: "Approvals", value: "CMDA & RERA", note: "Clear title" },
  { label: "Experience", value: "25 years", note: "3000+ customers" },
];

export const amenities = [
  "Black top road",
  "CCTV camera",
  "LED street light",
  "EB line",
  "9 feet compound walls",
  "Large entrance arch",
  "Large entrance gate",
  "Storm water drains",
  "Plot boundary stones",
  "Paver block pedestrian area",
  "Landscaping",
  "Turf (commercial space)",
  "Supermarket (commercial space)",
  "Gym (commercial space)",
];

export const nearby = [
  "200 m from bus stop",
  "5 min – Jaya Engineering College",
  "6 min – Jaya Higher Secondary School",
  "7 min – Jaya College of Arts & Science",
  "6 min – Railway station",
  "11 min – Chennai Outer Ring Road",
  "10 min – Nimilicheri Railway Station",
  "13 min – Tidel Park, Pattabiram",
  "15 min – Hindu College",
  "18 min – Avadi",
  "22 min – Poonamallee",
  "30 min – Ambattur",
];

export const bankers = ["LIC HFL", "SBI", "HDFC Bank", "Indian Overseas Bank", "Tata Capital", "PNB", "Jana Bank"];

// Plot number -> area in sqft (from the approved layout schedule)
export const phase1Areas: Record<string, number> = {
  "1": 925, "2": 935, "3": 930, "4": 930, "5": 930, "6": 930, "7": 933, "8": 933, "9": 935, "10": 940,
  "11": 943, "12": 946, "13": 840, "14": 840, "15": 868, "16": 800, "17": 800, "18": 800, "19": 800, "20": 800,
  "21": 800, "22": 800, "23": 800, "24": 800, "25": 800, "26": 840, "27": 840, "28": 869, "29": 1038, "30": 800,
  "31": 800, "32": 800, "33": 800, "34": 800, "35": 800, "36": 800, "37": 800, "38": 800, "39": 800, "40": 800,
  "41": 803, "42": 904, "43": 875, "44": 855, "45": 835, "46": 815, "47": 795, "48": 1239,
  "COMMERCIAL-1": 3749, "COMMERCIAL-2": 3876, "COMMERCIAL-3": 3954,
};

export const phase2Areas: Record<string, number> = {
  "1": 1063, "2": 903, "3": 869, "4": 844, "5": 815, "6": 784, "7": 789, "8": 789, "9": 789, "10": 789,
  "11": 789, "12": 786, "13": 786, "14": 789, "15": 789, "16": 789, "17": 789, "18": 807, "19": 933, "20": 902,
  "21": 874, "22": 846, "23": 839, "24": 697, "25": 817, "26": 822, "27": 830, "28": 839, "29": 902, "30": 728,
  "31": 782, "32": 793, "33": 806, "34": 816, "35": 822, "36": 966, "37": 934, "38": 906, "39": 875, "40": 847,
  "41": 937, "42": 1077, "43": 919, "44": 924, "45": 927, "46": 932, "47": 894, "48": 913, "49": 840, "50": 840,
  "51": 840, "52": 840, "53": 990, "54": 990, "55": 840, "56": 840, "57": 840, "58": 840, "59": 975, "60": 940,
  "61": 890, "62": 968, "63": 1049, "64": 840, "65": 884, "66": 822, "67": 867, "68": 702, "69": 702, "70": 746,
};

export function areaFor(phase: 1 | 2, plot: string): number | undefined {
  return phase === 1 ? phase1Areas[plot] : phase2Areas[plot];
}

export function formatINR(value: number): string {
  return "₹" + value.toLocaleString("en-IN");
}
