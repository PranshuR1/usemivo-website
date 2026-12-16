export const plusPlans = [
  { id: "monthly", name: "Monthly", price: 9.99, period: "per month", note: "Cancel any time", badge: null },
  { id: "annual", name: "Yearly", price: 49.99, period: "per year", note: "Check trial eligibility in the app", badge: "Best value" },
  { id: "lifetime", name: "Lifetime", price: 99.99, period: "one time", note: "Pay once, keep it", badge: null },
] as const;

export const plusBenefits = [
  "Keep earning scroll time after your first seven days of study",
  "Use Replay mode to revisit Reels you’ve already seen",
  "Take a quiet, face-down break with Mivo Still",
  "Try a weekly experiment and review the results",
  "Compare tracked time with what you remember in a daily attention receipt",
];

export const freeToday = [
  "Study history and streaks",
  "Basic pauses before opening distracting apps",
  "Commitments and completion check-ins",
  "The web study timer and desktop focus tracking",
];

export const plusFree = "Basic app pauses and study tracking stay free. Earn Instagram time inside Mivo for seven days from your first study session, then keep earning with Plus.";

export const plusDisclosure =
  "Payment is charged to your Apple ID at confirmation. Subscriptions renew automatically unless cancelled at least 24 hours before the period ends, and you can manage or cancel them in Settings > Apple ID > Subscriptions. Lifetime is a one-time purchase.";

export function usd(amount: number) {
  return `$${amount.toFixed(2)}`;
}

export function yearlySavingsPercent() {
  const monthly = plusPlans.find((p) => p.id === "monthly")!.price;
  const annual = plusPlans.find((p) => p.id === "annual")!.price;
  return Math.round(((monthly * 12 - annual) / (monthly * 12)) * 100);
}

export function perMonthOfYearly() {
  return usd(plusPlans.find((p) => p.id === "annual")!.price / 12);
}

export const pricingFaq = [
  {
    q: "Where can I use earned screen time?",
    a: "Use it on Instagram inside Mivo on iPhone. Every 3 minutes of verified study earn 1 minute of scrolling, up to 60 minutes per day. Unused time expires at the end of the day. The reward does not unlock other apps.",
  },
  {
    q: "Do I need Plus to study?",
    a: "No. Keep logging sessions and building a streak for free. You can also use the web timer without an account. Sign in to sync sessions across devices.",
  },
  {
    q: "How do the first seven days work?",
    a: "Your seven free days start when you begin your first study session. During that week, verified study earns scroll time. After that, earning requires Plus. This is separate from any subscription trial offered by Apple.",
  },
  {
    q: "How do I get Mivo Plus?",
    a: "Choose a plan in the iPhone app. Apple shows your local price and any eligible trial or offer before you confirm. If prices don’t load, tap Retry App Store prices.",
  },
  {
    q: "What does Lifetime mean?",
    a: "One payment unlocks Plus on your Apple ID. It does not renew. Use Restore purchases in the app if you change devices.",
  },
];
