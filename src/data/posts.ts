/**
 * SAMPLE JOURNAL CONTENT
 *
 * These articles are placeholder editorial written for the concept redesign. They are clearly
 * labelled as samples on the site and should be replaced with articles approved by Vozilo Motors.
 * Regulatory references are general and must be checked against current official guidance.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string;
  readMinutes: number;
  image: string;
  body: Block[];
};

export const categories = ["Importation", "Financing", "Buying Guide", "Ownership"] as const;
export type Category = (typeof categories)[number];

export const posts: Post[] = [
  {
    slug: "planning-a-car-import-to-kenya",
    title: "Planning a car import to Kenya: what to consider first",
    excerpt:
      "Before you fall for a listing overseas, check the rules that decide whether a vehicle can be registered locally—and what it will really cost to land.",
    category: "Importation",
    date: "2026-11-18",
    readMinutes: 6,
    image: "/images/stock/toyota-landcruiser-gx-v8-19653204/0.jpg",
    body: [
      { type: "p", text: "Importing a vehicle can open up a wider choice of models, specifications and conditions than the local market offers. It also introduces rules and costs that are easy to underestimate. A little planning at the start saves a great deal of time later." },
      { type: "h2", text: "Check the age limit" },
      { type: "p", text: "Kenya applies an age limit to imported used vehicles, counted from the year of first registration. Confirm the current limit with the Kenya Bureau of Standards (KEBS) before committing, because a vehicle that falls outside it cannot be registered." },
      { type: "h2", text: "Right-hand drive and inspection" },
      { type: "p", text: "Vehicles must be right-hand drive and are subject to a pre-export roadworthiness inspection in the country of origin. Ask for the inspection certificate as part of your documentation." },
      { type: "h2", text: "Budget for the full landed cost" },
      { type: "list", items: ["Cost and freight (CnF) to the port of Mombasa", "Import duty, excise duty and VAT as assessed by KRA", "Railway development levy and import declaration fees", "Clearing, port handling and transport to Nairobi", "Registration and number plates"] },
      { type: "quote", text: "A good quotation states the total delivered price, not just the price of the car overseas." },
      { type: "p", text: "Duty is calculated on a current retail value set by KRA rather than the price you paid, so two similar cars can attract different amounts. Request an itemised quotation before paying anything." },
    ],
  },
  {
    slug: "understanding-bank-asset-finance",
    title: "Understanding bank asset finance for a used car",
    excerpt:
      "How asset finance works, which documents banks typically ask for, and how to think about deposits, terms and the true cost of borrowing.",
    category: "Financing",
    date: "2026-11-04",
    readMinutes: 5,
    image: "/images/stock/toyota-land-cruiser-prado-87640925/4.jpg",
    body: [
      { type: "p", text: "Asset finance lets you spread the cost of a vehicle over an agreed term while the lender holds an interest in the car until the loan is repaid. It is one of the most common ways to buy a car in Kenya." },
      { type: "h2", text: "Documents to prepare" },
      { type: "list", items: ["Copy of national ID and KRA PIN certificate", "Recent bank and M-Pesa statements", "Latest payslips and an employment letter, if salaried", "Business registration documents, if self-employed or a company"] },
      { type: "h2", text: "Deposit and term" },
      { type: "p", text: "Lenders usually require a deposit, which varies by bank and by vehicle. A longer term reduces the monthly repayment but increases the total interest paid. Use a calculator to compare scenarios, then confirm the actual rate and fees with the lender." },
      { type: "h2", text: "Costs beyond the loan" },
      { type: "p", text: "Remember to budget for comprehensive insurance, a tracking device if required, bank processing fees and the NTSA transfer of ownership. These are typically settled before the vehicle is released." },
    ],
  },
  {
    slug: "inspecting-a-used-car-checklist",
    title: "A calm, thorough checklist for inspecting a used car",
    excerpt:
      "From service records to the first cold start, these are the checks worth making before you agree on a price.",
    category: "Buying Guide",
    date: "2026-10-21",
    readMinutes: 7,
    image: "/images/stock/mitsubishi-pajero-96327158/4.jpg",
    body: [
      { type: "p", text: "A careful inspection protects you from surprises and gives you a fair basis for negotiation. Take your time, inspect in daylight, and bring someone knowledgeable if you can." },
      { type: "h2", text: "Paperwork first" },
      { type: "list", items: ["Logbook details match the chassis and engine numbers", "Service history and receipts", "Import and duty documents for recently imported cars", "Any outstanding finance or caveats"] },
      { type: "h2", text: "Exterior and underbody" },
      { type: "p", text: "Look for uneven panel gaps and mismatched paint, which can indicate accident repairs. Check tyres for uneven wear and inspect underneath for leaks and corrosion." },
      { type: "h2", text: "Start it from cold" },
      { type: "p", text: "A cold start reveals rattles, smoke and warning lights that a warm engine can hide. Ask the seller not to run the car before you arrive." },
      { type: "h2", text: "Test drive" },
      { type: "p", text: "Drive on a mix of roads. Listen for knocks over bumps, check that the transmission shifts smoothly, and confirm the brakes pull straight." },
    ],
  },
  {
    slug: "automatic-transmission-habits",
    title: "Habits that help an automatic transmission last",
    excerpt: "Simple driving habits that reduce wear on an automatic gearbox and keep it shifting smoothly for years.",
    category: "Ownership",
    date: "2026-10-07",
    readMinutes: 4,
    image: "/images/stock/mazda-cx-5-40972561/0.jpg",
    body: [
      { type: "p", text: "Modern automatic gearboxes are robust, but the way a car is driven still affects how long they last. A few simple habits make a real difference." },
      { type: "list", items: ["Come to a complete stop before selecting reverse or drive", "Use the handbrake when parking on a slope, then select park", "Avoid holding the car on a hill with the accelerator", "Follow the manufacturer's fluid service interval", "Let the engine settle for a moment on very cold starts"] },
      { type: "p", text: "If you notice slipping, delayed engagement or harsh shifts, have the transmission checked early. Small issues are far cheaper to fix than a full rebuild." },
    ],
  },
  {
    slug: "selling-your-car-preparation",
    title: "Preparing your car for sale: presentation that pays",
    excerpt: "Clean records, honest descriptions and good photography help serious buyers say yes sooner.",
    category: "Buying Guide",
    date: "2026-09-23",
    readMinutes: 5,
    image: "/images/stock/toyota-land-cruiser-prado-97543162/0.jpg",
    body: [
      { type: "p", text: "Buyers form an opinion within seconds of seeing a listing. Thoughtful preparation helps your car stand out and supports the price you are asking." },
      { type: "h2", text: "Gather your documents" },
      { type: "p", text: "Have the logbook, service records and any warranty or import documents ready. Complete paperwork reassures buyers and speeds up the transfer." },
      { type: "h2", text: "Present it well" },
      { type: "list", items: ["Have the car professionally cleaned inside and out", "Fix small faults such as bulbs and wiper blades", "Photograph it in soft daylight from consistent angles", "Describe the car honestly, including known issues"] },
      { type: "p", text: "A realistic price, informed by comparable listings, is the single biggest factor in how quickly a car sells." },
    ],
  },
  {
    slug: "electric-and-hybrid-in-nairobi",
    title: "Hybrid or electric? Thinking it through for Nairobi driving",
    excerpt: "Stop-start traffic favours electrified cars, but charging access and running costs deserve a clear-eyed look.",
    category: "Ownership",
    date: "2026-09-09",
    readMinutes: 6,
    image: "/images/stock/toyota-fielder-43502716/0.jpg",
    body: [
      { type: "p", text: "Hybrids have long been popular among Kenyan buyers for their fuel economy in traffic. Fully electric cars are now appearing more often, and they bring a different set of considerations." },
      { type: "h2", text: "Where hybrids shine" },
      { type: "p", text: "Self-charging hybrids recover energy when braking, which suits congested city driving. They need no change in routine and can be refuelled anywhere." },
      { type: "h2", text: "Living with an electric car" },
      { type: "p", text: "An electric car is most practical when you can charge at home or at work. Check charger compatibility, the condition of the battery and the availability of qualified servicing before you buy." },
      { type: "quote", text: "The right choice depends less on the technology and more on how, and where, you drive each week." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
