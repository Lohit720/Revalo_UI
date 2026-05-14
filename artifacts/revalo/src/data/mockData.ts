export const WHOLESALERS = [
  "Sigma Healthcare",
  "API Healthcare",
  "Clifford Hallam Healthcare",
  "Symbion Pharmacy Services",
  "Ebos Group",
  "Chemist Warehouse Distribution",
];

export const SKUS = [
  { id: "SKU-AML-500", name: "Amlodipine 5mg" },
  { id: "SKU-RVX-10", name: "Rivaroxaban 10mg" },
  { id: "SKU-ATV-40", name: "Atorvastatin 40mg" },
  { id: "SKU-MTF-850", name: "Metformin 850mg" },
  { id: "SKU-OMZ-20", name: "Omeprazole 20mg" },
  { id: "SKU-SIM-40", name: "Simvastatin 40mg" },
];

export const TERRITORIES = ["NSW", "VIC", "QLD", "WA", "SA", "TAS"];

export const CATEGORIES = [
  "Tender/Hospital",
  "Retail",
  "Distribution Fee",
  "SOH",
];

export const STATUSES = ["Validated", "Pending", "Exception", "Approved"];

// Generate 50 claims
export const generateClaims = () => {
  return Array.from({ length: 50 }).map((_, i) => ({
    id: `CLM-${new Date().getFullYear()}${(i + 1).toString().padStart(4, "0")}`,
    wholesaler: WHOLESALERS[i % WHOLESALERS.length],
    territory: TERRITORIES[i % TERRITORIES.length],
    claimType: CATEGORIES[i % CATEGORIES.length],
    amount: Math.floor(Math.random() * (485000 - 5000 + 1) + 5000),
    status: STATUSES[i % STATUSES.length],
  }));
};

export const MOCK_CLAIMS = generateClaims();
