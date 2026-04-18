export const SCHOOL_INFO = {
  name: "New Foundation Private School",
  slogan: "Teaching to Read and Write",
  logo: "https://picsum.photos/seed/school/200/200", // Placeholder logo
};

export const FEE_STRUCTURE = {
  sections: {
    "Infant": 100000,
    "Junior": 150000,
    "Standard 8": 160000,
  },
  boarding: 500000,
};

export const PAYMENT_METHODS = [
  "Airtel Money",
  "Mpamba",
  "National Bank",
  "FDH Bank",
] as const;

export type Section = keyof typeof FEE_STRUCTURE.sections;
export type PaymentMethod = typeof PAYMENT_METHODS[number];
