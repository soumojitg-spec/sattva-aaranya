/*
 * Page content. Same facts as the original index.html.
 * Sources: livinghomez.com/aaranya + livinghomez.com (client) and
 * sattvagroup.com/residential/sattva-aaranya (developer).
 */

export const IMG = './images/';
export const WA_NUMBER = '919535771316';
export const wa = (text) => `https://wa.me/${WA_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const fmt = (n) => (n == null ? '—' : n.toLocaleString('en-IN'));

/* Floor plans: values exactly as printed on the developer's published plans.
   Type C prints the same figures as B1, so its area is held back. */
export const PLANS = [
  { id: 'A1', group: '3', cfg: '3 BHK + 3T', sba: 2117, carpet: 1324, balcony: 111, terrace: null, img: 'fp-3BHK_A1.webp' },
  { id: 'A1_T', group: '3', cfg: '3 BHK + 3T', sba: 2117, carpet: 1324, balcony: 111, terrace: 152, img: 'fp-3BHK_A1_T.webp' },
  { id: 'A2', group: '3', cfg: '3 BHK + 3T', sba: 2118, carpet: 1324, balcony: 112, terrace: null, img: 'fp-3BHK_A2.webp' },
  { id: 'A2_T', group: '3', cfg: '3 BHK + 3T', sba: 2118, carpet: 1324, balcony: 112, terrace: 149, img: 'fp-3BHK_A2_T.webp' },
  { id: 'RC', group: '3', cfg: '3 BHK + 4T', sba: 2054, carpet: 1279, balcony: 116, terrace: null, img: 'fp-3BHK_RC.webp' },
  { id: 'B1', group: '3s', cfg: '3 BHK + 5T + Staff', sba: 2529, carpet: 1560, balcony: 111, terrace: null, img: 'fp-3BHK_B1.webp' },
  { id: 'B2', group: '3s', cfg: '3 BHK + 5T + Staff', sba: 2519, carpet: 1541, balcony: 199, terrace: null, img: 'fp-3BHK_B2.webp' },
  { id: 'C', group: '4', cfg: '4 BHK + 6T + Staff', sba: null, carpet: null, balcony: null, terrace: null, img: 'fp-4BHK_C.webp' },
  { id: 'C_T', group: '4', cfg: '4 BHK + 6T + Staff', sba: 2944, carpet: 1864, balcony: 145, terrace: 91, img: 'fp-4BHK_C_T.webp' },
];

export const PLAN_FILTERS = [
  ['all', 'All types'], ['3', '3 BHK'], ['3s', '3 BHK + Staff'], ['4', '4 BHK + Staff'],
];

export const MASTER_LEGEND = [
  { title: 'Arrival & Greens', items: [[1, 'Entrance Plaza'], [2, 'Entry'], [3, 'Exit'], [4, 'Water Body'], [5, 'Sculpture'], [6, 'Drop-off Plaza'], [7, 'Community Garden'], [8, 'Tree Deck'], [9, 'Mound'], [25, 'Car Parking'], [45, 'Walkway']] },
  { title: 'Pools & Lounges', items: [[17, 'Floral Trellis'], [19, 'Gazebo'], [24, 'Reading Nook'], [29, 'Winter Lounge'], [30, 'View Deck'], [32, 'Pool-side Party Lawn'], [36, 'Summer Lounge'], [37, 'Kids Pool'], [38, 'Family Pool'], [39, 'Pool Lounge (canopy above)'], [40, 'Infinity Lap Pool'], [41, 'Trellis Seating'], [43, 'Barbeque Pergola (above)']] },
  { title: 'Sports & Fitness', items: [[10, 'Cricket Practice Pitch'], [14, 'Tennis Court'], [16, 'Multiplay Court'], [18, 'Fitness Station'], [26, 'Reflexology Walk'], [46, 'Outdoor Gym']] },
  { title: 'Kids, Youth & Pets', items: [[11, 'Kid’s Play Area'], [12, 'Lawn Play Area'], [15, 'Youth Corner'], [23, 'Pet Park'], [31, 'Tot Lot'], [47, 'Youth Corner']] },
  { title: 'Community & Celebration', items: [[13, 'Function Lawn'], [20, 'Stage'], [21, 'Celebration Lawn'], [22, 'Amphitheatre'], [27, 'Temple Court'], [28, 'Temple'], [33, 'Seniors Enclave'], [34, 'Stepped Seater'], [35, 'Lawn & Movie Screen'], [42, 'Function Lawn'], [44, 'Artificial Lawn']] },
];

export const AMENITIES = [
  ['Amphitheatre', 'amphitheatre-amenities.webp', true],
  ['Podium Pool', 'podium-pool-amenities.webp'],
  ['Tree Deck', 'tree-deck-amenities.webp'],
  ['Dome', 'dome-amenities.webp'],
  ['Bar Lounge', 'Bar-Lounge_edited.webp'],
  ['Party Lawn', 'party-lawn-amenities.webp', true],
  ['Summer Lounge', 'summer-lounge-amenities.webp', true],
  ['Yoga', 'yoga-amenities.webp'],
  ['Outdoor Gym', 'outdoor-gym-amenities.webp'],
  ['Badminton Court', 'badminton-amenities.webp'],
  ['Indoor Games', 'indoor-games-amenities.webp'],
  ['Kids’ Play Area', 'kids-play-area-amenities.webp', true],
  ['Play Area', 'play-area-amenities.webp'],
  ['Multipurpose Sunken Area', 'multipurpose-sunken-amenities.webp'],
  ['Temple', 'temple-amenities.webp', true],
];

export const LOCATION_TABS = [
  {
    key: 'connect', label: 'Connectivity', icon: 'train',
    items: [['Jnanabharathi Metro Station', '0.05 km', '1 min'], ['Sattva Global City', '2 km', '5 min'], ['NICE Ring Road', '6 km', '12 min']],
  },
  {
    key: 'edu', label: 'Education', icon: 'school',
    items: [['Bangalore University Campus', 'Adjacent', 'Next door'], ['RV College of Engineering', '1.8 km', '5 min'], ['Orchid School', '2.5 km', '5 min'], ['Carmel Public School', '3.5 km', '5 min'], ['National Hill View School', '2.5 km', '10 min']],
  },
  {
    key: 'health', label: 'Healthcare', icon: 'hospital',
    items: [['Vijaya Hospital, Kengeri', '3 km', '5 min'], ['Sparsh Hospital, RR Nagar', '3 km', '10 min'], ['BGS Gleneagles Global Hospital', '5 km', '12 min'], ['Rajarajeshwari Medical College & Hospital', '6 km', '15 min']],
  },
  {
    key: 'shop', label: 'Shopping', icon: 'bag',
    items: [['Gopalan Arcade Mall', '1 km', '5 min'], ['Divinity Mall', '3 km', '5 min'], ['Orion Mall, Rajajinagar', '12 km', '30 min']],
  },
  {
    key: 'land', label: 'Landmarks', icon: 'temple',
    items: [['Rajarajeshwari Temple', '1.5 km', '5 min'], ['ISKCON Temple', '13 km', '30 min']],
  },
];

export const SPECS = [
  ['building', 'Structure', 'Frame, walls & finishes'],
  ['layers', 'Flooring', 'Living, bedrooms, wet areas'],
  ['home', 'Doors & Windows', 'Main door, internal, glazing'],
  ['sparkle', 'Electrical', 'Wiring, points, power backup'],
  ['pool', 'Plumbing & Sanitary', 'Fittings, fixtures, CP ware'],
  ['shield', 'Safety & Security', 'Access, surveillance, fire'],
];

export const PRICES = [
  { cfg: '3 BHK', types: 'Types A1 · A1_T · A2 · A2_T · RC', area: <><span>2,054 – 2,118</span> sq ft SBA</>, intent: 'Price – 3 BHK' },
  { cfg: '3 BHK + Staff', types: 'Types B1 · B2', area: <><span>2,519 – 2,529</span> sq ft SBA</>, intent: 'Price – 3 BHK + Staff', featured: 'Most spacious 3 BHK' },
  { cfg: '4 BHK + Staff', types: 'Types C · C_T', area: <>From <span>2,944</span> sq ft SBA</>, intent: 'Price – 4 BHK + Staff' },
];

/* cat: ext | int | site; size: hero | wide */
export const GALLERY = [
  { cat: 'ext', cap: 'Day elevation', img: 'Elevation-Day.webp', alt: 'Day elevation', w: 1400, h: 788, size: 'hero' },
  { cat: 'ext', cap: 'Night elevation', img: 'Elevation-Night_Cam.webp', alt: 'Night elevation', w: 1000, h: 1000 },
  { cat: 'int', cap: 'Living & dining', img: 'Living-Dining_renders.webp', alt: 'Living and dining', w: 1080, h: 720 },
  { cat: 'int', cap: 'Bedroom', img: 'bedroom-renders-1.webp', alt: 'Bedroom', w: 1080, h: 720 },
  { cat: 'int', cap: 'Kitchen', img: 'Kitchen_renders.webp', alt: 'Kitchen', w: 1080, h: 720 },
  { cat: 'ext', cap: 'Entrance & water body', img: 'entrance-water-body-renders.webp', alt: 'Entrance and water body', w: 1564, h: 880, size: 'wide' },
  { cat: 'ext', cap: 'Mysore Road frontage', img: 'Entry-1.webp', alt: 'Mysore Road frontage', w: 1440, h: 810 },
  { cat: 'ext', cap: 'Tree deck', img: 'Tree-deck.webp', alt: 'Tree deck', w: 1440, h: 810 },
  { cat: 'site', cap: 'Marketing office & guard house · Oct 2026', img: 'cu-oct-26-1.jpg', alt: 'Marketing office and guard house', w: 600, h: 400 },
  { cat: 'site', cap: 'Tower A · work in progress · Oct 2026', img: 'cu-oct-26-2.jpg', alt: 'Tower A work in progress', w: 600, h: 400 },
  { cat: 'site', cap: 'Tower A · non-tower area · Oct 2026', img: 'cu-oct-26-3.jpg', alt: 'Tower A non-tower area', w: 600, h: 400 },
  { cat: 'site', cap: 'Tower A view · Oct 2026', img: 'cu-oct-26-4.jpg', alt: 'Tower A view', w: 600, h: 400 },
];

export const WHY = [
  ['shield', 'Trusted & Compliant', 'RERA-registered projects with clear titles and verified approvals, so you can invest with peace of mind.'],
  ['receipt', 'Transparent Pricing', 'What we quote is what you pay — no hidden charges, no last-minute surprises at registration.'],
  ['scale', 'Legal Due Diligence', 'Every property passes a rigorous documentation and legal check before it reaches our portfolio.'],
  ['handshake', 'End-to-End Support', 'From the first site visit to final handover, a dedicated advisor stays with you at every step.'],
];

export const STEPS = [
  ['01', 'Discover & Consult', 'Share your budget and must-haves. We shortlist the Aaranya units that match your brief.'],
  ['02', 'Shortlist & Visit', 'Tour the site with our advisor, compare unit types and negotiate with full information.'],
  ['03', 'Secure & Move In', 'We handle the paperwork, registration and loan coordination, right through to handover.'],
];

export const FAQS = [
  ['Where is Sattva Aaranya located?', 'Sattva Aaranya is in Kenchenhalli, near Rajarajeshwari Nagar (RR Nagar), on Mysore Main Road, Bengaluru. It is about 1 minute (0.05 km) from Jnanabharathi Metro Station and right next to the Bangalore University campus.'],
  ['Who is the developer of Sattva Aaranya?', 'The project is developed by the Sattva Group.'],
  ['What configurations are available?', 'Sattva Aaranya offers 3 BHK and 4 BHK residences. The published floor plans include 3 BHK + 3T (Types A1, A1_T, A2, A2_T), 3 BHK + 4T (Type RC), 3 BHK + 5T + Staff (Types B1, B2) and 4 BHK + 6T + Staff (Types C, C_T), ranging from 2,054 sq ft to 2,944 sq ft super built-up area.'],
  ['What is the starting price of Sattva Aaranya?', 'Prices start from ₹3.16 Cr onwards. Unit-wise prices vary by type, tower, floor and facing. Request the latest cost sheet for exact figures.'],
  ['Is Sattva Aaranya RERA registered?', 'Yes. The Karnataka RERA registration number is PRM/KA/RERA/1251/310/PR/241225/008358.'],
  ['How many units are there and when is possession?', 'The project has 418 units across three towers (A, B and C). Possession is listed for January 2031. Please confirm the latest timeline with your advisor.'],
  ['What amenities does the project offer?', 'Highlights include a 35-metre infinity pool at P3 level, family and children’s pools, amphitheatre, dome, bar lounge, summer lounge, tree deck, party lawn, indoor games, badminton court, yoga, outdoor gym, kids’ play areas and a temple. The master plan lists 47 landscape and leisure features in all.'],
  ['How can I book a site visit?', 'Fill in the form on this page, call +91 95357 71316 or WhatsApp us. A Living Homez advisor will confirm a slot and meet you at the Aaranya site office.'],
];

/*
 * Verified buyer reviews for landing page 2. Leave empty until the client
 * supplies real ones; the page then shows the Living Homez rating instead.
 * Shape: { name: 'R. Kumar', meta: 'Bought a 3 BHK, 2026', text: '...' }
 */
export const TESTIMONIALS_V2 = [];
