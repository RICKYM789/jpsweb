export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  rawName: string;
  categorySlug: string;
  categoryName: string;
  priceDisplay: string;
  priceNumeric: number;
  unit: string;
  specs: ProductSpec[];
  description: string;
  images: string[];
  youtubeId?: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  productCount: number;
  coverImage: string;
}

export const CATEGORIES: Category[] = [
  {
    "slug": "commercial-wet-grinder",
    "name": "Commercial Wet Grinder",
    "description": "Our range of products include multipurpose roasting machine, commercial kitchen wet grinder, idli dosa batter machine, 20 litrestilting wet grinder, 7 litres commercial tilting wet grinder and 10 litres tilting wet grinder.",
    "productCount": 15,
    "coverImage": "https://5.imimg.com/data5/ANDROID/Default/2026/9/648225669/RB/KS/WC/41020071/prod-20260928-1405497289617276613325896-jpg-500x500.jpg"
  },
  {
    "slug": "roasting-machine",
    "name": "Roasting Machine",
    "description": "Leading Manufacturer of rotary drum roaster, stainless steel 100 kg rotary drum roaster machine, peanuts and dry fruits roaster machine, dry fruit roaster and makhana roaster machine from Coimbatore.",
    "productCount": 5,
    "coverImage": "https://5.imimg.com/data5/ANDROID/Default/2026/9/646815458/UM/PW/VZ/41020071/product-jpeg-500x500.jpg"
  },
  {
    "slug": "chicken-feather-machine",
    "name": "Chicken Feather Machine",
    "description": "Prominent & Leading Manufacturer from Coimbatore, we offer hydrebad chicken feather cleaning machine, 5 birds chicken feather cleaning machine and 3 birds chicken defeathering machine.",
    "productCount": 3,
    "coverImage": "https://5.imimg.com/data5/SELLER/Default/2021/7/TB/ME/MM/41020071/ss-chicken-feather-cleaning-machine-500x500.jpg"
  },
  {
    "slug": "potato-peeler-machine",
    "name": "Potato Peeler Machine",
    "description": "Our range of products include 10 kg stainless steel potato peeler machine, 15 kg potato peeler machine and 20 kg potato peeler machine.",
    "productCount": 3,
    "coverImage": "https://5.imimg.com/data5/SELLER/Default/2021/7/FO/XJ/IO/41020071/stainless-steel-potato-peeler-machine-500x500.jpg"
  },
  {
    "slug": "wet-grinder",
    "name": "Wet Grinder",
    "description": "Providing you the best range of commercial tilting wet grinder and 15 litres tilting wet grinder with effective & timely delivery.",
    "productCount": 2,
    "coverImage": "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667393/NW/TV/CF/41020071/product-jpeg-500x500.jpg"
  },
  {
    "slug": "cutting-machines",
    "name": "Cutting Machines",
    "description": "Prominent & Leading Manufacturer from Coimbatore, we offer chicken cutting machine and vegetable cutting machine.",
    "productCount": 2,
    "coverImage": "https://5.imimg.com/data5/SELLER/Default/2021/7/TR/ER/JA/41020071/chicken-cutting-machine-500x500.jpg"
  },
  {
    "slug": "batter-mixer-machine",
    "name": "Batter Mixer Machine",
    "description": "Offering you a complete choice of products which include batter mixer machine.",
    "productCount": 1,
    "coverImage": "https://5.imimg.com/data5/SELLER/Default/2021/7/QP/YU/RN/41020071/batter-mixer-machine-500x500.jpg"
  },
  {
    "slug": "chapati-making-plant",
    "name": "Chapati Making Plant",
    "description": "Leading Manufacturer of automatic chapati making machine from Coimbatore.",
    "productCount": 1,
    "coverImage": "https://5.imimg.com/data5/ANDROID/Default/2026/11/664937399/RT/ML/TS/41020071/product-jpeg-500x500.jpg"
  },
  {
    "slug": "rice-washer",
    "name": "Rice Washer",
    "description": "Prominent & Leading Manufacturer from Coimbatore, we offer rice washer machine.",
    "productCount": 1,
    "coverImage": "https://5.imimg.com/data5/SELLER/Default/2021/7/JW/OA/NU/41020071/rice-washer-500x500.jpg"
  },
  {
    "slug": "stainless-steel-blender",
    "name": "Stainless Steel Blender",
    "description": "Leading Manufacturer of round chicken killing cone from Coimbatore.",
    "productCount": 1,
    "coverImage": "https://5.imimg.com/data5/SELLER/Default/2021/7/QP/JN/WE/41020071/chicken-killing-cone-500x500.jpg"
  },
  {
    "slug": "industrial-roasters",
    "name": "Industrial Roasters",
    "description": "Our product range includes a wide range of uruli roaster machine.",
    "productCount": 1,
    "coverImage": "https://5.imimg.com/data5/ANDROID/Default/2021/12/OY/PU/NE/41020071/product-jpeg-500x500.jpg"
  },
  {
    "slug": "fruit-and-vegetable-pulper-machine",
    "name": "Fruit And Vegetable Pulper Machine",
    "description": "Manufacturer of a wide range of products which include ss pulper machine.",
    "productCount": 1,
    "coverImage": "https://5.imimg.com/data5/ANDROID/Default/2022/9/VK/QH/SW/41020071/product-jpeg-500x500.jpg"
  },
  {
    "slug": "electric-drum-roaster",
    "name": "Electric Drum Roaster",
    "description": "Pioneers in the industry, we offer makhana drum roaster from India.",
    "productCount": 1,
    "coverImage": "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667218/GE/NL/JP/41020071/product-jpeg-500x500.jpg"
  },
  {
    "slug": "masala-mixture-machine",
    "name": "Masala Mixture Machine",
    "description": "Our product range includes a wide range of masala mixing machine.",
    "productCount": 1,
    "coverImage": "https://5.imimg.com/data5/ANDROID/Default/2022/3/BW/UD/XF/41020071/product-jpeg-500x500.jpg"
  },
  {
    "slug": "new-items",
    "name": "New Items",
    "description": "Our product range includes a wide range of besan mixing machine, automatic chapati making machine, atta kneader machine, murrukku maavu mixing machine and automatic vada making machine.",
    "productCount": 5,
    "coverImage": "https://5.imimg.com/data5/ANDROID/Default/2026/5/609738336/MI/UG/KS/41020071/product-jpeg-500x500.jpg"
  }
];

export const PRODUCTS: Product[] = [
  {
    "id": "multipurpose-roasting-machine",
    "name": "Multipurpose Roasting Machine",
    "rawName": "Multipurpose Roasting Machine",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹50,000",
    "priceNumeric": 50000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Capacity",
        "value": "10 kg"
      },
      {
        "label": "Heating Type",
        "value": "Gas"
      },
      {
        "label": "Machine Type",
        "value": "Rotary Drum"
      },
      {
        "label": "Application",
        "value": "Almond Roasting, Peanut Roasting, Seed Roasting, Mixed Dry Fruit, Raisin Roasting, Pista Roasting, Kaju Masala, Cashew Roasting"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Capacity Per Hour",
        "value": "20 kg/hr"
      },
      {
        "label": "Motor Power",
        "value": "0.5 HP (0.37 kW)"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      }
    ],
    "description": "Our Multipurpose Roaster is a heavy-duty commercial roasting machine designed for efficient and uniform roasting of various food products. Available in capacities from 10 kg to 100 kg per batch, it features gas-operated heating with electric-powered drum rotation for consistent roasting performance. The rotating drum ensures even heat distribution and thorough roasting, making it suitable for peanuts, groundnuts, spices, grains, namkeen and other food products. Manufactured with a robust construction, the machine is designed for reliable performance, easy operation and continuous commercial use in hotels, restaurants, food processing units and commercial kitchens.",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/9/648225669/RB/KS/WC/41020071/prod-20260928-1405497289617276613325896-jpg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/9/648226439/AA/VE/BH/41020071/prod-20260928-1407124385999974686259868-jpg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/9/648226442/BW/BS/GY/41020071/prod-20260928-1407122069299154610420290-jpg-500x500.jpg"
    ],
    "youtubeId": "vrbRjic9KSc"
  },
  {
    "id": "commercial-kitchen-wet-grinder",
    "name": "Commercial Kitchen Wet Grinder",
    "rawName": "Commercial Kitchen Wet Grinder",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹17,000",
    "priceNumeric": 17000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Capacity",
        "value": "7 L (3.5 kg)"
      },
      {
        "label": "Grinder Type",
        "value": "Conventional (Fixed)"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Motor Power",
        "value": "1 HP"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Body Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Warranty",
        "value": "1 Year"
      }
    ],
    "description": "Product Name: Conventional Single Stone Wet Grinder\n\nJPS Industries offers a high-quality Conventional Single Stone Wet Grinder, designed for efficient and uniform grinding of rice, urad dal, and other food ingredients. Built with a durable construction and powerful motor, this grinder delivers smooth and consistent batter, making it ideal for commercial kitchens, hotels, restaurants, catering businesses, and household use.\n\nKey Features:\n\n- Single high-quality grinding stone\n- Powerful and efficient motor\n- Smooth and uniform batter grinding\n- Heavy-duty and durable construction\n- Easy operation and maintenance\n- Suitable for continuous grinding applications\n- Ideal for commercial and domestic use\n\nApplications: Idli batter, dosa batter, rice grinding, urad dal grinding, and other wet grinding requirements.\n\nManufacturer: JPS Industries\nLocation: Coimbatore, Tamil Nadu, India\nWebsite: www.jpsindustries.in",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667544/QQ/GX/IE/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667551/MJ/AA/RW/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/659353993/FB/ZI/AB/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/659354002/LT/VP/NE/41020071/product-500x500.jpg"
    ],
    "youtubeId": "4rPzRdcC7UM"
  },
  {
    "id": "idli-dosa-batter-machine",
    "name": "Idli Dosa Batter Machine",
    "rawName": "Idli Dosa Batter Machine",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹27,000",
    "priceNumeric": 27000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Motor Power",
        "value": "1.5 kW (2 HP)"
      },
      {
        "label": "Machine Type",
        "value": "Instant"
      },
      {
        "label": "Capacity",
        "value": "60kg/hour"
      },
      {
        "label": "Operation Mode",
        "value": "Automatic"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      },
      {
        "label": "Type",
        "value": "Instant Grinder"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Body Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Voltage",
        "value": "220 V"
      },
      {
        "label": "Application",
        "value": "Idli Batter, Dosa Batter"
      },
      {
        "label": "Grade",
        "value": "Automatic"
      },
      {
        "label": "Motor",
        "value": "2 Hp"
      },
      {
        "label": "Frequency",
        "value": "1440 rpm"
      },
      {
        "label": "Warranty",
        "value": "1 year"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      }
    ],
    "description": "We are one of the best supplier for the manufacturing of Instant Rice Wet Grinder in Coimbatore. Our machine is manufactured by our skilled labours and technical team under the supervision of the quality control department in order to ensure the safety as we are very much concerned about our customer's safety on production of their output.",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/8/YF/KT/OE/41020071/20201013-143256-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2021/8/PD/WV/KH/41020071/img-20180604-wa0073-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567779683/OF/KI/AN/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "20-litrestilting-wet-grinder",
    "name": "20 Litres Tilting Wet Grinder",
    "rawName": "20 LitresTilting Wet Grinder",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹36,000",
    "priceNumeric": 36000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Motor Power",
        "value": "2 HP"
      },
      {
        "label": "Capacity",
        "value": "20 L"
      },
      {
        "label": "Voltage",
        "value": "220 V"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      },
      {
        "label": "Type",
        "value": "Tilting"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Grade",
        "value": "Automatic"
      },
      {
        "label": "Motor",
        "value": "2 Hp"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Revoultions",
        "value": "1440 rpm"
      },
      {
        "label": "Frequency",
        "value": "50 Hz"
      },
      {
        "label": "Warranty",
        "value": "1 year"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      }
    ],
    "description": "We are instrumental in offering  Commercial Tilting Wet Grinder to our clients. Our range can be availed in different capacities as per the client. Variety of grains and other eatables can be grinded quite easily using sophisticated tools and components. It requires least amount of maintenance and is free from defects. Last but not the least; Commercial Tilting Grinder offered by us is available at nominal price.Features :\n\nEasy to install\nNatural Black stone\nquick operation\ncoconut scrapper option",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/8/KU/DL/RV/41020071/20-litres-commercial-tilting-wet-grinder-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567775291/HN/BX/AQ/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567775292/MF/BO/KU/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "7-litres-commercial-tilting-wet-grinder",
    "name": "7 Litres Commercial Tilting Wet Grinder",
    "rawName": "7 Litres Commercial Tilting Wet Grinder",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹27,000",
    "priceNumeric": 27000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Capacity",
        "value": "7 L"
      },
      {
        "label": "Motor Power",
        "value": "1 HP"
      },
      {
        "label": "Voltage",
        "value": "220 V"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      },
      {
        "label": "Type",
        "value": "Tilting"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Drum Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Grade",
        "value": "Manual"
      },
      {
        "label": "Motor",
        "value": "1 Hp"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Revoultions",
        "value": "1440rpm"
      },
      {
        "label": "Frequency",
        "value": "50 Hz"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      }
    ],
    "description": "We are instrumental in offering  Commercial Tilting Wet Grinder to our clients. Our range can be availed in different capacities as per the client. Variety of grains and other eatables can be grinded quite easily using sophisticated tools and components. It requires least amount of maintenance and is free from defects. Last but not the least; Commercial Tilting Grinder offered by us is available at nominal price.\n\nFeatures :\n\n\nEasy to install\n\nNatural Black stone\n\nquick operation\n\ncoconut scrapper option",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/8/TT/NV/QV/41020071/5litres-commercial-tilting-wet-grinder-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567775194/MR/ED/SZ/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567775198/IY/BB/SA/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "10-litres-tilting-wet-grinder",
    "name": "10 Litres Tilting Wet Grinder",
    "rawName": "10 Litres Tilting Wet Grinder",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹30,000",
    "priceNumeric": 30000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Voltage",
        "value": "220v"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      },
      {
        "label": "Capacity",
        "value": "10L"
      },
      {
        "label": "Type",
        "value": "Tilting"
      },
      {
        "label": "Motor Power",
        "value": "1 hp"
      },
      {
        "label": "Grinding Time",
        "value": "30 min"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      },
      {
        "label": "SS Grade",
        "value": "202ss"
      }
    ],
    "description": "We are instrumental in offering  Commercial Tilting Wet Grinder to our clients. Our range can be availed in different capacities as per the client. Variety of grains and other eatables can be grinded quite easily using sophisticated tools and components. It requires least amount of maintenance and is free from defects. Last but not the least; Commercial Tilting Grinder offered by us is available at nominal price.\nFeatures :\n\nEasy to install\n\nNatural Black stone\n\nquick operation\n\ncoconut scrapper option",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/8/PQ/UN/MC/41020071/img-20191008-120343-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567775025/RB/GW/PU/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567775033/ID/TB/RK/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "5litres-commercial-tilting-wet-grinder",
    "name": "5 Litres Commercial Tilting Wet Grinder",
    "rawName": "5Litres Commercial Tilting Wet Grinder",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹25,000",
    "priceNumeric": 25000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Capacity",
        "value": "5 L"
      },
      {
        "label": "Motor Power",
        "value": "0.5 HP"
      },
      {
        "label": "Voltage",
        "value": "220 V"
      },
      {
        "label": "Type",
        "value": "Tilting"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Drum Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Power",
        "value": "0.5 hp"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Revoultions",
        "value": "1440 rpm"
      },
      {
        "label": "Frequency",
        "value": "50 Hz"
      },
      {
        "label": "Warranty",
        "value": "1 Year"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      }
    ],
    "description": "We are instrumental in offering  Commercial Tilting Wet Grinder to our clients. Our range can be availed in different capacities as per the client. Variety of grains and other eatables can be grinded quite easily using sophisticated tools and components. It requires least amount of maintenance and is free from defects. Last but not the least; Commercial Tilting Grinder offered by us is available at nominal price.\n\nFeatures :\n\n\nEasy to install\n\nNatural Black stone\n\nquick operation\n\ncoconut scrapper option",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/8/PQ/UN/MC/41020071/img-20191008-120343-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567774237/EK/HY/LC/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567774245/KY/LO/GT/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567774246/FU/UT/KC/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "5l-commercial-wet-grinder",
    "name": "5L Commercial Wet Grinder",
    "rawName": "5l Commercial Wet Grinder",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹13,000",
    "priceNumeric": 13000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Capacity(Litre)",
        "value": "5 Litre"
      },
      {
        "label": "Capacity",
        "value": "5 L"
      },
      {
        "label": "Grinder Type",
        "value": "Conventional (Fixed)"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      },
      {
        "label": "Motor Power",
        "value": "0.5 HP"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Power",
        "value": "1 HP"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Grade",
        "value": "Automatic"
      },
      {
        "label": "Grinding Time",
        "value": "30 min"
      },
      {
        "label": "Voltage",
        "value": "230 V"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      },
      {
        "label": "Automation Grade",
        "value": "Semi Automatic"
      }
    ],
    "description": "Ideal for commercial use\nLarge capacity\ncoconut scrapper option.\nMade in India.\n15 Years Experience\n1 Year Warranty.\nCompact Design\nEasy to use",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/7/JB/OV/MO/41020071/commercial-wet-grinder-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/2/584391221/PO/LY/IG/41020071/product-jpeg-500x500.jpg"
    ],
    "youtubeId": "JThOuSG98Tc"
  },
  {
    "id": "commercial-tilting-wet-grinder",
    "name": "Commercial Tilting Wet Grinder",
    "rawName": "Commercial Tilting Wet Grinder",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹25,000",
    "priceNumeric": 25000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Capacity",
        "value": "5 L (2.5 kg)"
      },
      {
        "label": "Type",
        "value": "Tilting"
      },
      {
        "label": "Grinder Type",
        "value": "Tilting"
      },
      {
        "label": "Voltage",
        "value": "240 V"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Motor Power",
        "value": "1.0 hp"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Drum Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Motor",
        "value": "1.0 hp"
      },
      {
        "label": "Power",
        "value": "240 W"
      },
      {
        "label": "Rotation Speed",
        "value": "1440 rpm"
      },
      {
        "label": "Grinding Method",
        "value": "Wet"
      }
    ],
    "description": "We are instrumental in offering  Commercial Tilting Wet Grinder to our clients. Our range can be availed in different capacities as per the client. Variety of grains and other eatables can be grinded quite easily using sophisticated tools and components. It requires least amount of maintenance and is free from defects. Last but not the least; Commercial Tilting Grinder offered by us is available at nominal price.\nFeatures :\nEasy to install\nNatural Black stone\nquick operation\ncoconut scrapper option",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667393/NW/TV/CF/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667403/SR/YS/ZM/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667404/UW/UF/NJ/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667408/HI/PZ/UF/41020071/product-500x500.jpg"
    ]
  },
  {
    "id": "commercial-wet-grinder",
    "name": "Commercial Wet Grinder",
    "rawName": "Commercial Wet Grinder",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹45,000",
    "priceNumeric": 45000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Capacity",
        "value": "25 L"
      },
      {
        "label": "Grinder Type",
        "value": "Tilting Wet Grinder"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Motor Power",
        "value": "2 HP"
      },
      {
        "label": "Phase",
        "value": "Three Phase"
      }
    ],
    "description": "25 Litre Tilting Wet Grinder – Product Description\n\nThe 25 Litre Tilting Wet Grinder is a high-performance commercial food processing machine designed for efficient and hygienic grinding of rice, urad dal, and other food ingredients. Its tilting mechanism allows easy removal of batter without manual lifting, ensuring convenient operation and reduced labour.\n\nDesigned for hotels, restaurants, catering units, commercial kitchens, and food processing industries, this machine delivers consistent grinding performance with reliable operation.\n\nKey Features:\n\n- 25 Litre grinding capacity\n- Easy-to-operate tilting mechanism\n- Efficient and uniform grinding performance\n- Heavy-duty construction for commercial use\n- Easy batter discharge and handling\n- User-friendly operation\n- Suitable for continuous commercial applications\n- Easy to clean and maintain\n\nApplications:\n\n- Idli and dosa batter preparation\n- Rice and urad dal grinding\n- Hotels and restaurants\n- Catering services\n- Commercial food production units\n\nJPS Industries – Coimbatore, Tamil Nadu\n\nManufacturer of commercial kitchen and food processing machinery.",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657666616/QB/JP/IK/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657666646/ZQ/CW/KP/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657666649/TS/TN/NC/41020071/product-500x500.jpg"
    ],
    "youtubeId": "bqFNU0jziFk"
  },
  {
    "id": "30ltr-stainless-steel-commercial-wet-grinder",
    "name": "30Ltr Stainless Steel Commercial Wet Grinder",
    "rawName": "30Ltr Stainless Steel Commercial Wet Grinder",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹80,000",
    "priceNumeric": 80000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Capacity",
        "value": "30 L (15 kg)"
      },
      {
        "label": "Grinder Type",
        "value": "Tilting Wet Grinder"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Motor Power",
        "value": "3 HP"
      },
      {
        "label": "Phase",
        "value": "Three Phase"
      }
    ],
    "description": "30 Litre Tilting Wet Grinder – Product Description\n\nThe 30 Litre Tilting Wet Grinder is a high-performance commercial food processing machine designed for efficient and hygienic grinding of rice, urad dal, and other food ingredients. Its tilting mechanism allows easy removal of batter without manual lifting, ensuring convenient operation and reduced labour.\n\nDesigned for hotels, restaurants, catering units, commercial kitchens, and food processing industries, this machine delivers consistent grinding performance with reliable operation.\n\nKey Features:\n\n- 30 Litre grinding capacity\n- Easy-to-operate tilting mechanism\n- Efficient and uniform grinding performance\n- Heavy-duty construction for commercial use\n- Easy batter discharge and handling\n- User-friendly operation\n- Suitable for continuous commercial applications\n- Easy to clean and maintain\n\nApplications:\n\n- Idli and dosa batter preparation\n- Rice and urad dal grinding\n- Hotels and restaurants\n- Catering services\n- Commercial food production units\n\nJPS Industries – Coimbatore, Tamil Nadu\n\nManufacturer of commercial kitchen and food processing machinery.",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657666282/OC/OX/JT/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657666311/QR/PN/UW/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657666312/WL/WR/XX/41020071/product-500x500.jpg"
    ],
    "youtubeId": "iiG28uNriFQ"
  },
  {
    "id": "commercial-wet-grinder-20-litres",
    "name": "Commercial Wet Grinder 20 Litres",
    "rawName": "Commercial Wet Grinder 20 Litres",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹36,000",
    "priceNumeric": 36000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Capacity",
        "value": "20 L (10 kg)"
      },
      {
        "label": "Grinder Type",
        "value": "Tilting Wet Grinder"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Motor Power",
        "value": "2 HP"
      },
      {
        "label": "Phase",
        "value": "Three Phase"
      },
      {
        "label": "Warranty",
        "value": "1 Year"
      }
    ],
    "description": "20 Litre Tilting Wet Grinder – Product Description\n\nThe 20 Litre Tilting Wet Grinder is a high-performance commercial food processing machine designed for efficient and hygienic grinding of rice, urad dal, and other food ingredients. Its tilting mechanism allows easy removal of batter without manual lifting, ensuring convenient operation and reduced labour.\n\nDesigned for hotels, restaurants, catering units, commercial kitchens, and food processing industries, this machine delivers consistent grinding performance with reliable operation.\n\nKey Features:\n\n- 20 Litre grinding capacity\n- Easy-to-operate tilting mechanism\n- Efficient and uniform grinding performance\n- Heavy-duty construction for commercial use\n- Easy batter discharge and handling\n- User-friendly operation\n- Suitable for continuous commercial applications\n- Easy to clean and maintain\n\nApplications:\n\n- Idli and dosa batter preparation\n- Rice and urad dal grinding\n- Hotels and restaurants\n- Catering services\n- Commercial food production units\n\nJPS Industries – Coimbatore, Tamil Nadu\n\nManufacturer of commercial kitchen and food processing machinery.",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/659393625/IQ/BL/NB/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/659393641/KR/ZH/MT/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/659393644/TZ/AI/KY/41020071/product-500x500.jpg"
    ],
    "youtubeId": "5y4QNqLDUsA"
  },
  {
    "id": "10-litre-commercial-wet-grinder",
    "name": "10 Litre Commercial Wet Grinder",
    "rawName": "10 Litre Commercial Wet Grinder",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹30,000",
    "priceNumeric": 30000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Capacity",
        "value": "10 L (5 kg)"
      },
      {
        "label": "Grinder Type",
        "value": "Tilting Wet Grinder"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Motor Power",
        "value": "1 HP"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Warranty",
        "value": "1 Year"
      }
    ],
    "description": "",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/660532696/HJ/FZ/OB/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/660532703/GE/XD/IB/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/660532705/DZ/NC/OE/41020071/product-500x500.jpg"
    ],
    "youtubeId": "Pn0B4vH62a4"
  },
  {
    "id": "stainless-steel-instant-rice-wet-grinder",
    "name": "Stainless Steel Instant Rice Wet Grinder",
    "rawName": "Stainless Steel Instant Rice Wet Grinder",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹33,000",
    "priceNumeric": 33000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Application Type",
        "value": "Semi-Commercial"
      },
      {
        "label": "Grinder Type",
        "value": "Wet"
      },
      {
        "label": "Power Source",
        "value": "Electric"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      },
      {
        "label": "Capacity",
        "value": "65 kg/hour"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Operating Phase",
        "value": "Single Phase"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Voltage",
        "value": "230 V"
      },
      {
        "label": "Motor",
        "value": "2 hp"
      },
      {
        "label": "Frequency",
        "value": "50 Hz"
      },
      {
        "label": "Warranty",
        "value": "1 Year"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      }
    ],
    "description": "We provide our clients with a wide assortment of Stainless Steel Instant Rice Grinder is used to grind Rice, which is used as an ingredients for preparing Dosa / Idly. This Instant Rice Grinder is available with us in variety of long life heavy duty motor capacity in a good range. Which is durable and easy to clean, Crafted using superior quality stainless steel, Our range is appreciated for the features like high efficiency, sturdy construction and durable finish standard. This machine prepares fine quality batter in hygienic and pure form. And its ideal for Hotels, Restaurants, Canteens, Marriage Halls, Caterers, Idly / Dosa Batter Makers.\n\nThese products are strong, durable and reduce labor cost.\n\n\nHigh efficiency, Cost effectiveness, Less maintenance\n\n\nHighly reputed motors\n\n\nOptimum output High Efficiency",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/7/DK/DH/TB/41020071/stainless-steel-instant-rice-wet-grinder-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567780853/FE/GI/IK/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567780859/RX/BL/VC/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "spice-roasting-machine",
    "name": "Spice Roasting Machine",
    "rawName": "Spice Roasting Machine",
    "categorySlug": "commercial-wet-grinder",
    "categoryName": "Commercial Wet Grinder",
    "priceDisplay": "₹50,000",
    "priceNumeric": 50000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Heating Type",
        "value": "Gas"
      },
      {
        "label": "Power Source",
        "value": "LPG"
      },
      {
        "label": "Machine Type",
        "value": "Rotary Drum"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Application",
        "value": "Sesame Roasting, Grain Roasting, Coffee Roasting, Multigrain Roasting, Chana Roasting, Seed Roasting, Spice Roasting, Snack Roasting, Dry Fruit Roasting, Namkeen Roasting"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Control Type",
        "value": "Manual Control"
      },
      {
        "label": "Roasting Temperature",
        "value": "Up To 300 C"
      }
    ],
    "description": "This stainless steel tilting drum machine, commonly known as a masala roasting machine or rotary drum roaster, is designed for efficient mixing and roasting of food ingredients. Its sturdy construction ensures durability for commercial food processing applications.",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/9/648233926/AQ/PZ/GU/41020071/prod-20260928-1421369199061626538154196-jpg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/9/648226420/NG/OS/PH/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/9/648237367/WR/TN/ET/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "rotary-drum-roaster",
    "name": "Rotary Drum Roaster",
    "rawName": "Rotary Drum Roaster",
    "categorySlug": "roasting-machine",
    "categoryName": "Roasting Machine",
    "priceDisplay": "₹50,000",
    "priceNumeric": 50000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Capacity",
        "value": "10 kg"
      },
      {
        "label": "Heating Type",
        "value": "Gas"
      },
      {
        "label": "Heating Source",
        "value": "LPG"
      },
      {
        "label": "Drum Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Machine Type",
        "value": "Rotary Drum"
      },
      {
        "label": "Application",
        "value": "Seed Roasting, Namkeen Roasting, Peanut Roasting, Spice Roasting, Pellet Roasting, Dry Fruit Roasting, Chana Roasting, Grain Roasting"
      },
      {
        "label": "Capacity Per Hour",
        "value": "50 kg/hr"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Motor Power",
        "value": "0.5 HP (0.37 kW)"
      },
      {
        "label": "Batch Type",
        "value": "Batch"
      },
      {
        "label": "Drum Speed Control",
        "value": "Fixed Speed"
      },
      {
        "label": "Material",
        "value": "Stainless Steel 304"
      },
      {
        "label": "Roasting Temperature",
        "value": "Up To 300 C"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Control Type",
        "value": "Manual Control"
      }
    ],
    "description": "Our Rotatory Drum Roaster is a heavy-duty commercial roasting machine designed for efficient and uniform roasting of various food products. Available in capacities from 10 kg to 100 kg per batch, it features gas-operated heating with electric-powered drum rotation for consistent roasting performance. The rotating drum ensures even heat distribution and thorough roasting, making it suitable for peanuts, groundnuts, spices, grains, namkeen and other food products. Manufactured with a robust construction, the machine is designed for reliable performance, easy operation and continuous commercial use in hotels, restaurants, food processing units and commercial kitchens.",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/9/646815458/UM/PW/VZ/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/9/648221848/SE/HL/RR/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/9/648236101/TK/HA/JW/41020071/product-jpeg-500x500.jpg"
    ],
    "youtubeId": "NBl6fBDAFrU"
  },
  {
    "id": "stainless-steel-100-kg-rotary-drum-roaster-machine",
    "name": "Stainless Steel 100 kg Rotary Drum Roaster Machine",
    "rawName": "Stainless Steel 100 kg Rotary Drum Roaster Machine",
    "categorySlug": "roasting-machine",
    "categoryName": "Roasting Machine",
    "priceDisplay": "₹1,80,000",
    "priceNumeric": 180000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Capacity",
        "value": "100 kg"
      },
      {
        "label": "Heating Type",
        "value": "Gas"
      },
      {
        "label": "Drum Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Application",
        "value": "Chana Roasting, Seed Roasting, Grain Roasting, Dry Fruit Roasting, Spice Roasting, Peanut Roasting, Pellet Roasting, Namkeen Roasting"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Batch Type",
        "value": "Batch"
      },
      {
        "label": "Drum Speed Control",
        "value": "Fixed Speed"
      },
      {
        "label": "Roasting Temperature",
        "value": "Up To 300 C"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      }
    ],
    "description": "Product Name: Industrial Rotary Roaster – 100 KG Capacity\n\nJPS Industries manufactures high-quality Industrial Rotary Roasters with a 100 KG capacity, designed for efficient and uniform roasting of various food products. The rotary drum mechanism ensures consistent heat distribution and uniform roasting throughout the batch.\n\nBuilt with a heavy-duty structure and designed for industrial and commercial applications, this machine is suitable for food processing units, hotels, restaurants, spice manufacturers, and large-scale food production industries.\n\nKey Features:\n\n- 100 KG batch capacity\n- Rotary drum mechanism for uniform roasting\n- Heavy-duty industrial construction\n- Efficient and consistent heating\n- Easy operation and maintenance\n- Designed for commercial and industrial use\n- Suitable for continuous production requirements\n\nApplications:\n\n- Spices roasting\n- Masala roasting\n- Grains and cereals roasting\n- Food processing applications\n- Commercial and industrial food production\n\nManufacturer: JPS Industries\nLocation: Coimbatore, Tamil Nadu, India\nWebsite: www.jpsindustries.in",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/9/648236114/MI/HL/YP/41020071/prod-20260928-1425383733030841583909535-jpg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/9/648233915/WJ/KG/PQ/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/2/584392423/EX/NA/PD/41020071/product-jpeg-500x500.jpg"
    ],
    "youtubeId": "aaE38YQ1ys8"
  },
  {
    "id": "peanuts-and-dry-fruits-roaster-machine",
    "name": "Peanuts And Dry Fruits Roaster Machine",
    "rawName": "Peanuts And Dry Fruits Roaster Machine",
    "categorySlug": "roasting-machine",
    "categoryName": "Roasting Machine",
    "priceDisplay": "₹50,000",
    "priceNumeric": 50000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "01 Piece"
      },
      {
        "label": "Capacity",
        "value": "60 kg"
      },
      {
        "label": "Heating Type",
        "value": "Gas"
      },
      {
        "label": "Drum Material",
        "value": "SS304"
      },
      {
        "label": "Application",
        "value": "Chana Roasting, Dry Fruit Roasting, Grain Roasting, Spice Roasting, Seed Roasting, Peanut Roasting, Pellet Roasting, Namkeen Roasting"
      },
      {
        "label": "Automation Grade",
        "value": "Semi Automatic"
      },
      {
        "label": "Batch Type",
        "value": "Batch"
      },
      {
        "label": "Phase",
        "value": "Three Phase"
      }
    ],
    "description": "",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667721/BJ/WV/ZN/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667734/AX/JL/VC/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667737/LK/OM/LE/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667738/MZ/VR/AO/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667744/OU/VQ/QL/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667749/YY/MU/JW/41020071/product-500x500.jpg"
    ]
  },
  {
    "id": "dry-fruit-roaster",
    "name": "Dry Fruit Roaster",
    "rawName": "Dry Fruit Roaster",
    "categorySlug": "roasting-machine",
    "categoryName": "Roasting Machine",
    "priceDisplay": "₹1,70,000",
    "priceNumeric": 170000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "01 Piece"
      },
      {
        "label": "Capacity",
        "value": "100 kg"
      },
      {
        "label": "Heating Type",
        "value": "Gas"
      },
      {
        "label": "Drum Material",
        "value": "SS304"
      },
      {
        "label": "Application",
        "value": "Grain Roasting, Pellet Roasting, Chana Roasting, Peanut Roasting, Spice Roasting, Seed Roasting, Dry Fruit Roasting, Namkeen Roasting"
      },
      {
        "label": "Automation Grade",
        "value": "Semi Automatic"
      },
      {
        "label": "Batch Type",
        "value": "Batch"
      },
      {
        "label": "Phase",
        "value": "Three Phase"
      }
    ],
    "description": "",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667025/NK/TD/CD/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667050/YS/VQ/HY/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667067/JM/BA/HX/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667079/RY/NJ/FO/41020071/product-500x500.jpg"
    ]
  },
  {
    "id": "makhana-roaster-machine",
    "name": "Makhana Roaster Machine",
    "rawName": "Makhana Roaster Machine",
    "categorySlug": "roasting-machine",
    "categoryName": "Roasting Machine",
    "priceDisplay": "₹89,995",
    "priceNumeric": 89995,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "01 Piece"
      },
      {
        "label": "Capacity",
        "value": "50 kg"
      },
      {
        "label": "Heating Type",
        "value": "Gas"
      },
      {
        "label": "Drum Material",
        "value": "SS304"
      },
      {
        "label": "Application",
        "value": "Chana Roasting, Spice Roasting, Dry Fruit Roasting, Namkeen Roasting, Grain Roasting, Pellet Roasting, Peanut Roasting, Seed Roasting"
      },
      {
        "label": "Automation Grade",
        "value": "Semi Automatic"
      },
      {
        "label": "Batch Type",
        "value": "Batch"
      },
      {
        "label": "Phase",
        "value": "Three Phase"
      }
    ],
    "description": "",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657666846/NL/WM/MT/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657666871/SU/VW/BX/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657666879/CV/YT/VG/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657666886/KJ/FI/KO/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657666895/MH/MK/FG/41020071/product-500x500.jpg"
    ]
  },
  {
    "id": "hydrebad-chicken-feather-cleaning-machine",
    "name": "Hyderabad Chicken Feather Cleaning Machine",
    "rawName": "Hydrebad Chicken Feather Cleaning Machine",
    "categorySlug": "chicken-feather-machine",
    "categoryName": "Chicken Feather Machine",
    "priceDisplay": "₹24,000",
    "priceNumeric": 24000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Capacity",
        "value": "5 kg"
      },
      {
        "label": "Bird Capacity",
        "value": "5 Birds"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Power",
        "value": "1 HP"
      },
      {
        "label": "Machine Type",
        "value": "Fully Automatic"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Motor Power",
        "value": "1 hp"
      },
      {
        "label": "Material Grade",
        "value": "SS202"
      },
      {
        "label": "Material",
        "value": "Stainless Steel (SS)"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Drive",
        "value": "Belt Drive"
      },
      {
        "label": "Voltage",
        "value": "220 V"
      },
      {
        "label": "Type of Machine",
        "value": "Feather Cleaning Machine"
      },
      {
        "label": "Usage/Application",
        "value": "Poultry Farm"
      },
      {
        "label": "Time taken to remove feathers",
        "value": "2-3 mins"
      },
      {
        "label": "I Deal in",
        "value": "New"
      },
      {
        "label": "Country of Origin",
        "value": "Made In India"
      },
      {
        "label": "Warranty",
        "value": "1 Year"
      },
      {
        "label": "Frequency",
        "value": "50 Hz"
      }
    ],
    "description": "JPS INDUSTRIES is renowned for our best customer friendly service .Chicken feather cleaning machine with top motor populary known as Hyderabad chicken deafeathering machine manufactured with flawless techniques by our skilled workers .This machine works five times better than the normal chicken defeathering machine and life span of machine is 3 times more compared to others .\nFeature\n\nEasy to clean and maintain\n\nQuick operation\n\nEasy to operate\n\nKindly call or enquire us to know about the availabity of various model and features.",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/7/TB/ME/MM/41020071/ss-chicken-feather-cleaning-machine-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567776215/OE/OS/HQ/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567776238/QF/BV/BE/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/659359766/KH/IK/IL/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/659359794/QA/WF/YQ/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/659359801/LG/TD/RO/41020071/product-500x500.jpg"
    ]
  },
  {
    "id": "5-birds-chicken-feather-cleaning-machine",
    "name": "5 Birds Chicken Feather Cleaning Machine",
    "rawName": "5 birds Chicken Feather Cleaning Machine",
    "categorySlug": "chicken-feather-machine",
    "categoryName": "Chicken Feather Machine",
    "priceDisplay": "₹14,500",
    "priceNumeric": 14500,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Bird Capacity",
        "value": "5 Birds"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Machine Type",
        "value": "Fully Automatic"
      },
      {
        "label": "Motor Power",
        "value": "1 hp"
      },
      {
        "label": "Material Grade",
        "value": "SS202"
      },
      {
        "label": "Material",
        "value": "Stainless Steel (SS)"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Drive",
        "value": "Belt Drive"
      },
      {
        "label": "Voltage",
        "value": "220 V"
      },
      {
        "label": "Type of Machine",
        "value": "Feather Cleaning Machine"
      },
      {
        "label": "Usage/Application",
        "value": "Poultry Farm"
      },
      {
        "label": "Power",
        "value": "1 hp"
      },
      {
        "label": "Time taken to remove feathers",
        "value": "2-3 mins"
      },
      {
        "label": "I Deal in",
        "value": "New"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      },
      {
        "label": "Warranty",
        "value": "1 Year"
      },
      {
        "label": "Capacity",
        "value": "50 Hz"
      },
      {
        "label": "Frequency",
        "value": "50 Hz"
      }
    ],
    "description": "Our company holds the dignity for the best customer friendly service for the past 15 years.Chicken defeathering machine is available in different quality for removing feather of the chickens and  also for other birds.Various types and color of the rubber is available.\n\nFeature\n\n\nEasy to clean and maintain\n\nQuick operation\n\nEasy to operate\n\n\nKindly call or enquire us to know about the availabity of various model and features.",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/7/BF/MB/TP/41020071/5-birds-chicken-feather-cleaning-machine-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567775790/XI/LU/HH/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567775854/HB/JU/NO/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "3-birds-chicken-defeathering-machine",
    "name": "3 Birds Chicken Defeathering Machine",
    "rawName": "3 Birds Chicken Defeathering Machine",
    "categorySlug": "chicken-feather-machine",
    "categoryName": "Chicken Feather Machine",
    "priceDisplay": "₹11,000",
    "priceNumeric": 11000,
    "unit": "Unit",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Unit"
      },
      {
        "label": "Automation Grade",
        "value": "Semi-Automatic"
      },
      {
        "label": "Power",
        "value": "0.5 HP"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Motor Power",
        "value": "0.5 hp"
      },
      {
        "label": "Material Grade",
        "value": "SS202"
      },
      {
        "label": "Material",
        "value": "Stainless Steel (SS)"
      },
      {
        "label": "Drive",
        "value": "Belt Drive"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Voltage",
        "value": "220 V"
      },
      {
        "label": "Head Type",
        "value": "Flat Tapper, Flat, Oval, Round"
      },
      {
        "label": "Type of Machine",
        "value": "Feather Cleaning Machine"
      },
      {
        "label": "Usage/Application",
        "value": "Poultry Farm"
      },
      {
        "label": "Time taken to remove feathers",
        "value": "2-3 mins"
      },
      {
        "label": "I Deal in",
        "value": "New"
      },
      {
        "label": "Country of Origin",
        "value": "Made In India"
      },
      {
        "label": "Warranty",
        "value": "1 Year"
      },
      {
        "label": "Capacity",
        "value": "3 Chickens"
      },
      {
        "label": "Frequency",
        "value": "50 Hz"
      }
    ],
    "description": "Our company holds the dignity for the best customer friendly service for the past 15 years.Chicken defeathering machine is available in different quality for removing feather of the chickens and  also for other birds.Various types and color of the rubber is available.\n\nFeature\n\nEasy to clean and maintain\n\nQuick operation\n\nEasy to operate\n\n\nKindly call or enquire us to know about the availabity of various model and features.",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/7/MD/EW/FW/41020071/chicken-feather-cleaning-machine-500x500.jpg",
      "https://5.imimg.com/data5/AS/AJ/DS/ANDROID-41020071/prod-20200626-1117562913341282698115734-jpg-500x500.jpg",
      "https://5.imimg.com/data5/VM/WY/FK/ANDROID-41020071/img-20191208-wa0002-jpg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567775675/LF/BZ/VL/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "10-kg-stainless-steel-potato-peeler-machine",
    "name": "10 kg Stainless Steel Potato Peeler Machine",
    "rawName": "10 kg Stainless Steel Potato Peeler Machine",
    "categorySlug": "potato-peeler-machine",
    "categoryName": "Potato Peeler Machine",
    "priceDisplay": "₹19,000",
    "priceNumeric": 19000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Capacity Per Batch",
        "value": "10 kg"
      },
      {
        "label": "Production Capacity",
        "value": "50 kg/hr"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Product To Be Peeled",
        "value": "Potato"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      },
      {
        "label": "Power Rating",
        "value": "0.23hp"
      },
      {
        "label": "Body Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Operation Mode",
        "value": "Electric"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Voltage",
        "value": "240 V"
      },
      {
        "label": "Frequency",
        "value": "50 Hz"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Warranty",
        "value": "1 Year"
      },
      {
        "label": "Motor Power",
        "value": "0.23 hp"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      },
      {
        "label": "Steel Grade",
        "value": "202"
      },
      {
        "label": "Surface Finishing",
        "value": "polished"
      },
      {
        "label": "Grade",
        "value": "202 ss"
      }
    ],
    "description": "Our company has created a niche in the field of offering Potato Peeler with 15 years\n\nFeatures:\n\n• Easy to use\n\n• Quality tested\n\n• Various sizes\n\nOther information:\n\n• Suitable to peel, potatoes and other roots vegetables\n\n• Capacities available are 5kg to 50kg/batch\n\n\nAdditional Information:\n\nProduction Capacity: 60kg/hour",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/7/FO/XJ/IO/41020071/stainless-steel-potato-peeler-machine-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567777249/BF/DU/QO/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567777253/JW/EB/LD/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567777256/RH/IO/BL/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "15-kg-potato-peeler-machine",
    "name": "15 Kg Potato Peeler Machine",
    "rawName": "15 Kg Potato Peeler Machine",
    "categorySlug": "potato-peeler-machine",
    "categoryName": "Potato Peeler Machine",
    "priceDisplay": "₹22,500",
    "priceNumeric": 22500,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Capacity",
        "value": "15kg/batch"
      },
      {
        "label": "Capacity Per Batch",
        "value": "15 kg"
      },
      {
        "label": "Production Capacity",
        "value": "100 kg/hr"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Product To Be Peeled",
        "value": "Potato"
      },
      {
        "label": "Type",
        "value": "Batch Type"
      },
      {
        "label": "Motor Power",
        "value": "1.5 hp, 1.5 HP"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      },
      {
        "label": "Brand",
        "value": "lakshmi"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Electricity Phase",
        "value": "Single Phase"
      },
      {
        "label": "Warranty",
        "value": "1 year warranty"
      },
      {
        "label": "Voltage",
        "value": "220V"
      },
      {
        "label": "Frequency",
        "value": "50 hz"
      },
      {
        "label": "Grade",
        "value": "202 ss"
      },
      {
        "label": "Finishing",
        "value": "polished"
      },
      {
        "label": "Steel Grade",
        "value": "202 ss"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      }
    ],
    "description": "Our company has created a niche in the field of offering Potato Peeler with 15 years experience.\nFeatures:\n• Easy to use\n• Quality tested\n• Various sizes\nOther information:\n• Suitable to peel, potatoes and other roots vegetables\n• Capacities available are 5kg to 50kg/batch",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/8/AY/KA/OP/41020071/stainless-steel-potato-peeler-machine-500x500-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567781484/EC/KJ/LZ/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567781489/PQ/OE/CA/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "20-kg-potato-peeler-machine",
    "name": "20 kg Potato Peeler Machine",
    "rawName": "20 kg Potato Peeler Machine",
    "categorySlug": "potato-peeler-machine",
    "categoryName": "Potato Peeler Machine",
    "priceDisplay": "₹18,000",
    "priceNumeric": 18000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Production Capacity",
        "value": "20 kg/hr"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Product To Be Peeled",
        "value": "Potato"
      },
      {
        "label": "Type",
        "value": "Batch Type"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      },
      {
        "label": "Brand",
        "value": "lakshmi"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Electricity Phase",
        "value": "Three Phase"
      },
      {
        "label": "Warranty",
        "value": "1 year warranty"
      },
      {
        "label": "Voltage",
        "value": "220V"
      },
      {
        "label": "Frequency",
        "value": "50hz"
      },
      {
        "label": "Finishing",
        "value": "polished"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      }
    ],
    "description": "Our company has created a niche in the field of offering Potato Peeler with 15 years experience.\n\nFeatures:\n• Easy to use\n• Quality tested\n• Various sizes\nOther information:\n• Suitable to peel, potatoes and other roots vegetables\n• Capacities available are 5kg to 50kg/batch",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/8/LC/FG/JQ/41020071/20-kg-potato-peeler-machine-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567782657/YP/AP/ZC/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567782655/TZ/AD/UG/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "commercial-tilting-wet-grinder-wet-grinder",
    "name": "Commercial Tilting Wet Grinder",
    "rawName": "Commercial Tilting Wet Grinder",
    "categorySlug": "wet-grinder",
    "categoryName": "Wet Grinder",
    "priceDisplay": "₹25,000",
    "priceNumeric": 25000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Capacity",
        "value": "10 L"
      },
      {
        "label": "Motor Power",
        "value": "1 HP"
      },
      {
        "label": "Voltage",
        "value": "240 V"
      },
      {
        "label": "Phase",
        "value": "Three Phase"
      },
      {
        "label": "Drum Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Body Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Warranty",
        "value": "1 Year"
      }
    ],
    "description": "",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667393/NW/TV/CF/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667403/SR/YS/ZM/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667404/UW/UF/NJ/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667408/HI/PZ/UF/41020071/product-500x500.jpg"
    ]
  },
  {
    "id": "15-litres-tilting-wet-grinder",
    "name": "15 Litres Tilting Wet Grinder",
    "rawName": "15 Litres tilting Wet Grinder",
    "categorySlug": "wet-grinder",
    "categoryName": "Wet Grinder",
    "priceDisplay": "₹34,000",
    "priceNumeric": 34000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Voltage",
        "value": "220 V"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      },
      {
        "label": "Capacity",
        "value": "15 L"
      },
      {
        "label": "Type",
        "value": "Tilting"
      },
      {
        "label": "Motor Power",
        "value": "1.5 hp"
      },
      {
        "label": "Grade",
        "value": "Automatic"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Motor",
        "value": "1.5 Hp"
      },
      {
        "label": "Revoultions",
        "value": "1440 rpm"
      },
      {
        "label": "Frequency",
        "value": "50 Hz"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      }
    ],
    "description": "We are instrumental in offering  Commercial Tilting Wet Grinder to our clients. Our range can be availed in different capacities as per the client. Variety of grains and other eatables can be grinded quite easily using sophisticated tools and components. It requires least amount of maintenance and is free from defects. Last but not the least; Commercial Tilting Grinder offered by us is available at nominal price.Features :\n\nEasy to install\nNatural Black stone\nquick operation\ncoconut scrapper option",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/8/PH/KT/OM/41020071/img-20191008-120343-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567775315/AC/EA/RA/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567775320/LG/WX/UT/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "chicken-cutting-machine",
    "name": "Chicken Cutting Machine",
    "rawName": "Chicken Cutting Machine",
    "categorySlug": "cutting-machines",
    "categoryName": "Cutting Machines",
    "priceDisplay": "₹24,000",
    "priceNumeric": 24000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Machine Type",
        "value": "Semi Automatic"
      },
      {
        "label": "Motor Power",
        "value": "0.5"
      },
      {
        "label": "Capacity",
        "value": "100 kg/hr"
      },
      {
        "label": "Power",
        "value": "1 HP"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Cutter Diameter",
        "value": "10 inch"
      },
      {
        "label": "Voltage",
        "value": "240 V"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Cut Type",
        "value": "Cube Cut, Portion Cut, Strip Cut, Boneless Cut"
      },
      {
        "label": "Blade Type",
        "value": "Circular Blade"
      },
      {
        "label": "Usage Area",
        "value": "Hotel, Processing Plant, Retail Shop"
      },
      {
        "label": "Country of Origin",
        "value": "Made In India"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial Use"
      }
    ],
    "description": "Our chicken cutting machine is renown ed for its performance and quality for cutting the chicken into pieces under the user-defined sizes.This is our highly recommendable product in the market. We are the manufacturers and wholesalers for the best cutting machines.Kindly call to know more infomation.",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/7/TR/ER/JA/41020071/chicken-cutting-machine-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567781053/RE/MD/XV/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567781071/XA/PJ/HM/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567781294/PC/UD/CT/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "vegetable-cutting-machine",
    "name": "Vegetable Cutting Machine",
    "rawName": "Vegetable Cutting Machine",
    "categorySlug": "cutting-machines",
    "categoryName": "Cutting Machines",
    "priceDisplay": "₹17,500",
    "priceNumeric": 17500,
    "unit": "Unit",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Unit"
      },
      {
        "label": "Power Source",
        "value": "Electric"
      },
      {
        "label": "Capacity",
        "value": "150 kg/hour"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Cutting Shapes",
        "value": "Slicer,Dicer,GRATER,French fries,Lays"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic, Semi-Automatic"
      },
      {
        "label": "Motor",
        "value": "0.5 HP"
      },
      {
        "label": "Suitable for",
        "value": "Onion, Ginger, carrot,tomato and all vegetables, Potato"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Voltage Supply",
        "value": "220v"
      },
      {
        "label": "Spare Blades",
        "value": "5"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      },
      {
        "label": "Voltage",
        "value": "220 V"
      },
      {
        "label": "Frequency",
        "value": "50 Hz"
      },
      {
        "label": "Phase",
        "value": "Single"
      }
    ],
    "description": "We are offering our customers the high quality Vegetable Cutting machine in best price.Our Vegetable Cutting Machine always stands a top notch quality.This machine is povided one blade according to  the customer's requirement.Yet we can supply other extra blade on customer's request.",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/7/VW/JT/JK/41020071/vegetable-cutting-machine-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567778573/OW/CG/WX/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567778599/PB/CU/GU/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "batter-mixer-machine",
    "name": "Batter Mixer Machine",
    "rawName": "Batter Mixer Machine",
    "categorySlug": "batter-mixer-machine",
    "categoryName": "Batter Mixer Machine",
    "priceDisplay": "₹50,000",
    "priceNumeric": 50000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Motor Power",
        "value": "1.1 kW (1.5 HP)"
      },
      {
        "label": "Machine Type",
        "value": "Non-Tilting"
      },
      {
        "label": "Bowl Capacity",
        "value": "40–60 L"
      },
      {
        "label": "Capacity",
        "value": "50 - 100 kg/hour"
      },
      {
        "label": "Operation Mode",
        "value": "Automatic"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Body Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Voltage",
        "value": "240 V"
      },
      {
        "label": "Machine Body Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Frequency",
        "value": "50 Hz"
      },
      {
        "label": "Material Grade",
        "value": "SS202"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      },
      {
        "label": "Application",
        "value": "2 Hp"
      },
      {
        "label": "Material",
        "value": "2 Hp"
      },
      {
        "label": "Motor",
        "value": "2 Hp"
      }
    ],
    "description": "Manufactured in compliance with industry laid parameters under strict supervision, these batter mixer Machines are ideal to minimize physical labour with optimum efficiency. Known for their seamless finish, sturdy construction and minimum electricity consumption, these machines are used for mixing batter for your required capacity and consistency",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/7/QP/YU/RN/41020071/batter-mixer-machine-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567778073/KI/PO/SB/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567778103/CW/SX/ZX/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "automatic-chapati-making-machine",
    "name": "Automatic Chapati Making Machine",
    "rawName": "Automatic Chapati Making Machine",
    "categorySlug": "chapati-making-plant",
    "categoryName": "Chapati Making Plant",
    "priceDisplay": "₹1,49,000",
    "priceNumeric": 149000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Production Capacity",
        "value": "300 pieces/hr (300 rotis/hr)"
      },
      {
        "label": "Machine Type",
        "value": "Conveyor"
      },
      {
        "label": "Automation Grade",
        "value": "Fully Automatic"
      },
      {
        "label": "Chapati Diameter",
        "value": "4-6 inch"
      },
      {
        "label": "Power Source",
        "value": "LPG and Electric"
      },
      {
        "label": "Voltage",
        "value": "220 V"
      },
      {
        "label": "Motor Power",
        "value": "0.5 HP"
      },
      {
        "label": "Gas Consumption",
        "value": "1-1.5 kg/hr"
      },
      {
        "label": "Power Consumption",
        "value": "2 unit/hr (2 kW)"
      },
      {
        "label": "Material",
        "value": "Stainless Steel 304"
      },
      {
        "label": "Feature",
        "value": "Non-stick Coating, Conveyor Belt, Puffing Mechanism, Dough Pressing & Roasting"
      },
      {
        "label": "Usage",
        "value": "Industrial, Commercial, Hostel"
      }
    ],
    "description": "",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/664937399/RT/ML/TS/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/664937437/WY/OH/FT/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/664937439/GN/SP/CA/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/664937438/UG/SB/UH/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/664937440/TE/SN/TN/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/664937441/WD/JP/MH/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/664937448/GK/LU/KO/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/664937460/AH/WY/QA/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/664937459/HW/VN/GU/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/664937461/XO/UQ/JM/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/664937463/CJ/PP/FV/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/664937465/IT/UZ/CB/41020071/product-500x500.jpg"
    ]
  },
  {
    "id": "rice-washer-machine",
    "name": "Rice Washer Machine",
    "rawName": "Rice Washer Machine",
    "categorySlug": "rice-washer",
    "categoryName": "Rice Washer",
    "priceDisplay": "₹24,500",
    "priceNumeric": 24500,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Batch Capacity",
        "value": "10 kg"
      },
      {
        "label": "Operation Type",
        "value": "Automatic"
      },
      {
        "label": "Body Material",
        "value": "SS 202"
      },
      {
        "label": "Usage/Application",
        "value": "Hotel"
      },
      {
        "label": "Brand",
        "value": "Lakshmi"
      },
      {
        "label": "Power",
        "value": "1 HP"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Color",
        "value": "Stainless Steel"
      },
      {
        "label": "Frequency",
        "value": "50 Hz"
      },
      {
        "label": "Voltage",
        "value": "240 V"
      },
      {
        "label": "Surface Treatment",
        "value": "Polished"
      },
      {
        "label": "Grade",
        "value": "SS202"
      },
      {
        "label": "Phase",
        "value": "Single"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      }
    ],
    "description": "The rice washing machine a machine that can speed up the process of washing rice. It ensures that all rice grains are clean and ready to be cooked. Another main focus of rice washing machine is that with one machine you can easily wash a large amount of rice at once.",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/7/JW/OA/NU/41020071/rice-washer-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567777634/YG/GW/FD/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567777655/RI/ND/SD/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567779452/IV/TK/CC/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "round-chicken-killing-cone",
    "name": "Round Chicken Killing Cone",
    "rawName": "Round Chicken Killing Cone",
    "categorySlug": "stainless-steel-blender",
    "categoryName": "Stainless Steel Blender",
    "priceDisplay": "₹15,500",
    "priceNumeric": 15500,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Mount Type",
        "value": "Stand Mounted"
      },
      {
        "label": "Capacity",
        "value": "3 to 20 chicken per batch"
      },
      {
        "label": "Material",
        "value": "Stainless steel"
      },
      {
        "label": "Cone Size",
        "value": "Medium"
      },
      {
        "label": "Bird Type",
        "value": "Broiler"
      },
      {
        "label": "Usage/Application",
        "value": "Poultry"
      },
      {
        "label": "I Deal in",
        "value": "New"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      },
      {
        "label": "Number Of Cone",
        "value": "6 Cone"
      }
    ],
    "description": "We supply chicken killing Cone in two models - ROUND AND STRAIGHT designed .This product can be customised according to buyer's requirement of Number Of Cones and Height of the Product.This Product is completely made up of stainless steel and well polished .",
    "images": [
      "https://5.imimg.com/data5/SELLER/Default/2021/7/QP/JN/WE/41020071/chicken-killing-cone-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567783119/YW/RO/QU/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567783123/AD/HE/KN/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "uruli-roaster-machine",
    "name": "Uruli Roaster Machine",
    "rawName": "Uruli Roaster Machine",
    "categorySlug": "industrial-roasters",
    "categoryName": "Industrial Roasters",
    "priceDisplay": "₹44,000",
    "priceNumeric": 44000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Bowl Capacity",
        "value": "10 kg"
      },
      {
        "label": "Capacity",
        "value": "20 kg"
      },
      {
        "label": "Heating Type",
        "value": "Electric"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      },
      {
        "label": "Fuel",
        "value": "LPG"
      },
      {
        "label": "Application",
        "value": "Cereal Roasting"
      },
      {
        "label": "Bowl Material",
        "value": "Stainless Steel"
      }
    ],
    "description": "We are a trusted manufacturer and supplier of 10 Kg Uruli Roaster, specially designed for uniform roasting of sweets, snacks, grains, nuts, spices, and traditional food items. This machine is widely used in sweet shops, bakery units, food processing industries, catering units, and commercial kitchens.\n\nThe uruli roaster ensures even heat distribution, consistent roasting, and high productivity, making it ideal for continuous commercial operations.",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2021/12/OY/PU/NE/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567778047/BQ/UV/OY/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/SELLER/Default/2021/7/UP/SO/XB/41020071/domestic-wet-grinder-500x500.jpg"
    ]
  },
  {
    "id": "ss-pulper-machine",
    "name": "SS Pulper Machine",
    "rawName": "Ss Pulper Machine",
    "categorySlug": "fruit-and-vegetable-pulper-machine",
    "categoryName": "Fruit And Vegetable Pulper Machine",
    "priceDisplay": "₹50,000",
    "priceNumeric": 50000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Capacity",
        "value": "150, 100"
      },
      {
        "label": "Stages",
        "value": "Single"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Electricity Phase",
        "value": "Single Phase"
      },
      {
        "label": "Motor",
        "value": "1.5 HP"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Voltage",
        "value": "220"
      },
      {
        "label": "Suitable for",
        "value": "Mango, Tomato, Apple"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      },
      {
        "label": "Country of Origin",
        "value": "Made in India"
      }
    ],
    "description": "SS Pulper Machine / Fruit Pulping Machine – Tomato, Mango,Vegetable Pulper\n\nWe are a trusted manufacturer and supplier of SS Pulper Machine, specially designed for efficient pulping of fruits and vegetables such as tomato, mango, banana,guava, papaya, and more. This machine is widely used in food processing units, hotels, catering services, juice plants, sauce & ketchup manufacturing units.\n\nThe pulper is manufactured using high-quality Stainless Steel (SS) to ensure hygiene, corrosion resistance, and long service life, making it ideal for continuous commercial use.\n\nKey Features\n\nStainless Steel Body (Food Grade)\n\nEfficient Pulp Extraction with Minimal Waste\n\nHigh Output Capacity & Smooth Operation\n\nSuitable for Tomato, Mango, & Vegetables\n\nLow Maintenance & Easy Cleaning\n\nHeavy Duty Construction for Commercial Use\n\nProduct Specifications\n\nMachine Type: SS Pulper Machine / Fruit Pulper\n\nMaterial: Stainless Steel (SS)\n\nUsage/Application: Food Processing, Commercial Kitchen\n\nSuitable For: Tomato, Mango, Chilli, Fruits & Vegetables\n\nOperation Type: Electric\n\nCondition: Brand New\n\nOutput: High efficiency pulp extraction\n\n(Custom sizes & capacities available as per requirement)",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2022/9/VK/QH/SW/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2022/9/WS/BI/EM/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2022/9/TP/IC/MU/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "makhana-drum-roaster",
    "name": "Makhana Drum Roaster",
    "rawName": "Makhana Drum Roaster",
    "categorySlug": "electric-drum-roaster",
    "categoryName": "Electric Drum Roaster",
    "priceDisplay": "₹60,000",
    "priceNumeric": 60000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "01 Piece"
      },
      {
        "label": "Capacity",
        "value": "30 kg"
      },
      {
        "label": "Heating Type",
        "value": "Gas"
      },
      {
        "label": "Drum Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Application",
        "value": "Seed Roasting, Grain Roasting, Dry Fruit Roasting, Peanut Roasting, Spice Roasting, Chana Roasting, Pellet Roasting, Namkeen Roasting"
      },
      {
        "label": "Automation Grade",
        "value": "Semi Automatic"
      },
      {
        "label": "Batch Type",
        "value": "Batch"
      },
      {
        "label": "Phase",
        "value": "Three Phase"
      }
    ],
    "description": "",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667218/GE/NL/JP/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667226/HP/RJ/TE/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667234/GZ/TH/SJ/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667236/LS/GK/RF/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/10/657667243/UX/YS/MX/41020071/product-500x500.jpg"
    ]
  },
  {
    "id": "masala-mixing-machine",
    "name": "Masala Mixing Machine",
    "rawName": "Masala Mixing Machine",
    "categorySlug": "masala-mixture-machine",
    "categoryName": "Masala Mixture Machine",
    "priceDisplay": "₹50,000",
    "priceNumeric": 50000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Machine Type",
        "value": "Ribbon Blender"
      },
      {
        "label": "Drum Design",
        "value": "Ribbon Blender"
      },
      {
        "label": "Production Capacity",
        "value": "80-100 kg/hr"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Brand",
        "value": "JPS"
      },
      {
        "label": "Capacity",
        "value": "25kg-500kg"
      },
      {
        "label": "Operation Mode",
        "value": "Automatic"
      },
      {
        "label": "Application",
        "value": "Spices and Powders, Seasoning and Masala, Chemicals and Pigments, Namkeen and Farsan, Animal Feed"
      },
      {
        "label": "Batch Capacity",
        "value": "50 kg"
      },
      {
        "label": "Speed",
        "value": "1440rpm"
      },
      {
        "label": "Motor Power",
        "value": "2 HP"
      },
      {
        "label": "Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Mixing Time",
        "value": "20minites"
      },
      {
        "label": "Usage/Application",
        "value": "Commercial"
      }
    ],
    "description": "Machine used to mix masala powder, Detergent powder and all types of powder",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2022/3/BW/UD/XF/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567781976/RH/JA/ZW/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567781986/ET/NQ/PI/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567781987/KY/DO/UN/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "besan-mixing-machine",
    "name": "Besan Mixing Machine",
    "rawName": "Besan Mixing Machine",
    "categorySlug": "new-items",
    "categoryName": "New Items",
    "priceDisplay": "₹60,000",
    "priceNumeric": 60000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Mixer Type",
        "value": "Spiral"
      },
      {
        "label": "Bowl Capacity",
        "value": "10 L"
      },
      {
        "label": "Power Rating",
        "value": "2 HP"
      },
      {
        "label": "Maximum Flour Capacity",
        "value": "10 kg"
      },
      {
        "label": "Motor Power",
        "value": "2 HP (1.49 kW)"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Bowl Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Bowl Movement",
        "value": "Fixed Bowl"
      },
      {
        "label": "Body Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Application",
        "value": "Hotel, Commercial Kitchen, Pizzeria, Restaurant, Bakery, Catering"
      }
    ],
    "description": "Upgrade your kitchen or food production setup with this heavy-duty 20 Kg Commercial Dough Kneader Machine, specially designed for fast and hygienic mixing of atta, maida, besan, and other flour-based ingredients. Built with a premium stainless steel drum and powered by a robust 2 HP motor, this machine delivers smooth, uniform dough consistency with minimal effort.\n\nPerfect for restaurants, bakeries, hotels, catering units, cloud kitchens, sweet shops, and commercial food businesses, the machine efficiently converts flour into soft dough balls within minutes, saving both labor and time.\n\nKey Features\n\n* 20 Kg Capacity – Ideal for medium to large-scale commercial use\n* Powerful 2 HP Motor – Ensures smooth and efficient kneading performance\n* Food-Grade Stainless Steel Drum – Hygienic, rust-resistant, and easy to clean\n* Uniform Dough Mixing – Suitable for atta, maida, besan, multigrain flour, and more\n* Heavy-Duty Construction – Built for continuous commercial operation\n* Time & Labor Saving – Reduces manual kneading effort\n* Easy Operation – User-friendly design with stable performance\n* Low Maintenance – Durable body with long-lasting components\n\nSuitable For\n\n* Chapati & Parotta Dough\n* Bakery Dough Preparation\n* Pizza & Bread Dough\n* Hotel & Catering Kitchens\n* Commercial Food Processing Units\n\nTechnical Specifications\n\n* Capacity: 20 Kg\n* Motor Power: 2 HP\n* Drum Material: Stainless Steel\n* Application: Dough kneading & mixing\n* Usage: Commercial / Industrial\n\nBuilt for performance, durability, and hygiene, this dough kneader is the perfect solution for businesses looking to increase productivity while maintaining consistent dough quality.",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/5/609738336/MI/UG/KS/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/5/609738426/KG/LD/WT/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/5/609738442/WX/SP/DQ/41020071/product-500x500.jpg"
    ]
  },
  {
    "id": "automatic-chapati-making-machine-new-items",
    "name": "Automatic Chapati Making Machine",
    "rawName": "Automatic Chapati Making Machine",
    "categorySlug": "new-items",
    "categoryName": "New Items",
    "priceDisplay": "₹2,95,000",
    "priceNumeric": 295000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Production Capacity",
        "value": "1000 pieces/hr (1000 rotis/hr)"
      },
      {
        "label": "Machine Type",
        "value": "Conveyor"
      },
      {
        "label": "Automation Grade",
        "value": "Fully Automatic"
      },
      {
        "label": "Chapati Diameter",
        "value": "6-8 inch"
      },
      {
        "label": "Power Source",
        "value": "LPG and Electric"
      },
      {
        "label": "Voltage",
        "value": "220 V"
      },
      {
        "label": "Motor Power",
        "value": "0.5 HP"
      },
      {
        "label": "Gas Consumption",
        "value": "2-2.5 kg/hr"
      },
      {
        "label": "Power Consumption",
        "value": "2 unit/hr (2 kW)"
      },
      {
        "label": "Material",
        "value": "Stainless Steel 304"
      },
      {
        "label": "Feature",
        "value": "Conveyor Belt, Dough Pressing & Roasting, Non-stick Coating, Puffing Mechanism"
      },
      {
        "label": "Usage",
        "value": "Industrial, Hostel, Domestic, Commercial"
      }
    ],
    "description": "JPS Industries – Automatic Roti Making Machine (Big)\n\nHigh-Capacity Automatic Chapati & Roti Making Machine\n\nJPS Industries Automatic Roti Making Machine (Big) is designed for high-volume commercial chapati and roti production. Built for hotels, restaurants, catering services, hostels, canteens and food processing industries, this machine delivers efficient and consistent production with a capacity of 800–1000 rotis per hour.\n\nFeaturing advanced three-layer baking technology, the machine ensures efficient baking and continuous production. Its automatic operation, LPG/PNG gas compatibility and stainless steel construction make it an ideal solution for commercial kitchens and large-scale food production units.\n\nKey Features\n\n- High production capacity of 800–1000 rotis per hour.\n- Three-layer chapati baking technology.\n- Automatic roti making and baking system.\n- LPG and PNG gas connection compatibility.\n- Automatic gas cut-off safety valve system.\n- SS 304 baking conveyor.\n- SS 304 and ceramic-coated food contact parts.\n- Quality electrical components and industrial-grade bearings.\n- Heavy-duty construction with castor wheels for easy movement.\n\nTechnical Specifications\n\nSpecification| Details\nProduct Name| Automatic Roti Making Machine (Big)\nProduction Capacity| 800–1000 Rotis/Hour\nBaking Technology| Three-Layer Technology\nGas Consumption| 2.5 Kg/Hour\nGas Connection| LPG & PNG\nGas Safety| Automatic Cut-Off Valve\nMachine Dimension| 2.2' (W) × 5.2' (L) × 4.5' (H)\nMachine Weight| 380 Kg\nTotal Power Usage| 2 Units/Hour\nHeating Element| 2500 Watt\nMotor| 0.5 HP × 2\nElectrical Supply| 220V Single Phase\nMotor Brand| Godrej / Crompton\nElectrical Wire| RR Cable / Havells\nBearings| Timken / SKF\nBaking Conveyor| SS 304\nFood Contact Parts| SS 304 & Ceramic Coating\n\nSuitable For\n\n- Hotels and Restaurants\n- Industrial Canteens\n- Commercial Catering Units\n- Hostels and Educational Institutions\n- Hospitals\n- Food Processing Industries\n- Large-Scale Chapati Production Units\n\nManufactured by JPS Industries, Coimbatore, Tamil Nadu.\n\nWebsite: www.jpsindustries.in",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/665024008/XB/TR/YA/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/665024020/FB/MQ/ME/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/665024027/EH/DE/HL/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/665024028/JA/KW/FJ/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/665024034/TU/VK/LG/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/665024035/KK/MF/OO/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/665024041/HP/TE/GB/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/665024040/KF/DY/IU/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/665024043/QU/QQ/PC/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/665024042/LB/JE/RE/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/665024044/YR/OS/AE/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/665024046/VV/PH/XW/41020071/product-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/11/665024045/JD/TX/IY/41020071/product-500x500.jpg"
    ]
  },
  {
    "id": "atta-kneader-machine",
    "name": "Atta Kneader Machine",
    "rawName": "Atta Kneader Machine",
    "categorySlug": "new-items",
    "categoryName": "New Items",
    "priceDisplay": "₹24,000",
    "priceNumeric": 24000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Machine Type",
        "value": "Dough Kneader"
      },
      {
        "label": "Capacity",
        "value": "20 Kg Per Hour"
      },
      {
        "label": "Grinding Capacity",
        "value": "10 Kg Hr"
      },
      {
        "label": "Motor Power",
        "value": "1 HP"
      },
      {
        "label": "Body Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Usage",
        "value": "Commercial"
      },
      {
        "label": "Warranty",
        "value": "1 Year"
      }
    ],
    "description": "Heavy-duty Commercial Dough Kneader / Atta Kneader Machine built with food-grade stainless steel and a high-torque copper winding motor for fast, uniform, and hygienic dough mixing. Ideal for hotels, bakeries, restaurants, sweet shops, canteens, cloud kitchens, and catering units. Available in 5, 10, 15, 20, 25, 40, and 50 kg capacities with a 1-Year Warranty.",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567770555/HI/XL/AG/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567772833/IC/XH/BJ/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2025/12/567772858/UW/DL/UP/41020071/product-jpeg-500x500.jpg"
    ]
  },
  {
    "id": "murrukku-maavu-mixing-machine",
    "name": "Murrukku Maavu Mixing Machine",
    "rawName": "Murrukku Maavu Mixing Machine",
    "categorySlug": "new-items",
    "categoryName": "New Items",
    "priceDisplay": "₹55,000",
    "priceNumeric": 55000,
    "unit": "Piece",
    "specs": [
      {
        "label": "Machine Type",
        "value": "Automatic"
      },
      {
        "label": "Mixer Type",
        "value": "Spiral"
      },
      {
        "label": "Production Capacity",
        "value": "25 kg/hr"
      },
      {
        "label": "Bowl Capacity",
        "value": "20 L"
      },
      {
        "label": "Power Rating",
        "value": "2 HP"
      },
      {
        "label": "Product Made",
        "value": "Nippattu, Chekkalu, Kodubale, Ribbon Pakoda, Murukku, Chakli, Chegodilu"
      },
      {
        "label": "Dough Hopper Capacity",
        "value": "20 kg"
      },
      {
        "label": "Automation Grade",
        "value": "Automatic"
      },
      {
        "label": "Power",
        "value": "2 hp"
      },
      {
        "label": "Phase",
        "value": "Single Phase"
      },
      {
        "label": "Bowl Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Bowl Movement",
        "value": "Fixed Bowl"
      },
      {
        "label": "Body Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Application",
        "value": "Bakery, Hotel, Restaurant, Catering, Pizzeria, Commercial Kitchen"
      }
    ],
    "description": "Upgrade your kitchen or food production setup with this heavy-duty 20 Kg Commercial Dough Kneader Machine, specially designed for fast and hygienic mixing of atta, maida, besan, and other flour-based ingredients. Built with a premium stainless steel drum and powered by a robust 2 HP motor, this machine delivers smooth, uniform dough consistency with minimal effort.\n\nPerfect for restaurants, bakeries, hotels, catering units, cloud kitchens, sweet shops, and commercial food businesses, the machine efficiently converts flour into soft dough balls within minutes, saving both labor and time.\n\nKey Features\n\n* 20 Kg Capacity – Ideal for medium to large-scale commercial use\n* Powerful 2 HP Motor – Ensures smooth and efficient kneading performance\n* Food-Grade Stainless Steel Drum – Hygienic, rust-resistant, and easy to clean\n* Uniform Dough Mixing – Suitable for atta, maida, besan, multigrain flour, and more\n* Heavy-Duty Construction – Built for continuous commercial operation\n* Time & Labor Saving – Reduces manual kneading effort\n* Easy Operation – User-friendly design with stable performance\n* Low Maintenance – Durable body with long-lasting components\n\nSuitable For\n\n* Chapati & Parotta Dough\n* Bakery Dough Preparation\n* Pizza & Bread Dough\n* Hotel & Catering Kitchens\n* Commercial Food Processing Units\n\nTechnical Specifications\n\n* Capacity: 20 Kg\n* Motor Power: 2 HP\n* Drum Material: Stainless Steel\n* Application: Dough kneading & mixing\n* Usage: Commercial / Industrial\n\nBuilt for performance, durability, and hygiene, this dough kneader is the perfect solution for businesses looking to increase productivity while maintaining consistent dough quality.",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/5/609736849/MH/DF/IN/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/5/609736920/KU/KK/CU/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/5/609736937/XJ/NN/QY/41020071/product-500x500.jpg"
    ]
  },
  {
    "id": "automatic-vada-making-machine",
    "name": "Automatic Vada Making Machine",
    "rawName": "Automatic Vada Making Machine",
    "categorySlug": "new-items",
    "categoryName": "New Items",
    "priceDisplay": "₹1,250",
    "priceNumeric": 1250,
    "unit": "Piece",
    "specs": [
      {
        "label": "Minimum Order Quantity",
        "value": "1 Piece"
      },
      {
        "label": "Maker Type",
        "value": "Vada Maker"
      },
      {
        "label": "Operation",
        "value": "Automatic"
      },
      {
        "label": "Body Material",
        "value": "Stainless Steel"
      },
      {
        "label": "Usage",
        "value": "Catering, Home, Restaurant, Hotel"
      },
      {
        "label": "Dishwasher Safe",
        "value": "Yes"
      },
      {
        "label": "Shape",
        "value": "Donut Shape"
      },
      {
        "label": "Handle Type",
        "value": "Side Handle"
      },
      {
        "label": "Finish",
        "value": "Polished"
      }
    ],
    "description": "Automatic Vada Making Machine – 700 Vadas/Hour\n\n### Machine Capacity\n\n* Production Capacity: 500 Vadas per hour\n* Suitable for commercial kitchens, hotels, canteens, sweet stalls, catering units, and food processing industries.\n\n### Motor\n\n* Motor Power: 1 HP\n* Heavy-duty industrial motor for continuous operation.\n* Energy-efficient design with low power consumption.\n\n### Construction\n\n* Body Material: Food-Grade Stainless Steel\n* Corrosion-resistant and hygienic construction.\n* Easy to clean and maintain.\n\n### Vada Specifications\n\n* Uniform shape and size production.\n* Adjustable dough thickness and hole size.\n* Suitable for Medu Vada and similar varieties.\n\n### Operating System\n\n* Semi/Automatic operation.\n* Continuous batter feeding mechanism.\n* Smooth and vibration-free performance.\n\n### Features\n\n* High production efficiency.\n* Consistent product quality.\n* User-friendly operation.\n* Compact design for space-saving installation.\n* Low maintenance requirements.\n* Food-grade contact parts.\n\n### Electrical Requirements\n\n* Power Supply: 220V AC, Single Phase\n* Frequency: 50 Hz\n\n### Applications\n\n* Restaurants\n* Hotels\n* Catering Services\n* Central Kitchens\n* Snack Manufacturing Units\n* Temple Kitchens\n* Food Processing Industries\n\n### Advantages\n\n* Produces up to 500 Vadas per hour\n* Reduces labor cost and production time\n* Hygienic and safe food processing\n* Uniform shape and weight for every vada\n* Robust stainless-steel construction for long service life\n\n### Technical Specification Table\n\n| Parameter     | Specification                 |\n| ------------- | ----------------------------- |\n| Machine Type  | Automatic Vada Making Machine |\n| Capacity      | 500 Vadas/Hour                |\n| Motor         | 1 HP                          |\n| Body Material | Food Grade Stainless Steel    |\n| Power Supply  | 220V, Single Phase            |\n| Frequency     | 50 Hz                         |\n| Operation     | Automatic                     |\n| Application   | Commercial Food Production    |\n| Maintenance   | Low                           |\n| Cleaning      | Easy Washable Design          |\n\nIdeal for businesses seeking high-volume, hygienic, and consistent vada production with minimum manpower.",
    "images": [
      "https://5.imimg.com/data5/ANDROID/Default/2026/5/610150422/VA/NJ/ZW/41020071/product-jpeg-500x500.jpg",
      "https://5.imimg.com/data5/ANDROID/Default/2026/5/610150425/LK/QJ/RY/41020071/product-jpeg-500x500.jpg"
    ]
  }
];
