// Choices shown on the forms

export type Option = { value: string; label: string };

export const AGE_GROUPS: Option[] = [
  "Under 18",
  "18 to 29",
  "30 to 49",
  "50 to 64",
  "65 to 79",
  "80 or older",
].map((g) => ({ value: g, label: g }));

// Where a volunteer wants to help
// Each one is sent to a different person; form_recipients in 0004.
export const VOLUNTEER_PROGRAMS: Option[] = [
  { value: "step", label: "STEP" },
  { value: "weekday", label: "Weekday Soup Kitchen" },
  { value: "weekend_group", label: "Soup Kitchen Weekend Group" },
];

export const AVAILABILITY: Option[] = [
  { value: "weekday-morning", label: "Weekday mornings (Mon to Fri, 8 AM to 1 PM)" },
  { value: "saturday-morning", label: "Saturday mornings (8 AM to 1 PM)" },
  { value: "sunday-supper", label: "Sunday supper (4 PM to 5:30 PM)" },
  { value: "step", label: "Helping STEP families (times vary)" },
];

export const SKILLS: Option[] = [
  { value: "cooking", label: "Cooking" },
  { value: "serving", label: "Serving meals" },
  { value: "cleaning", label: "Cleaning up" },
  { value: "mentoring", label: "Mentoring or job help for STEP families" },
  { value: "office", label: "Office or computer work" },
];

export const GIVING_FREQUENCY: Option[] = [
  { value: "one-time", label: "One time" },
  { value: "recurring", label: "Regularly (monthly, yearly, etc.)" },
];

export const HEARD_FROM: Option[] = [
  "Friend or family",
  "Church",
  "Social media",
  "Event",
  "Newspaper or TV",
  "Other",
].map((h) => ({ value: h, label: h }));

export const CONTACT_PREFS: Option[] = [
  { value: "email", label: "Email" },
  { value: "mail", label: "Mail" },
  { value: "phone", label: "Phone" },
];

export const TRIBUTE: Option[] = [
  { value: "", label: "No" },
  { value: "honor", label: "In honor of someone" },
  { value: "memory", label: "In memory of someone" },
];

// Choices on the Ask for Help form. "Food" was removed (they are not a food bank).
export const NEEDS: Option[] = [
  { value: "housing", label: "Housing or shelter (STEP program)" },
  { value: "other", label: "Something else" },
];

// For staff pages: also names older requests saved before "food" was removed
export const NEED_LABELS: Option[] = [...NEEDS, { value: "food", label: "Food for my family" }];

// What time a weekend group plans to arrive, every half hour from 7 AM to 5 PM.
// Value is 24-hour "HH:MM" (saved as a time in the database).
export const ARRIVAL_TIMES: Option[] = Array.from({ length: 21 }, (_, i) => {
  const minutes = 7 * 60 + i * 30;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const value = `${String(h).padStart(2, "0")}:${m === 0 ? "00" : "30"}`;
  const label = `${h > 12 ? h - 12 : h}:${m === 0 ? "00" : "30"} ${h >= 12 ? "PM" : "AM"}`;
  return { value, label };
});

// "08:30:00" from the database -> "8:30 AM"
export function arrivalLabel(time: string | null | undefined): string {
  if (!time) return "";
  return labelFor(ARRIVAL_TIMES, time.slice(0, 5));
}

// Which program an item on the "Items we need" list is for
export const NEED_PROGRAMS: Option[] = [
  { value: "kitchen", label: "Greer Soup Kitchen" },
  { value: "step", label: "Greer STEP" },
];

// What a contact form message is about. Each one goes to a different person (form_recipients in 0005).
export const CONTACT_TOPICS: Option[] = [
  { value: "kitchen", label: "Greer Soup Kitchen" },
  { value: "step", label: "Greer STEP" },
  { value: "other", label: "Something else" },
];

export const YES_NO: Option[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

export const BEST_TIMES: Option[] = ["Morning", "Afternoon", "Evening"].map((t) => ({ value: t, label: t }));

export const REQUEST_STATUS: Option[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "closed", label: "Closed" },
];

// Every way a gift can be paid. Matches the payment_method values in the database.
export const PAYMENT_METHODS: Option[] = [
  { value: "cash", label: "Cash" },
  { value: "check", label: "Check" },
  { value: "venmo", label: "Venmo" },
  { value: "paypal", label: "PayPal" },
  { value: "card", label: "Card" },
  { value: "apple_pay", label: "Apple Pay" },
  { value: "google_pay", label: "Google Pay" },
  { value: "other", label: "Other" },
];

// The ones staff pick from when they type in a gift by hand
export const MANUAL_PAYMENT_METHODS = PAYMENT_METHODS.filter((m) =>
  ["cash", "check", "venmo", "card", "other"].includes(m.value),
);

// Turns a stored value into the words staff see, e.g. "apple_pay" -> "Apple Pay"
export function labelFor(options: Option[], value: string | null | undefined): string {
  if (!value) return "";
  return options.find((o) => o.value === value)?.label ?? value;
}
