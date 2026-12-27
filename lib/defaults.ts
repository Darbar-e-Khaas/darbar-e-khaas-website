import type {
  GalleryImage,
  HomeContent,
  MenuCategory,
  MenuItem,
  Service,
  SiteSettings,
  Testimonial,
} from "./types";

export const defaultSettings: SiteSettings = {
  brandName: "Darbar-E-Khaas",
  tagline: "Premium Catering & Luxury Events",
  logoUrl: "",
  phones: ["0332 2169408", "0315 2813340"],
  whatsapp: "923322169408",
  email: "bookings@darbarekhaas.pk",
  secondaryEmail: "darbarekhaas.khi@gmail.com",
  address: "Karachi, Pakistan",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Karachi,%20Pakistan&t=&z=12&ie=UTF8&iwloc=&output=embed",
  socials: {
    instagram: "",
    facebook: "",
    tiktok: "",
    youtube: "",
    google: "",
  },
  showPrices: false,
  currency: "PKR",
  footerNote:
    "Specialist in Royal Pakistani, Continental, Live BBQ & Outdoor Catering.",
  seo: {
    title: "Darbar-E-Khaas | Premium Catering & Luxury Events in Karachi",
    description:
      "Darbar-E-Khaas brings royal Pakistani cuisine, live BBQ, continental & Chinese menus and luxury event catering to weddings, walima, corporate events and private dawats across Karachi.",
    keywords:
      "catering Karachi, wedding catering, walima catering, mehndi catering, live BBQ, Darbar-e-Khaas, luxury events, corporate catering",
  },
  analyticsId: "",
};

export const defaultContent: HomeContent = {
  hero: {
    eyebrow: "Karachi's Premium Catering & Luxury Events",
    heading: "A Tradition of Royal Taste & Grand Celebrations",
    subheading:
      "From intimate family dawats to grand weddings and corporate galas, Darbar-E-Khaas crafts regal menus, live BBQ stations and flawless service that make every occasion unforgettable.",
    primaryCta: "Book Your Event",
    secondaryCta: "Explore Our Menu",
    image: "/images/hero.jpg",
  },
  about: {
    heading: "Royal Flavours, Crafted With Heart",
    lead: "Darbar-E-Khaas is Karachi's home of royal catering — where time-honoured Pakistani recipes meet five-star presentation and warm hospitality.",
    body: "Led by M. Sohail, our chefs prepare every dish fresh with premium ingredients, from slow-cooked karahi and smoky live BBQ to continental favourites and elegant desserts. Whether you are hosting a walima for a thousand guests or a private dawat for fifty, our team plans the menu, sets the live stations and serves every plate with royal care.\n\nOur promise is simple: extraordinary food, graceful service and a celebration your guests will remember long after the last bite.",
    image: "/images/royal-spread.jpg",
    badge: "Taste That Makes Memories",
  },
  stats: [
    { value: "500+", label: "Celebrations Catered" },
    { value: "8", label: "Signature Services" },
    { value: "100%", label: "Fresh Daily Preparation" },
    { value: "5★", label: "Guest Experience" },
  ],
  sections: {
    services: {
      title: "Services We Offer",
      subtitle:
        "From the first mehndi celebration to the grand walima dinner, we bring a complete royal catering experience to every occasion.",
    },
    menu: {
      title: "A Menu Fit For Royalty",
      subtitle:
        "Explore our signature dishes — from sizzling live BBQ to slow-cooked Pakistani classics, continental plates and decadent desserts.",
    },
    gallery: {
      title: "Moments We Made Memorable",
      subtitle:
        "A glimpse of the feasts, venues and celebrations crafted by Darbar-E-Khaas.",
    },
    testimonials: {
      title: "Words From Our Guests",
      subtitle:
        "The greatest compliment is a host who can relax and enjoy their own celebration.",
    },
  },
  cta: {
    title: "Planning a Royal Celebration?",
    text: "Tell us about your event and our team will craft a custom menu and quote for your guests. Available across Karachi for weddings, corporate events and private dawats.",
    buttonLabel: "Book Your Event",
    image: "/images/wedding-reception.jpg",
  },
};

const menuCategories: MenuCategory[] = [
  {
    _id: "cat-bbq",
    name: "Live BBQ & Tandoor",
    slug: "live-bbq-tandoor",
    description: "Charcoal-grilled favourites, crafted live at your event.",
    sortOrder: 1,
    isActive: true,
  },
  {
    _id: "cat-pakistani",
    name: "Royal Pakistani",
    slug: "royal-pakistani",
    description:
      "Slow-cooked classics from the royal kitchens of the subcontinent.",
    sortOrder: 2,
    isActive: true,
  },
  {
    _id: "cat-continental",
    name: "Continental & Chinese",
    slug: "continental-chinese",
    description: "Elegant continental plates and wok-tossed Chinese favourites.",
    sortOrder: 3,
    isActive: true,
  },
  {
    _id: "cat-desserts",
    name: "Desserts & Beverages",
    slug: "desserts-beverages",
    description: "Sweet finales and refreshing drinks to complete your feast.",
    sortOrder: 4,
    isActive: true,
  },
];

const menuItems: MenuItem[] = [
  {
    _id: "item-1",
    name: "Chicken Tikka Boti",
    description:
      "Charcoal-grilled chicken marinated in yoghurt, smoked spices and mustard oil.",
    price: 1600,
    imageUrl: "/images/bbq-skewers.jpg",
    categoryId: "cat-bbq",
    isFeatured: true,
    isAvailable: true,
    sortOrder: 1,
  },
  {
    _id: "item-2",
    name: "Seekh Kabab Platter",
    description:
      "Hand-minced beef seekh kababs grilled over open flame, served with mint chutney and onion salad.",
    price: 1450,
    imageUrl: "/images/bbq-platter.jpg",
    categoryId: "cat-bbq",
    isFeatured: false,
    isAvailable: true,
    sortOrder: 2,
  },
  {
    _id: "item-3",
    name: "Malai Boti",
    description:
      "Creamy, mildly spiced chicken boti finished with butter and fresh coriander.",
    price: 1750,
    imageUrl: "/images/grilled-chicken.jpg",
    categoryId: "cat-bbq",
    isFeatured: true,
    isAvailable: true,
    sortOrder: 3,
  },
  {
    _id: "item-4",
    name: "Tandoori Naan & Kulcha",
    description:
      "Fresh from the tandoor — soft naan and stuffed kulcha brushed with garlic butter.",
    price: 250,
    imageUrl: "/images/naan.jpg",
    categoryId: "cat-bbq",
    isFeatured: false,
    isAvailable: true,
    sortOrder: 4,
  },
  {
    _id: "item-5",
    name: "Chicken Karahi",
    description:
      "Signature karahi cooked in tomatoes, green chillies and freshly ground whole spices.",
    price: 2400,
    imageUrl: "/images/karahi.jpg",
    categoryId: "cat-pakistani",
    isFeatured: true,
    isAvailable: true,
    sortOrder: 1,
  },
  {
    _id: "item-6",
    name: "Mutton Handi",
    description:
      "Slow-cooked mutton in a rich, creamy handi gravy with aromatic spices.",
    price: 3400,
    imageUrl: "/images/handi.jpg",
    categoryId: "cat-pakistani",
    isFeatured: false,
    isAvailable: true,
    sortOrder: 2,
  },
  {
    _id: "item-7",
    name: "Nihari & Naan",
    description:
      "Overnight-simmered nihari topped with ginger, green chilli and lemon, served with tandoori naan.",
    price: 1900,
    imageUrl: "/images/naan-curry.jpg",
    categoryId: "cat-pakistani",
    isFeatured: false,
    isAvailable: true,
    sortOrder: 3,
  },
  {
    _id: "item-8",
    name: "Royal Chicken Biryani",
    description:
      "Fragrant long-grain basmati layered with spiced chicken, saffron and fried onions.",
    price: 1300,
    imageUrl: "/images/curry-rice.jpg",
    categoryId: "cat-pakistani",
    isFeatured: true,
    isAvailable: true,
    sortOrder: 4,
  },
  {
    _id: "item-9",
    name: "Darbar Royal Spread",
    description:
      "A complete family feast of BBQ, karahi, biryani, naan, raita and salad — priced per head.",
    price: 3800,
    imageUrl: "/images/royal-spread.jpg",
    categoryId: "cat-pakistani",
    isFeatured: false,
    isAvailable: true,
    sortOrder: 5,
  },
  {
    _id: "item-10",
    name: "Grilled Fish with Lemon Butter",
    description:
      "Whole grilled fish glazed with lemon butter, served with herb rice and vegetables.",
    price: 2700,
    imageUrl: "/images/grilled-fish.jpg",
    categoryId: "cat-continental",
    isFeatured: true,
    isAvailable: true,
    sortOrder: 1,
  },
  {
    _id: "item-11",
    name: "Chicken Alfredo Pasta",
    description:
      "Creamy parmesan alfredo with grilled chicken and garlic bread.",
    price: 1550,
    imageUrl: "/images/white-pasta.jpg",
    categoryId: "cat-continental",
    isFeatured: false,
    isAvailable: true,
    sortOrder: 2,
  },
  {
    _id: "item-12",
    name: "Spicy Arrabbiata Pasta",
    description: "Tomato, garlic and chilli penne with fresh basil.",
    price: 1450,
    imageUrl: "/images/pasta.jpg",
    categoryId: "cat-continental",
    isFeatured: false,
    isAvailable: true,
    sortOrder: 3,
  },
  {
    _id: "item-13",
    name: "Crispy Fried Chicken",
    description:
      "Golden, crunchy chicken platter with fries, dip and garlic sauce.",
    price: 1350,
    imageUrl: "/images/fried-chicken.jpg",
    categoryId: "cat-continental",
    isFeatured: false,
    isAvailable: true,
    sortOrder: 4,
  },
  {
    _id: "item-14",
    name: "Chocolate Fudge Cake",
    description: "Rich dark chocolate layers with silky fudge ganache.",
    price: 950,
    imageUrl: "/images/chocolate-cake.jpg",
    categoryId: "cat-desserts",
    isFeatured: true,
    isAvailable: true,
    sortOrder: 1,
  },
  {
    _id: "item-15",
    name: "New York Cheesecake",
    description: "Baked vanilla cheesecake with berry compote.",
    price: 850,
    imageUrl: "/images/cheesecake.jpg",
    categoryId: "cat-desserts",
    isFeatured: false,
    isAvailable: true,
    sortOrder: 2,
  },
  {
    _id: "item-16",
    name: "Strawberry Trifle",
    description: "Layers of sponge, cream and fresh strawberries.",
    price: 650,
    imageUrl: "/images/strawberry-dessert.jpg",
    categoryId: "cat-desserts",
    isFeatured: false,
    isAvailable: true,
    sortOrder: 3,
  },
];

export const defaultMenu: { categories: MenuCategory[]; items: MenuItem[] } = {
  categories: menuCategories,
  items: menuItems,
};

export const defaultServices: Service[] = [
  {
    _id: "svc-1",
    title: "Weddings & Valima",
    slug: "weddings-valima",
    description:
      "Full-service catering for nikkah, walima and valima dinners — from grand menus and live stations to uniformed service staff.",
    features: [
      "Custom multi-course menus",
      "Live BBQ & dessert stations",
      "Elegant table setting & service staff",
    ],
    imageUrl: "/images/wedding-reception.jpg",
    publicId: "",
    isActive: true,
    sortOrder: 1,
  },
  {
    _id: "svc-2",
    title: "Mehndi & Mayoon",
    slug: "mehndi-mayoon",
    description:
      "Vibrant, festive catering for mehndi and mayoon nights — colourful live counters, desi favourites and late-night snacks.",
    features: [
      "Live chaat & pani puri counters",
      "Desi dinner & BBQ stations",
      "Late-night snacks & desserts",
    ],
    imageUrl: "/images/celebration.jpg",
    publicId: "",
    isActive: true,
    sortOrder: 2,
  },
  {
    _id: "svc-3",
    title: "Corporate Events",
    slug: "corporate-events",
    description:
      "Polished catering for corporate dinners, product launches and office celebrations with punctual, professional service.",
    features: [
      "Buffet & plated service",
      "Executive lunch boxes",
      "Professional on-site team",
    ],
    imageUrl: "/images/banquet-hall.jpg",
    publicId: "",
    isActive: true,
    sortOrder: 3,
  },
  {
    _id: "svc-4",
    title: "Private Dawats",
    slug: "private-dawats",
    description:
      "Intimate family dinners and dawats hosted at home or a venue, with menus tailored to your guests.",
    features: [
      "Home & venue catering",
      "Custom family menus",
      "Chef-served live counters",
    ],
    imageUrl: "/images/outdoor-dining.jpg",
    publicId: "",
    isActive: true,
    sortOrder: 4,
  },
  {
    _id: "svc-5",
    title: "Live BBQ & Tandoor",
    slug: "live-bbq-tandoor",
    description:
      "Charcoal grills and clay tandoor brought to your venue — smoky tikka, seekh kababs and hot naan prepared before your guests.",
    features: [
      "Live charcoal grill stations",
      "Clay tandoor naan & kulcha",
      "Uniformed BBQ chefs",
    ],
    imageUrl: "/images/bbq-skewers.jpg",
    publicId: "",
    isActive: true,
    sortOrder: 5,
  },
  {
    _id: "svc-6",
    title: "Royal Pakistani Cuisine",
    slug: "royal-pakistani-cuisine",
    description:
      "Heritage recipes from across Pakistan — slow-cooked karahi, handi, nihari and biryani crafted in royal style.",
    features: [
      "Karahi, handi & nihari",
      "Signature biryani",
      "Fresh masala preparation daily",
    ],
    imageUrl: "/images/karahi.jpg",
    publicId: "",
    isActive: true,
    sortOrder: 6,
  },
  {
    _id: "svc-7",
    title: "Continental & Chinese",
    slug: "continental-chinese",
    description:
      "Elegant continental plates and wok-tossed Chinese favourites for guests who love variety.",
    features: [
      "Grilled fish & steaks",
      "Pasta & baked dishes",
      "Chinese live wok counter",
    ],
    imageUrl: "/images/grilled-fish.jpg",
    publicId: "",
    isActive: true,
    sortOrder: 7,
  },
  {
    _id: "svc-8",
    title: "Customized Event Menus",
    slug: "customized-event-menus",
    description:
      "A menu designed around your taste, budget and guest count — with tastings and expert guidance from our chefs.",
    features: [
      "Bespoke menu planning",
      "Per-head budget options",
      "Complimentary tasting session",
    ],
    imageUrl: "/images/royal-spread.jpg",
    publicId: "",
    isActive: true,
    sortOrder: 8,
  },
];

export const defaultGallery: GalleryImage[] = [
  {
    _id: "gal-1",
    title: "Royal Wedding Reception",
    eventType: "Wedding",
    imageUrl: "/images/wedding-reception.jpg",
    publicId: "",
    isFeatured: true,
    sortOrder: 1,
  },
  {
    _id: "gal-2",
    title: "Banquet Hall Dinner",
    eventType: "Wedding",
    imageUrl: "/images/banquet-hall.jpg",
    publicId: "",
    isFeatured: false,
    sortOrder: 2,
  },
  {
    _id: "gal-3",
    title: "Darbar Catering Spread",
    eventType: "Catering",
    imageUrl: "/images/royal-spread.jpg",
    publicId: "",
    isFeatured: true,
    sortOrder: 3,
  },
  {
    _id: "gal-4",
    title: "Live BBQ Station",
    eventType: "Live BBQ",
    imageUrl: "/images/bbq-skewers.jpg",
    publicId: "",
    isFeatured: true,
    sortOrder: 4,
  },
  {
    _id: "gal-5",
    title: "Dessert Buffet",
    eventType: "Wedding",
    imageUrl: "/images/dessert-buffet.jpg",
    publicId: "",
    isFeatured: false,
    sortOrder: 5,
  },
  {
    _id: "gal-6",
    title: "Corporate Celebration",
    eventType: "Corporate",
    imageUrl: "/images/celebration.jpg",
    publicId: "",
    isFeatured: true,
    sortOrder: 6,
  },
  {
    _id: "gal-7",
    title: "Grilled Platter",
    eventType: "Live BBQ",
    imageUrl: "/images/bbq-platter.jpg",
    publicId: "",
    isFeatured: false,
    sortOrder: 7,
  },
  {
    _id: "gal-8",
    title: "Outdoor Family Dawaat",
    eventType: "Private Dawaat",
    imageUrl: "/images/outdoor-dining.jpg",
    publicId: "",
    isFeatured: true,
    sortOrder: 8,
  },
];

export const defaultTestimonials: Testimonial[] = [
  {
    _id: "tst-1",
    clientName: "Ahmed Raza",
    eventType: "Walima · Karachi",
    message:
      "Darbar-E-Khaas catered our walima for 800 guests. The live BBQ and karahi were the talk of the night — flawless food and service from start to finish.",
    rating: 5,
    imageUrl: "",
    isApproved: true,
    isFeatured: true,
    sortOrder: 1,
  },
  {
    _id: "tst-2",
    clientName: "Fatima Khan",
    eventType: "Mehndi · DHA",
    message:
      "Everyone asked us who catered the mehndi! The live counters, dessert table and presentation were beautiful. Truly royal taste.",
    rating: 5,
    imageUrl: "",
    isApproved: true,
    isFeatured: true,
    sortOrder: 2,
  },
  {
    _id: "tst-3",
    clientName: "Bilal Ahmed",
    eventType: "Corporate Dinner",
    message:
      "Professional, punctual and delicious. Our leadership dinner at the office was handled beautifully and the continental menu was spot on.",
    rating: 5,
    imageUrl: "",
    isApproved: true,
    isFeatured: true,
    sortOrder: 3,
  },
];
