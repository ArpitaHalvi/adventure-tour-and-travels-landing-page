/*
  All page copy lives here. Items marked CONFIRM are sample values: check them
  before going live. A `null` fare shows as "Ask fare" on the page; put a number
  in (e.g. 2500) and it shows as ₹2,500.
  Empty lists / strings (reviews, social links, GSTIN ...) stay hidden.
*/
import { AppConfig } from "../utils/AppConfig.js";

export const CITY = "Jabalpur";
export const STATE = "Madhya Pradesh";
export const BUSINESS = AppConfig;

export const NAV = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Routes & Fares", href: "#routes" },
  { label: "Fleet", href: "#fleet" },
  { label: "Tour Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

/* Hero background photos. `drop` is filled into the booking form. */
export const DESTINATIONS = [
  { label: "Bhedaghat", drop: "Bhedaghat", image: "place-bhedaghat-marble-rocks", width: 1920, position: "50% 60%" },
  { label: "Maihar", drop: "Maihar", image: "place-maihar-temple", width: 1400, position: "50% 35%" },
  { label: "Bandhavgarh", drop: "Bandhavgarh", image: "bandhavgarh-tiger-safari", width: 1360, position: "50% 65%" },
  { label: "Pachmarhi", drop: "Pachmarhi", image: "place-pachmarhi-hills", width: 1400, position: "50% 65%" },
];

/* Required by the Creative Commons licences of the place photos. Shown in the footer. */
const BY_SA_4 = "https://creativecommons.org/licenses/by-sa/4.0/";
const BY_SA_3 = "https://creativecommons.org/licenses/by-sa/3.0/";
const commons = (id: number) => `https://commons.wikimedia.org/w/index.php?curid=${id}`;
export const PHOTO_CREDITS = [
  { title: "Marble rocks alongside Narmada River", author: "Karan Dhawan India", source: commons(49817038), licence: "CC BY-SA 4.0", licenceUrl: BY_SA_4 },
  { title: "Dhuandhar Waterfall on the River Narmada", author: "Anshikasjv12", source: commons(49333919), licence: "CC BY-SA 4.0", licenceUrl: BY_SA_4 },
  { title: "Sharada Temple Maihar", author: "LRBurdak", source: commons(3023734), licence: "CC BY-SA 3.0", licenceUrl: BY_SA_3 },
  { title: "A view of pachmarhi hills", author: "Shahrukhalam334", source: commons(49746021), licence: "CC BY-SA 4.0", licenceUrl: BY_SA_4 },
];

export const TRUST = ["No hidden charges", "Verified drivers", "Clean AC cars", "Open 24x7"];

export const SERVICES = [
  { title: "Airport Transfers", text: `On-time pickup and drop at ${CITY} Airport. We track your flight, so a delay never costs you extra waiting.` },
  { title: "Railway Station Pickup", text: `Arriving at ${CITY} Junction late at night? Your driver will be waiting with a name board.` },
  { title: "Jabalpur City Cab", text: "Car rental in Jabalpur for 4 hours / 40 km or 8 hours / 80 km: shopping, meetings or city sightseeing." },
  { title: "One Way Outstation", text: "Pay only for one side. Drop to Rewa, Nagpur, Prayagraj and more." },
  { title: "Round Trip Outstation", text: "Keep the car and driver for your whole trip, with flexible stops along the way." },
  { title: "Temple & Sightseeing Tours", text: "Day trips to Maihar Devi and other popular spots, with drivers who know the timings and parking." },
  { title: "Wedding & Events", text: "Decorated cars and Tempo Travellers for baraat, guests and family functions." },
  { title: "Corporate Travel", text: "Monthly billing, GST invoices and dedicated cars for your company’s staff and guests." },
];

/* Client's routes. `km` is an approximate road distance (CONFIRM); null hides it. */
export const ROUTES: { to: string; km: number | null }[] = [
  { to: "Katni", km: 95 },
  { to: "Kanha", km: 165 },
  { to: "Satna", km: 190 },
  { to: "Rewa", km: 230 },
  { to: "Nagpur", km: 270 },
  { to: "Mauganj", km: 290 },
  { to: "Dhagarh", km: null }, // CONFIRM spelling
  { to: "Prayagraj", km: 370 },
  { to: "Kanpur", km: 450 },
  { to: "Banaras", km: 460 },
  { to: "Delhi", km: 850 },
  { to: "Pune", km: 900 },
  { to: "Mumbai", km: 1050 },
  { to: "Bihar", km: null },
];

export type Vehicle = {
  type: string;
  models: string;
  seats: string;
  bags: string;
  perKm: number | null; // null shows as "Ask fare"
  line: string;
  image: string;
  alt: string;
  position?: string;
};

export const FLEET: Vehicle[] = [
  { type: "Sedan", models: "Dzire, Etios, Aura", seats: "4", bags: "2", perKm: 11, line: "Our most booked car for airport and Maihar trips.", image: "sedan-maruti-dzire-white", alt: "White Maruti Dzire sedan taxi", position: "50% 58%" },
  { type: "SUV", models: "Ertiga, Kia Carens", seats: "6", bags: "3", perKm: 14, line: "Room for the whole family and their luggage.", image: "suv-ertiga-white-hill-road", alt: "White Maruti Ertiga parked beside a wooded hill", position: "50% 60%" },
  { type: "Hatchback", models: "Baleno, WagonR, Celerio", seats: "4", bags: "1", perKm: null, line: "Budget-friendly for city rides and short trips.", image: "hatchback-baleno-hills", alt: "White Maruti Baleno hatchback in front of green hills", position: "50% 62%" },
  { type: "Premium SUV", models: "Innova Crysta", seats: "7", bags: "4", perKm: 18, line: "Extra comfort for long drives and VIP guests.", image: "premium-suv-toyota-innova-crysta", alt: "White Toyota Innova Crysta, front view", position: "50% 68%" },
  { type: "Tempo Traveller", models: "Force Traveller, Urbania", seats: "12–20", bags: "10+", perKm: null, line: "Perfect for group tours, weddings and yatras.", image: "tempo-traveller-force-urbania", alt: "White Force Urbania tempo traveller", position: "50% 45%" },
];

export type TourPackage = {
  name: string;
  days: string;
  plan: string;
  sedan: number | null;
  suv: number | null;
  image: string;
  alt: string;
};

export const PACKAGES: TourPackage[] = [
  { name: `${CITY} Sightseeing`, days: "1 day", plan: "Bhedaghat Marble Rocks, Dhuandhar Falls, Chausath Yogini Temple and Gwarighat on the Narmada.", sedan: null, suv: null, image: "place-dhuandhar-falls", alt: "Dhuandhar Falls on the Narmada" },
  { name: "Maihar Devi Darshan", days: "1 day", plan: "Early morning pickup, darshan at Maa Sharda temple and nearby temples, back by evening.", sedan: null, suv: null, image: "place-maihar-temple", alt: "Maa Sharda temple at Maihar" },
  { name: "Bandhavgarh + Maihar", days: "2 days", plan: `Day 1: Bandhavgarh and night stay. Day 2: Maihar darshan, then back to ${CITY}.`, sedan: null, suv: null, image: "bandhavgarh-tiger-safari", alt: "Two tigers crossing a safari track in front of jeeps" },
  { name: "Pachmarhi Weekend Trip", days: "2 days", plan: "Bee Falls, Jata Shankar and Dhoopgarh at a relaxed pace.", sedan: null, suv: null, image: "place-pachmarhi-hills", alt: "Forest and hills around Pachmarhi" },
];

export const WHY = [
  { title: "Honest pricing", text: "The fare we quote is the fare you pay. Tolls and taxes are explained upfront." },
  { title: "Local drivers", text: `Our drivers live in ${CITY} and know every route, shortcut and landmark.` },
  { title: "Always on time", text: "Your driver reaches 15 minutes before pickup, every time." },
  { title: "24x7 service", text: "Early morning flights or midnight trains, we are always available." },
  { title: "Clean, sanitised cars", text: "Every car is cleaned before each trip." },
  { title: "Free cancellation", text: "Cancel up to 6 hours before your trip at no charge." },
];

export const STEPS = [
  { title: "Tell us your trip", text: "Fill the form, call or send a WhatsApp message with your pickup, drop and date." },
  { title: "Get your fare and confirm", text: "We send you the full fare and car details in minutes. No advance needed for local rides." },
  { title: "Sit back and ride", text: "Your driver’s name and number reach you before pickup. Pay by UPI, cash or card after the ride." },
];

/* Real customer reviews only, in the customer's own words. */
export const REVIEWS: { quote: string; name: string; stars: number; city?: string }[] = [
  { name: "Neela Tayade", stars: 5, quote: "It was a good experience with our driver Tarun. The cab came on time, journey was smooth, vehicle was clean and in good condition. It was affordable rates. Overall it was best experience." },
  { name: "Nitiksha", stars: 5, quote: "Nice service and vehicles are good condition even drivers were polite and friendly." },
  { name: "Abhinay", stars: 5, quote: "Comfortable vehicles and driver is best." },
];
/* From the Google Business listing. Update as the rating changes. */
export const RATING: { stars: string; count: string } | null = { stars: "4.7", count: "80" };
export const GOOGLE_REVIEWS_URL: string = AppConfig.mapLink;
export const CORPORATE_CLIENTS: string[] = [];

export const POLICY: [string, string][] = [
  ["Fuel and driver", "Included in the quoted fare"],
  ["Toll and parking", "Extra, paid as per actual receipts"],
  ["State entry tax", "Extra, only when crossing into another state"],
  ["Driver allowance", "₹300 per day on multi-day trips"],
  ["Night charges", "₹250 for driving between 10 PM and 6 AM"],
  ["Extra km", "Charged at the per-km rate of your car"],
  ["Waiting time", "First 30 minutes free, then ₹100 per hour"],
  ["Cancellation", "Free up to 6 hours before pickup"],
];

export const FAQS = [
  { q: `What is the taxi fare from ${CITY}?`, a: "Sedan ₹11 per km, Ertiga ₹14 per km and Innova Crysta ₹18 per km. Send us your route and date on WhatsApp and we reply with the full fare before you book." },
  { q: "Are toll and parking included?", a: "No, toll and parking are paid as per actual. We tell you the expected amount before the trip." },
  { q: "Do you offer one-way drops?", a: "Yes. For most outstation routes you pay only for one side." },
  { q: "How can I pay?", a: "UPI, cash, debit or credit card. Corporate clients can get monthly GST invoices." },
  { q: "Do I need to show an ID?", a: "Yes, please carry a valid photo ID for outstation trips." },
  { q: "Can I book a cab for a late-night or early-morning pickup?", a: "Yes, we run 24x7. Night charges apply between 10 PM and 6 AM." },
  { q: "How do I cancel my booking?", a: "Call or WhatsApp us. Cancellation is free up to 6 hours before pickup." },
];

export const FOOTER_LINKS = [
  { label: `${CITY} to Rewa Taxi`, href: "#routes" },
  { label: `${CITY} to Kanha Taxi`, href: "#routes" },
  { label: `${CITY} to Prayagraj Taxi`, href: "#routes" },
  { label: `${CITY} to Nagpur Taxi`, href: "#routes" },
  { label: `${CITY} City Cab`, href: "#services" },
  { label: `Car Rental ${CITY}`, href: "#fleet" },
  { label: "Airport Taxi", href: "#services" },
  { label: "Tempo Traveller Hire", href: "#fleet" },
];

export const GSTIN: string = "";
export const SOCIAL: { label: string; href: string }[] = [];

export const LEGAL = [
  { title: "Terms & Conditions", body: ["The quoted fare includes fuel and driver. Toll, parking and state entry tax are extra where applicable.", "Night charges, driver allowance, extra km and waiting time are charged as listed under Clear Pricing.", "Please carry a valid photo ID for outstation trips."] },
  { title: "Privacy Policy", body: ["This website does not store what you type in its forms. Your details are placed in a WhatsApp message, which is sent only when you press send in WhatsApp.", `We use your name, number and trip details only to arrange your ride. The office map is provided by Google Maps. Write to ${AppConfig.email} with any question.`] },
  { title: "Cancellation Policy", body: ["Cancellation is free up to 6 hours before pickup.", "To cancel, call or WhatsApp us."] },
];

export const inr = (value: number | null) =>
  value === null ? "Ask fare" : `₹${value.toLocaleString("en-IN")}`;
