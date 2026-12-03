/**
 * JOURNAL ARTICLES
 *
 * Starter articles for the HJN Motors journal. Edit, replace or add to these from Admin → Blog.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "link"; text: string; href: string };

export const categories = ["Importation", "Financing", "Ownership"] as const;
export type Category = (typeof categories)[number];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string;
  readMinutes: number;
  image: string;
  /** Optional CSS object-position so wide images with text keep their subject when cropped. */
  focus?: string;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "understanding-car-asset-finance-in-kenya",
    title: "Understanding Car Asset Finance in Kenya",
    excerpt: "A quick guide to how bank asset finance works for vehicle purchases, what lenders look for, and how to compare offers before you commit.",
    category: "Financing",
    date: "2026-10-12",
    readMinutes: 4,
    image: "/images/scenes/dashboard.jpg",
    body: [
      { type: "p", text: "Buying a car outright isn't realistic for everyone, which is why asset finance is now one of the most common ways Kenyans get behind the wheel. In simple terms, a bank or finance house pays for the car and you repay it in instalments, with the vehicle itself as security until the loan is cleared." },
      { type: "h2", text: "What lenders typically ask for" },
      { type: "list", items: ["A deposit, often 10–30% of the car's value", "Proof of income or a steady business cash flow", "A valid national ID and KRA PIN", "A roadworthy vehicle that meets the lender's age limit"] },
      { type: "p", text: "Interest rates, loan terms and the maximum vehicle age vary a lot between lenders, so it pays to compare more than one offer rather than taking the first one you're quoted." },
      { type: "h2", text: "Getting a head start" },
      { type: "p", text: "Having your documents ready — ID, PIN certificate, payslips or bank statements, and a quotation for the car — speeds up approval considerably. Our team can talk you through the options and help put a finance application together." },
      { type: "link", text: "Try the car loan calculator", href: "/car-loan-calculator" },
    ],
  },
  {
    slug: "how-import-on-behalf-can-save-you-money",
    title: "How Import on Behalf Can Save You Money",
    excerpt: "Buying directly from an overseas auction instead of a local lot can cut real cost out of the price of a car. Here's how an import-on-behalf service works.",
    category: "Importation",
    date: "2026-09-08",
    readMinutes: 4,
    image: "/images/scenes/suv-landcruiser.jpg",
    body: [
      { type: "p", text: "A locally available car has already passed through an importer, a clearing agent and a dealer's margin before it reaches a lot — each step adds to the price. Importing a specific car on your behalf cuts out some of those middle steps." },
      { type: "h2", text: "How the process works" },
      { type: "list", items: ["Tell us the make, model, year and budget you have in mind", "We search auctions and overseas sellers and share options with pricing", "You approve a vehicle and the landing cost quote", "We handle shipping, duty and clearing, and deliver it to you"] },
      { type: "p", text: "Because you see the total landing cost — purchase price, shipping, duty and clearing — before you commit, there are no surprises once the car arrives." },
      { type: "quote", text: "Knowing the full landed cost upfront is the difference between a good import and an expensive surprise." },
      { type: "link", text: "Start an import on behalf request", href: "/import-on-behalf" },
    ],
  },
  {
    slug: "rules-to-know-before-importing-a-car-to-kenya",
    title: "Rules to Know Before Importing a Car to Kenya",
    excerpt: "Kenya's import rules cover vehicle age, roadworthiness and duty. A short checklist before you commit to an overseas purchase.",
    category: "Importation",
    date: "2026-08-14",
    readMinutes: 3,
    image: "/images/scenes/headlight-detail.jpg",
    body: [
      { type: "p", text: "Importing a car isn't just about finding a good deal overseas — Kenya has specific rules that decide whether a vehicle can be registered here at all. A few checks before you buy can save a costly mistake." },
      { type: "h2", text: "Three things to confirm first" },
      { type: "list", items: ["Vehicle age limits set by the current import regulations", "Roadworthiness and inspection requirements before registration", "Duty, VAT and other charges payable on arrival"] },
      { type: "p", text: "These rules do change, so always confirm the current limits and charges with KRA or a licensed clearing agent before you pay a deposit on a car abroad — don't rely on an old article, including this one, for exact figures." },
      { type: "p", text: "If you'd rather not navigate this alone, our import-on-behalf service checks a vehicle against current rules before we quote you a landing cost." },
    ],
  },
  {
    slug: "automatic-transmission-mistakes-to-avoid",
    title: "Automatic Transmission: Mistakes to Avoid",
    excerpt: "Driving an automatic is easier than a manual, but a few habits quietly wear out the gearbox. Here's what to avoid.",
    category: "Ownership",
    date: "2026-07-02",
    readMinutes: 3,
    image: "/images/scenes/speedometer-detail.jpg",
    body: [
      { type: "p", text: "Automatic gearboxes are forgiving, which can make it easy to pick up habits that cost you a repair bill later. A few small changes protect the transmission for the long run." },
      { type: "list", items: ["Come to a full stop before shifting between Drive and Reverse", "Don't hold the car on a hill with the accelerator — use the brake", "Avoid riding the brake pedal in traffic with your foot resting on it", "Service the transmission fluid on the interval your manual recommends, not just when there's a problem", "Let the engine warm up briefly before setting off in cold weather"] },
      { type: "p", text: "None of these cost anything to practise, and together they meaningfully extend the life of a gearbox that's expensive to rebuild." },
    ],
  },
  {
    slug: "preparing-your-car-for-a-quick-sale",
    title: "Preparing Your Car for a Quick Sale",
    excerpt: "A clean, well-documented listing sells faster and closer to its asking price. A short checklist before you list your car.",
    category: "Ownership",
    date: "2026-06-05",
    readMinutes: 3,
    image: "/images/scenes/saloon-sedan.jpg",
    body: [
      { type: "p", text: "Buyers decide in seconds whether a listing is worth a closer look. A little preparation before you list a car makes a real difference to how quickly — and how close to your asking price — it sells." },
      { type: "h2", text: "Before you take photos" },
      { type: "list", items: ["Wash and vacuum the car, inside and out", "Clear the boot and glovebox of personal items", "Fix small, cheap things — a burnt-out bulb, a loose trim piece", "Gather your logbook, service history and valuation, if you have one"] },
      { type: "h2", text: "Writing the listing" },
      { type: "p", text: "Be upfront about mileage, condition and any accident history. Buyers trust — and move faster on — a listing that doesn't need to be double-checked." },
      { type: "link", text: "List your car with us", href: "/sell" },
    ],
  },
  {
    slug: "locally-used-vs-foreign-used-which-to-buy",
    title: "Locally Used vs. Foreign Used: Which Should You Buy?",
    excerpt: "Both have real advantages. Here's how to weigh them against your budget and how long you plan to keep the car.",
    category: "Ownership",
    date: "2026-05-11",
    readMinutes: 4,
    image: "/images/scenes/hatchback.jpg",
    body: [
      { type: "p", text: "\"Locally used\" and \"foreign used\" is one of the first forks buyers hit when shopping for a car in Kenya, and there's no single right answer — it depends on your budget, how long you'll keep the car, and how much you value a known history." },
      { type: "h2", text: "Locally used" },
      { type: "p", text: "You can usually meet the previous owner, check the full Kenyan service history, and verify the logbook in person. It often costs a bit more for a similar age and mileage." },
      { type: "h2", text: "Foreign used (imported)" },
      { type: "p", text: "Typically cheaper for the same specification, and many imports come from markets with strict mileage and inspection standards. The trade-off is a shorter local history to check." },
      { type: "p", text: "Whichever you lean towards, an independent inspection before you pay is worth the small cost — on either type of car." },
    ],
  },
];
