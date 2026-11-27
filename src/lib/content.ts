import { img, type Img } from "./images";

export type Service = {
  slug: string;
  title: string;
  short: string;
  body: string;
  bring: string[];
  from: string;
  image: Img;
  icon: "home" | "key" | "scale" | "hospital" | "briefcase" | "pen" | "car" | "landmark";
};

export const services: Service[] = [
  {
    slug: "loan-signings",
    title: "Loan Signings",
    short: "Refinances, purchases, HELOCs and reverse mortgages, signed at your kitchen table.",
    body:
      "We work with title companies, closing attorneys and lenders to complete loan packages accurately and on schedule. Every page is reviewed, every initial is checked, and the package is returned the same day.",
    bring: ["Unexpired government photo ID for every borrower", "Any documents your lender asked you to have ready", "Checkbook if funds are due at closing"],
    from: "$150",
    image: img.coupleCouch,
    icon: "home",
  },
  {
    slug: "real-estate",
    title: "Real Estate Closings",
    short: "Buyer and seller packages, deeds, and closing documents for agents and title teams.",
    body:
      "Sellers who cannot attend the closing table, buyers relocating from out of state, and investors with tight timelines rely on us to sign where they are and ship documents overnight.",
    bring: ["Photo ID", "Closing instructions from your title company", "Prepaid return shipping label, if provided"],
    from: "$150",
    image: img.houseHandshake,
    icon: "key",
  },
  {
    slug: "estate-planning",
    title: "Wills, Trusts & POA",
    short: "Power of attorney, advance directives, wills and trusts, with witnesses on request.",
    body:
      "Estate documents often need witnesses as well as a notary. We can bring qualified, impartial witnesses with us so the whole signing is finished in one visit.",
    bring: ["Photo ID for each signer", "Unsigned documents", "Names of any witnesses you are providing"],
    from: "$95",
    image: img.seniorCouple,
    icon: "scale",
  },
  {
    slug: "hospital-care",
    title: "Hospital & Care Facility",
    short: "Bedside notarizations at hospitals, nursing homes, hospice and assisted living.",
    body:
      "When a loved one cannot travel, we come to the bedside. We coordinate with nursing staff, confirm the signer is alert and willing, and work calmly and respectfully around care schedules.",
    bring: ["Signer's photo ID (we can advise if it is expired)", "The documents to be signed", "Room number and visiting rules"],
    from: "$125",
    image: img.hospital,
    icon: "hospital",
  },
  {
    slug: "business",
    title: "Business Documents",
    short: "Contracts, affidavits, I-9 verification, vendor forms and corporate resolutions.",
    body:
      "We visit offices, job sites and warehouses so your team does not lose an afternoon. Recurring and multi-signer appointments are welcome, and invoicing is available for companies.",
    bring: ["Photo ID for every signer", "Completed but unsigned documents", "Company name for invoicing"],
    from: "$85",
    image: img.handshake,
    icon: "briefcase",
  },
  {
    slug: "general",
    title: "General Notarizations",
    short: "Affidavits, travel consent for minors, vehicle titles, school and medical forms.",
    body:
      "Need a single signature notarized tonight? We handle everyday notarizations quickly, including acknowledgments, jurats, and copy certifications where state law permits.",
    bring: ["Unexpired government photo ID", "Unsigned document", "All signers present"],
    from: "$75",
    image: img.signingClose,
    icon: "pen",
  },
];

export const steps = [
  {
    title: "Book in about a minute",
    body: "Choose your service, time and location online, or call us. You will receive a confirmation by email right away.",
    image: img.bookingPhone,
  },
  {
    title: "We confirm and head out",
    body: "A commissioned notary calls to confirm the details, reviews what you need, and gives you a real arrival window.",
    image: img.driverSmiling,
  },
  {
    title: "Sign where you are",
    body: "Home, office, hospital or coffee shop. We verify identity, guide you through each page and apply the official seal.",
    image: img.familyKitchen,
  },
  {
    title: "Documents returned",
    body: "Loan packages are scanned and shipped the same day. Everything else leaves with you, finished.",
    image: img.stamp,
  },
];

// PLACEHOLDER service area list. Edit to match your commission and travel radius.
export const areas = [
  { city: "Atlanta", county: "Fulton", featured: true },
  { city: "Decatur", county: "DeKalb", featured: true },
  { city: "Marietta", county: "Cobb", featured: true },
  { city: "Sandy Springs", county: "Fulton", featured: true },
  { city: "Alpharetta", county: "Fulton", featured: true },
  { city: "Smyrna", county: "Cobb", featured: true },
  { city: "Dunwoody", county: "DeKalb" },
  { city: "Roswell", county: "Fulton" },
  { city: "Stone Mountain", county: "DeKalb" },
  { city: "College Park", county: "Fulton" },
  { city: "East Point", county: "Fulton" },
  { city: "Kennesaw", county: "Cobb" },
  { city: "Duluth", county: "Gwinnett" },
  { city: "Lawrenceville", county: "Gwinnett" },
  { city: "McDonough", county: "Henry" },
  { city: "Peachtree City", county: "Fayette" },
];

// PLACEHOLDER pricing. Georgia sets the maximum fee per notarial act;
// travel and convenience fees are agreed with the client in advance.
export const pricing = [
  {
    name: "Mobile Notary Visit",
    price: "$75",
    unit: "per visit",
    note: "Within 15 miles. Includes up to 2 notarized signatures.",
    features: ["Same-day appointments", "Home, office or public location", "Additional signatures at state rate", "Extra signers welcome"],
    cta: "Book a visit",
    featured: false,
  },
  {
    name: "Loan Signing",
    price: "$150",
    unit: "per package",
    note: "Refinance, purchase, HELOC or seller package.",
    features: ["NNA certified signing agent", "Printing of e-docs included", "Same-day scan-backs", "FedEx/UPS drop-off"],
    cta: "Schedule a signing",
    featured: true,
  },
  {
    name: "After-Hours & Priority",
    price: "+$40",
    unit: "add-on",
    note: "Visits before 8 AM or after 8 PM, or arrival within 60 minutes.",
    features: ["Evenings and weekends", "Hospitals and care facilities", "Witnesses available on request", "Text updates en route"],
    cta: "Request priority",
    featured: false,
  },
];

// SAMPLE testimonials for the concept site. Replace with verified client reviews before launch.
export const testimonials = [
  {
    quote:
      "Our refinance documents arrived at 4 PM and the lender needed them back that night. The notary was at our door by 6:30, patient with every question, and the package went out before 8.",
    name: "Sample review",
    role: "Refinance client, Decatur",
    image: img.familyCouch,
  },
  {
    quote:
      "My father needed a power of attorney signed in the hospital. She spoke with the nurses, took her time with him, and handled a stressful day with real kindness.",
    name: "Sample review",
    role: "Hospital signing, Sandy Springs",
    image: img.seniorLaptop,
  },
  {
    quote:
      "We send TrueSign our out-of-town sellers every month. Clean packages, no missed initials, and they always confirm with the borrower before arriving.",
    name: "Sample review",
    role: "Title company partner, Marietta",
    image: img.officeSigning,
  },
];

export const faqs = [
  {
    q: "How fast can a notary get to me?",
    a: "Most same-day requests are booked into a time slot within a few hours. For urgent requests, choose Priority when booking or call us directly and we will tell you the earliest arrival time on the spot.",
  },
  {
    q: "What do I need to have ready?",
    a: "Every signer needs an unexpired government-issued photo ID, such as a driver's license, state ID or passport. Please leave documents unsigned until the notary arrives, because the notary must watch you sign.",
  },
  {
    q: "Can you notarize at a hospital, nursing home or jail?",
    a: "Yes. We regularly visit hospitals, rehabilitation centers, hospice, assisted living and detention facilities. The signer must be alert, able to communicate, and willing to sign. We will ask a few questions when you book so the visit goes smoothly.",
  },
  {
    q: "Do you provide witnesses?",
    a: "Yes. Some estate and real estate documents require one or two witnesses. Select the witness option when booking and we will bring impartial witnesses with us for a small additional fee.",
  },
  {
    q: "Can you give legal advice or prepare my documents?",
    a: "No. Notaries cannot give legal advice, choose a notarial certificate for you, or draft legal documents. We are glad to recommend that you speak with an attorney when a question goes beyond the notary's role.",
  },
  {
    q: "How do I pay?",
    a: "We accept all major cards, Apple Pay, Cash App, Zelle and cash. Title companies and businesses can be invoiced. Pricing is confirmed with you before the appointment, so there are no surprises at the door.",
  },
  {
    q: "What if my signer does not have a valid ID?",
    a: "Call us before booking. Depending on the situation, credible identifying witnesses may be an option under state law. We will explain what is possible before anyone travels.",
  },
  {
    q: "Do you work evenings and weekends?",
    a: "Yes. We schedule appointments seven days a week, including early mornings and late evenings, because many signings happen after work or around hospital visiting hours.",
  },
];
