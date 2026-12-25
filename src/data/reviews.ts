export interface VerifiedReview {
  name: string;
  area: string;
  date: string;
  text: string;
}

// Keep empty until real customer reviews are provided by the owner with proof.
// Placeholder format: [REAL REVIEW: name, area, date, text]
export const verifiedReviews: VerifiedReview[] = [];
