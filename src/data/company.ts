export interface ReviewItem {
  id: string;
  author: string;
  initial: string;
  location: string;
  date: string;
  product: string;
  rating: number;
  comment?: string;
  badges: ('Response' | 'Quality' | 'Delivery')[];
}

export interface VideoDemo {
  id: string;
  youtubeId: string;
  title: string;
  category: string;
  productId: string;
  durationLabel: string;
}

export const COMPANY_INFO = {
  name: 'J.P.S. Industries',
  shortName: 'JPS Industries',
  tagline: 'Precision Commercial Food Processing & Kitchen Machinery',
  established: 2006,
  logoUrl: 'https://5.imimg.com/data5/YQ/KN/MY-41020071/jps-stone-works-120x120.jpg',
  locationShort: 'Pappanaickenpalayam, Coimbatore, Tamil Nadu',
  address: '61, Jothinagar, Pappanaickenpalayam, Coimbatore - 641037, Tamil Nadu, India',
  registeredAddress: '62, Jothi Nagar, Pappanaickenpalayam, Coimbatore - 641037, Tamil Nadu, India',
  mapsUrl: 'https://www.google.com/maps?q=11.01911200,76.98740000',
  coordinates: { lat: 11.019112, lng: 76.9874 },
  phone: '08043885318',
  whatsappNumber: '9629234556',
  whatsappE164: '919629234556',
  whatsappDisplay: '+91 96292 34556',
  responseRate: '74% Response Rate',
  manager: 'Santhosh (Manager)',
  ceo: 'Senthilkumar Kavitha',
  natureOfBusiness: 'Manufacturer, Exporter, Wholesaler & Retailer',
  additionalBusiness: ['Factory / Manufacturing', 'Retail Business'],
  employees: 'Upto 10 People',
  legalStatus: 'Proprietorship',
  annualTurnover: '40 L - 1.5 Cr',
  gstNo: '33ASAPK7515L1ZQ',
  gstDate: '01-07-2017',
  iecCode: 'ASAPK7515L',
  banker: 'Karur Vysya Bank',
  brands: ['Lakshmi', 'JPS'],
  exportPercentage: 'Upto 20%',
  topExportCountry: 'Nepal',
  exportCountries: [
    'United Kingdom',
    'United States of America',
    'Kuwait',
    'Saudi Arabia',
    'Nepal',
    'Thailand',
    'Sri Lanka',
  ],
  paymentModes: ['Cash', 'Cheque', 'DD', 'Online'],
  shipmentModes: ['By Road', 'By Cargo', 'By Sea'],
  overview:
    'Commenced in the year 2006 at Coimbatore, Tamil Nadu, J.P.S. Industries is a Sole Proprietorship organization engaged as a trusted manufacturer, exporter, wholesaler, and retailer of Commercial Wet Grinders, Chicken Feather Cleaning Machines, Rotary Drum Roasters, Murukku Making Machines, Cutting Machines, Batter Mixers, Automatic Chapati Making Plants, Stainless Steel Potato Peelers, Rice Washers, and Namkeen Machinery.',
  mentorNote:
    'Under the direction of our mentor, Mr. Santhosh, we have built a loyal domestic and international clientele through engineering craftsmanship, ethical business practices, and responsive service.',
  whyUs: [
    {
      title: 'Food-Grade SS 304 & 202',
      description: 'Hygienic, corrosion-resistant stainless steel construction engineered for continuous commercial operation.',
    },
    {
      title: 'Prompt Global Shipment',
      description: 'Flexible logistics via Road, Air Cargo, and Sea Freight to 7+ export markets worldwide.',
    },
    {
      title: '1-Year Warranty & Support',
      description: 'Backed by industrial-grade motors (Godrej / Crompton), Timken/SKF bearings, and reliable after-sales support.',
    },
    {
      title: 'Factory-Direct Pricing',
      description: 'Manufactured in our Pappanaickenpalayam, Coimbatore facility with rigorous quality inspection before dispatch.',
    },
    {
      title: 'Custom Capacities Built to Order',
      description: 'Scalable batch capacities from 5L kitchen units to 100 kg industrial roasters and 1000 rotis/hr plants.',
    },
    {
      title: 'TrustSeal Verified Manufacturer',
      description: 'Verified GST & IEC credentials since 2006 with 100% user-rated response and product quality.',
    },
  ],
  infrastructure: {
    description:
      'Facilitated with a modern manufacturing base in Coimbatore, our facility is equipped with precision fabrication machinery and segmented into dedicated production, quality testing, sales, logistics, and warehousing units. Every machine undergoes thorough load and safety inspection prior to dispatch.',
    warehouseDescription:
      'Our flexible, modern warehousing facility handles finished machinery inventory and spare parts to guarantee quick turnaround and secure export-ready packaging.',
    infraImage: 'https://5.imimg.com/data5/SELLER/Default/2021/7/KV/EW/JR/41020071/20210714-105711-1000x1000.jpg',
    warehouseImage: 'https://5.imimg.com/data5/SELLER/Default/2021/7/NP/HD/NF/41020071/20210714-105552-1000x1000.jpg',
  },
  ratings: {
    overall: 4.1,
    totalUsers: 39,
    breakdown: [
      { stars: 5, percent: 59 },
      { stars: 4, percent: 10 },
      { stars: 3, percent: 15 },
      { stars: 2, percent: 3 },
      { stars: 1, percent: 13 },
    ],
    satisfaction: [
      { label: 'Response', percent: 100 },
      { label: 'Quality', percent: 100 },
      { label: 'Delivery', percent: 66 },
    ],
  },
};

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Ujjwal Pasari',
    initial: 'U',
    location: 'Gurgaon, Haryana',
    date: '12-Nov-26',
    product: 'Tilting Wet Grinder',
    rating: 5,
    comment: 'Very good experience, very responsive and good pricing as well!',
    badges: ['Response', 'Quality', 'Delivery'],
  },
  {
    id: 'rev-2',
    author: 'ARIPRASAD',
    initial: 'A',
    location: 'Cuddalore, Tamil Nadu',
    date: '10-Aug-21',
    product: 'Chicken Feather Cleaning Machine',
    rating: 5,
    comment:
      'Wow super sir, nice doing business with you. You have sent the products on time. The quality of the product was much better than what I expected. Looking forward to do business with you in the near future.',
    badges: ['Response', 'Quality', 'Delivery'],
  },
  {
    id: 'rev-3',
    author: 'Victor Samuel Raja M',
    initial: 'V',
    location: 'Coimbatore, Tamil Nadu',
    date: '06-Oct-23',
    product: 'Commercial Machinery',
    rating: 5,
    comment: 'Very nice service and comfortable to deal with. Keep rocking JP!',
    badges: ['Response', 'Quality'],
  },
  {
    id: 'rev-4',
    author: 'Veerateja Gudipadu',
    initial: 'V',
    location: 'Kurnool, Andhra Pradesh',
    date: '09-Dec-26',
    product: 'Commercial Wet Grinder',
    rating: 5,
    badges: ['Response', 'Quality'],
  },
  {
    id: 'rev-5',
    author: 'Ritesh Naik',
    initial: 'R',
    location: 'Ponda, Goa',
    date: '15-Sep-24',
    product: 'Commercial Wet Grinder',
    rating: 5,
    comment: 'Good service and reliable build quality.',
    badges: ['Response', 'Quality'],
  },
  {
    id: 'rev-6',
    author: 'Mahmuod Karkuosh',
    initial: 'M',
    location: 'Turkey',
    date: '31-Dec-21',
    product: 'Commercial Kitchen Equipment',
    rating: 5,
    badges: ['Response', 'Quality', 'Delivery'],
  },
  {
    id: 'rev-7',
    author: 'Kiran Kumar',
    initial: 'K',
    location: 'Kuwait',
    date: '27-Feb-22',
    product: 'Rice Washer',
    rating: 5,
    badges: ['Response'],
  },
  {
    id: 'rev-8',
    author: 'MARSHAL',
    initial: 'M',
    location: 'Coimbatore, Tamil Nadu',
    date: '10-Aug-21',
    product: 'Chicken Feather Cleaning Machine',
    rating: 5,
    comment: 'Great response, quality and timely delivery.',
    badges: ['Response', 'Quality', 'Delivery'],
  },
  {
    id: 'rev-9',
    author: 'Jayaraj',
    initial: 'J',
    location: 'Coimbatore, Tamil Nadu',
    date: '13-Aug-25',
    product: 'Poultry Killing Cone',
    rating: 5,
    badges: ['Quality'],
  },
];

export const PRODUCT_VIDEOS: VideoDemo[] = [
  {
    id: 'vid-1',
    youtubeId: 'vrbRjic9KSc',
    title: 'Multipurpose Roasting Machine',
    category: 'Commercial Wet Grinder & Roasters',
    productId: 'multipurpose-roasting-machine',
    durationLabel: 'Live Factory Demo',
  },
  {
    id: 'vid-2',
    youtubeId: '4rPzRdcC7UM',
    title: 'Commercial Kitchen Wet Grinder',
    category: 'Commercial Wet Grinder',
    productId: 'commercial-kitchen-wet-grinder',
    durationLabel: 'Grinding Trial',
  },
  {
    id: 'vid-3',
    youtubeId: 'NBl6fBDAFrU',
    title: 'Rotary Drum Roaster',
    category: 'Roasting Machine',
    productId: 'rotary-drum-roaster',
    durationLabel: 'Uniform Roasting',
  },
  {
    id: 'vid-4',
    youtubeId: 'aaE38YQ1ys8',
    title: 'Stainless Steel 100 kg Rotary Drum Roaster',
    category: 'Roasting Machine',
    productId: 'ss-100kg-rotary-drum-roaster',
    durationLabel: 'Heavy Duty 100 KG',
  },
  {
    id: 'vid-5',
    youtubeId: 'iiG28uNriFQ',
    title: '30 Litre Stainless Steel Tilting Wet Grinder',
    category: 'Commercial Wet Grinder',
    productId: '30ltr-ss-commercial-wet-grinder',
    durationLabel: '3 HP Three Phase',
  },
  {
    id: 'vid-6',
    youtubeId: '5y4QNqLDUsA',
    title: '20 Litre Commercial Wet Grinder',
    category: 'Commercial Wet Grinder',
    productId: 'commercial-wet-grinder-20-litres',
    durationLabel: 'Tilting Mechanism',
  },
];

export interface WhatsAppEnquiryParams {
  product?: string;
  category?: string;
  price?: string;
  name?: string;
  phone?: string;
  capacity?: string;
  phase?: string;
  message?: string;
}

export function buildWhatsAppMessage(params: WhatsAppEnquiryParams = {}): string {
  const lines: string[] = ['*Hello J.P.S. Industries (Coimbatore),*', 'I would like to enquire about:'];

  if (params.product) lines.push(`• *Machine:* ${params.product}`);
  if (params.category) lines.push(`• *Category:* ${params.category}`);
  if (params.price) lines.push(`• *Listed Price:* ${params.price}`);
  if (params.capacity) lines.push(`• *Capacity / Qty:* ${params.capacity}`);
  if (params.phase) lines.push(`• *Power / Heating:* ${params.phase}`);
  if (params.name) lines.push(`• *Name:* ${params.name}`);
  if (params.phone) lines.push(`• *Phone:* ${params.phone}`);
  if (params.message) lines.push(`• *Requirement:* ${params.message}`);

  if (lines.length === 2) {
    lines.push('• Commercial food processing machinery pricing & catalogue details.');
  }

  lines.push('', 'Please share the best factory quotation and availability.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(params: WhatsAppEnquiryParams = {}): string {
  const text = encodeURIComponent(buildWhatsAppMessage(params));
  return `https://wa.me/${COMPANY_INFO.whatsappE164}?text=${text}`;
}

