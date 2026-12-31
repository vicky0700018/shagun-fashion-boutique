import type {
  Category,
  Collection,
  Product,
  ProductStatus,
  StoreData,
  StoreEnquiry,
} from "./types";

const img = (name: string) => `/images/${name}.jpg`;
const DAY = 86_400_000;
const BASE = Date.UTC(2026, 10, 20);

export const DEFAULT_ADMIN = { username: "admin", password: "Shagun@12", name: "SHAGUN Admin" };

const categories: Category[] = [
  {
    id: "ethnic-wear",
    name: "Ethnic Wear",
    description: "Traditional suits, anarkalis and graceful ethnic sets.",
    image: img("category-ethnic-wear"),
    group: "ethnic",
    enabled: true,
  },
  {
    id: "kurtis",
    name: "Kurtis",
    description: "Designer and everyday kurtis in fresh prints.",
    image: img("category-kurtis"),
    group: "ethnic",
    enabled: true,
  },
  {
    id: "western-wear",
    name: "Western Wear",
    description: "Dresses, tops and easy contemporary outfits.",
    image: img("category-western-wear"),
    group: "western",
    enabled: true,
  },
  {
    id: "co-ord-sets",
    name: "Co-ord Sets",
    description: "Perfectly matched sets for effortless style.",
    image: img("category-co-ord-sets"),
    group: "western",
    enabled: true,
  },
  {
    id: "indo-western",
    name: "Indo-Western",
    description: "Fusion silhouettes with a traditional soul.",
    image: img("category-indo-western"),
    group: "western",
    enabled: true,
  },
  {
    id: "party-wear",
    name: "Party Wear",
    description: "Statement outfits for evenings to remember.",
    image: img("category-party-wear"),
    group: "western",
    enabled: true,
  },
  {
    id: "bridal-festive",
    name: "Bridal & Festive Wear",
    description: "Rich festive and bridal looks for celebrations.",
    image: img("category-bridal-festive"),
    group: "ethnic",
    enabled: true,
  },
  {
    id: "dress-materials",
    name: "Dress Materials",
    description: "Unstitched suits and fabrics in many varieties.",
    image: img("category-dress-materials"),
    group: "materials",
    enabled: true,
  },
  {
    id: "plus-size",
    name: "Plus Size Fashion",
    description: "Flattering fits and comfort in extended sizes.",
    image: img("category-plus-size"),
    group: "ethnic",
    enabled: true,
  },
];

interface SeedProduct {
  file: string;
  name: string;
  categoryId: string;
  description: string;
  colours: string[];
  sizes: string[];
  varieties: string[];
  detail: string;
  isNew?: boolean;
  status?: ProductStatus;
}

const READY = ["S", "M", "L", "XL", "XXL"];

const seedProducts: SeedProduct[] = [
  {
    file: "product-01-printed-kurti",
    name: "Designer Printed Kurti",
    categoryId: "kurtis",
    description:
      "An A-line designer kurti in a soft floral print with three-quarter sleeves. Easy to pair with palazzos or trousers for a polished everyday look.",
    colours: ["Rose Pink", "Cream", "Sky Blue"],
    sizes: READY,
    varieties: ["A-line", "Floral Print", "Rayon"],
    detail: "detail-print",
    isNew: true,
  },
  {
    file: "product-02-anarkali-suit",
    name: "Embroidered Anarkali Suit",
    categoryId: "ethnic-wear",
    description:
      "A floor-length anarkali with fine thread and zari embroidery, finished with a sheer net dupatta. A graceful choice for weddings and family functions.",
    colours: ["Emerald Green", "Maroon", "Navy Blue"],
    sizes: ["M", "L", "XL", "XXL"],
    varieties: ["Anarkali", "Embroidered", "With Dupatta"],
    detail: "detail-embroidery",
    isNew: true,
  },
  {
    file: "product-03-coord-set",
    name: "Elegant Co-ord Set",
    categoryId: "co-ord-sets",
    description:
      "A relaxed collared top with matching tapered trousers in a breathable linen blend. Clean, minimal and ready for work or weekends.",
    colours: ["Beige", "Olive", "Black"],
    sizes: ["S", "M", "L", "XL"],
    varieties: ["Two-piece", "Linen Blend", "Solid"],
    detail: "detail-drape",
  },
  {
    file: "product-04-floral-dress",
    name: "Floral Western Dress",
    categoryId: "western-wear",
    description:
      "A flowy knee-length dress with puff sleeves and a fresh blue floral print. Light, feminine and perfect for day outings.",
    colours: ["Blue Floral", "Pink Floral"],
    sizes: ["S", "M", "L"],
    varieties: ["Knee Length", "Puff Sleeves", "Printed"],
    detail: "detail-print",
    isNew: true,
  },
  {
    file: "product-05-indo-western",
    name: "Draped Indo-Western Jacket Set",
    categoryId: "indo-western",
    description:
      "A three-piece fusion set with a cape jacket, crop top and draped dhoti pants. A modern statement for sangeets and festive evenings.",
    colours: ["Rust Orange", "Teal", "Wine"],
    sizes: ["S", "M", "L", "XL"],
    varieties: ["Three-piece", "Cape Jacket", "Dhoti Pants"],
    detail: "detail-festive",
    isNew: true,
  },
  {
    file: "product-06-party-dress",
    name: "Sequin Party Wear Dress",
    categoryId: "party-wear",
    description:
      "A sequin-embellished knee-length dress with sheer sleeves. Designed to catch the light at cocktail evenings and celebrations.",
    colours: ["Black", "Wine", "Rose Gold"],
    sizes: ["S", "M", "L", "XL"],
    varieties: ["Sequin Work", "Sheer Sleeves", "Knee Length"],
    detail: "detail-drape",
  },
  {
    file: "product-07-festive-suit-set",
    name: "Festive Suit Set",
    categoryId: "bridal-festive",
    description:
      "A silk-blend kurta suit set with gota-patti detailing and a matching dupatta. Rich colour and comfortable fit for festive days.",
    colours: ["Magenta", "Mustard", "Royal Blue"],
    sizes: ["M", "L", "XL", "XXL"],
    varieties: ["Kurta Set", "Gota-patti", "With Dupatta"],
    detail: "detail-festive",
    isNew: true,
  },
  {
    file: "product-08-bridal-lehenga",
    name: "Bridal Lehenga Ensemble",
    categoryId: "bridal-festive",
    description:
      "A heavily embroidered bridal lehenga with a matching blouse and a long trailing dupatta. Made for the most special day.",
    colours: ["Blush Pink", "Red", "Champagne Gold"],
    sizes: ["S", "M", "L", "XL"],
    varieties: ["Lehenga Choli", "Heavy Embroidery", "Semi-stitched"],
    detail: "detail-embroidery",
  },
  {
    file: "product-09-cotton-dress-material",
    name: "Cotton Dress Material",
    categoryId: "dress-materials",
    description:
      "An unstitched cotton set with block-printed top fabric, plain bottom and a printed cotton dupatta. Soft, breathable and ideal for daily wear.",
    colours: ["Sky Blue", "Peach", "Mint Green"],
    sizes: ["Unstitched"],
    varieties: ["Pure Cotton", "Block Print", "Top, Bottom & Dupatta"],
    detail: "detail-print",
    isNew: true,
  },
  {
    file: "product-10-unstitched-suit",
    name: "Designer Unstitched Suit",
    categoryId: "dress-materials",
    description:
      "A premium unstitched suit with an embroidered neckline panel and an organza dupatta. Tailor it to your own perfect fit.",
    colours: ["Wine", "Bottle Green", "Navy Blue"],
    sizes: ["Unstitched"],
    varieties: ["Silk Blend", "Embroidered Neck", "Organza Dupatta"],
    detail: "detail-embroidery",
  },
  {
    file: "product-11-plus-size-kurti",
    name: "Plus Size Flared Kurti",
    categoryId: "plus-size",
    description:
      "A comfortable flared kurti cut for a flattering fall, with subtle embroidery at the neckline. Available in extended sizes.",
    colours: ["Bottle Green", "Navy Blue", "Maroon"],
    sizes: ["XL", "XXL", "3XL", "4XL", "5XL"],
    varieties: ["Flared", "Embroidered Neck", "Rayon"],
    detail: "detail-drape",
    isNew: true,
  },
  {
    file: "product-12-casual-top",
    name: "Casual Western Top",
    categoryId: "western-wear",
    description:
      "A crisp cotton top with balloon sleeves that pairs effortlessly with jeans or skirts. A wardrobe staple for casual days.",
    colours: ["White", "Black", "Lavender"],
    sizes: ["S", "M", "L", "XL"],
    varieties: ["Balloon Sleeves", "Cotton", "Casual"],
    detail: "detail-drape",
  },
  {
    file: "product-13-traditional-set",
    name: "Traditional Ethnic Set",
    categoryId: "ethnic-wear",
    description:
      "A bandhani-inspired kurta set with a contrast dupatta. Classic colours and timeless charm for poojas and gatherings.",
    colours: ["Mustard", "Maroon", "Teal"],
    sizes: READY,
    varieties: ["Kurta Set", "Bandhani Print", "With Dupatta"],
    detail: "detail-festive",
  },
  {
    file: "product-14-festive-sharara",
    name: "Premium Festive Sharara Set",
    categoryId: "bridal-festive",
    description:
      "A sequinned short kurta with a flared sharara and dupatta in an ivory and gold palette. Elegant for engagements and receptions.",
    colours: ["Ivory", "Champagne Gold", "Blush Pink"],
    sizes: ["S", "M", "L", "XL"],
    varieties: ["Sharara Set", "Sequin Work", "With Dupatta"],
    detail: "detail-embroidery",
    isNew: true,
  },
  {
    file: "product-15-casual-kurti",
    name: "Printed Casual Kurti",
    categoryId: "kurtis",
    description:
      "A short cotton kurti in a neat geometric print. Looks great with jeans and suits college, office and travel.",
    colours: ["Indigo", "Mustard", "Peach"],
    sizes: READY,
    varieties: ["Short Kurti", "Geometric Print", "Cotton"],
    detail: "detail-print",
  },
  {
    file: "product-16-palazzo-set",
    name: "Designer Palazzo Set",
    categoryId: "ethnic-wear",
    description:
      "A straight kurta with wide printed palazzos and a light dupatta. Breezy, graceful and comfortable all day.",
    colours: ["Peach", "Mint Green", "Lavender"],
    sizes: ["M", "L", "XL", "XXL"],
    varieties: ["Palazzo Set", "Three-piece", "Printed Bottom"],
    detail: "detail-print",
    isNew: true,
  },
  {
    file: "product-17-embroidered-dress-material",
    name: "Embroidered Dress Material",
    categoryId: "dress-materials",
    description:
      "A georgette dress material with delicate thread and mirror embroidery and a matching chiffon dupatta. Lovely for festive tailoring.",
    colours: ["Mint Green", "Peach", "Lavender"],
    sizes: ["Unstitched"],
    varieties: ["Georgette", "Mirror Work", "Chiffon Dupatta"],
    detail: "detail-embroidery",
  },
  {
    file: "product-18-premium-party-outfit",
    name: "Premium Party Wear Outfit",
    categoryId: "party-wear",
    description:
      "A satin gown with a draped one-shoulder neckline and a fluid floor-length fall. Understated glamour for formal evenings.",
    colours: ["Midnight Blue", "Wine", "Emerald Green"],
    sizes: ["S", "M", "L"],
    varieties: ["Gown", "One-shoulder", "Satin"],
    detail: "detail-drape",
    status: "out-of-stock",
  },
  {
    file: "product-19-floral-coord-set",
    name: "Floral Co-ord Set",
    categoryId: "co-ord-sets",
    description:
      "A cropped shirt and matching flared midi skirt in a cheerful floral print. A ready-made outfit for brunches and holidays.",
    colours: ["Coral", "Cream", "Sky Blue"],
    sizes: ["S", "M", "L", "XL"],
    varieties: ["Two-piece", "Skirt Set", "Floral Print"],
    detail: "detail-print",
    isNew: true,
  },
  {
    file: "product-20-traditional-festive-suit",
    name: "Traditional Festive Suit",
    categoryId: "ethnic-wear",
    description:
      "A banarasi-style silk suit with woven zari borders and a rich dupatta. A traditional favourite for festivals and weddings.",
    colours: ["Royal Purple", "Maroon", "Bottle Green"],
    sizes: ["M", "L", "XL", "XXL"],
    varieties: ["Banarasi Weave", "Zari Border", "With Dupatta"],
    detail: "detail-festive",
  },
];

function buildProducts(): Product[] {
  return seedProducts.map((p, index) => {
    const category = categories.find((c) => c.id === p.categoryId);
    const image = img(p.file);
    return {
      id: `p${index + 1}`,
      name: p.name,
      categoryId: p.categoryId,
      description: p.description,
      image,
      gallery: [img(p.detail), category ? category.image : image],
      colours: p.colours,
      sizes: p.sizes,
      varieties: p.varieties,
      status: p.status ?? "available",
      isNew: p.isNew ?? false,
      createdAt: BASE + index * DAY,
    };
  });
}

const collections: Collection[] = [
  {
    id: "everyday-elegance",
    title: "Everyday Elegance",
    description:
      "Comfortable kurtis, co-ords and easy outfits that keep you looking polished from morning to evening.",
    image: img("collection-everyday-elegance"),
    productIds: ["p1", "p15", "p12", "p3", "p11", "p16"],
    active: true,
  },
  {
    id: "festive-glamour",
    title: "Festive Glamour",
    description:
      "Rich colours, shimmering details and graceful silhouettes for every festival and celebration.",
    image: img("collection-festive-glamour"),
    productIds: ["p7", "p14", "p2", "p20"],
    active: true,
  },
  {
    id: "contemporary-collection",
    title: "Contemporary Collection",
    description:
      "Modern cuts, fusion styles and fresh western looks for the woman who loves to stay current.",
    image: img("collection-contemporary"),
    productIds: ["p3", "p19", "p5", "p4", "p12"],
    active: true,
  },
  {
    id: "party-wear-collection",
    title: "Party Wear Collection",
    description:
      "Statement dresses and evening outfits that are ready when the invitation arrives.",
    image: img("collection-party-wear"),
    productIds: ["p6", "p18", "p19", "p4"],
    active: true,
  },
  {
    id: "traditional-collection",
    title: "Traditional Collection",
    description:
      "Timeless suits, classic weaves and dress materials that celebrate traditional charm.",
    image: img("collection-traditional"),
    productIds: ["p13", "p20", "p2", "p10"],
    active: true,
  },
  {
    id: "exclusive-fashion-collection",
    title: "Exclusive Fashion Collection",
    description:
      "Our most special pieces, from bridal ensembles to premium designer sets, chosen for unforgettable occasions.",
    image: img("collection-exclusive"),
    productIds: ["p8", "p14", "p5", "p17"],
    active: true,
  },
];

const enquiries: StoreEnquiry[] = [
  {
    id: "e1",
    customerName: "Snehal Patil",
    phone: "+91 98230 11223",
    productId: "p2",
    productName: "Embroidered Anarkali Suit",
    preferredColour: "Emerald Green",
    preferredSize: "L",
    channel: "whatsapp",
    status: "new",
    notes: "Asked for availability for upcoming family wedding.",
    createdAt: BASE + 21 * DAY,
  },
  {
    id: "e2",
    customerName: "Priya Kulkarni",
    phone: "+91 97654 44556",
    productId: "p1",
    productName: "Designer Printed Kurti",
    preferredColour: "Rose Pink",
    preferredSize: "M",
    channel: "website",
    status: "contacted",
    notes: "Shared available shades on WhatsApp; visiting store tomorrow evening.",
    createdAt: BASE + 20 * DAY,
  },
  {
    id: "e3",
    customerName: "Aarti Deshmukh",
    phone: "+91 99220 77889",
    productId: "p8",
    productName: "Bridal Lehenga Ensemble",
    preferredColour: "Blush Pink",
    preferredSize: "M",
    channel: "walk-in",
    status: "confirmed",
    notes: "Reserved for trial and blouse measurement at Narayan Peth store.",
    createdAt: BASE + 19 * DAY,
  },
  {
    id: "e4",
    customerName: "Meera Joshi",
    phone: "+91 98501 33445",
    productId: "p9",
    productName: "Cotton Dress Material",
    preferredColour: "Sky Blue",
    preferredSize: "Unstitched",
    channel: "call",
    status: "completed",
    notes: "Picked up 2 sets from store.",
    createdAt: BASE + 17 * DAY,
  },
];

export function createSeed(): StoreData {
  return {
    products: buildProducts(),
    categories: categories.map((c) => ({ ...c })),
    collections: collections.map((c) => ({ ...c, productIds: [...c.productIds] })),
    hero: {
      image: img("shagun-hero"),
      heading: "Discover Your Style. Celebrate Every Moment.",
      description:
        "Explore elegant ethnic wear, contemporary fashion and exclusive collections at SHAGUN.",
      primaryCta: "Explore Collections",
      secondaryCta: "Contact Us",
    },
    promos: [
      {
        id: "promo-new",
        title: "Fresh Styles, Now In Store",
        text: "New kurtis, festive sets and dress materials have just arrived. See what is available today.",
        image: img("banner-new-arrivals"),
        ctaText: "View New Arrivals",
        link: "/new-arrivals",
        active: true,
      },
    ],
    content: {
      aboutIntro:
        "Welcome to SHAGUN, your destination for elegant women's fashion in Ichalkaranji. We bring together beautiful ethnic wear, contemporary western styles, festive outfits and diverse dress material varieties to help every woman express her unique style.",
      aboutBody:
        "At our store you can see, touch and try each piece before you choose. From everyday kurtis to bridal and festive outfits, our team is happy to help you find the colours, sizes and varieties that suit you best.",
      address: "5/114, Near Narayan Peth, Kagwade Mala, Ichalkaranji, Maharashtra 416115, India.",
      phone: "+91 98232 37337",
      instagram: "https://www.instagram.com/shagunnx/?hl=en",
      footerDescription:
        "SHAGUN is a women's fashion store in Ichalkaranji offering ethnic wear, western wear, festive outfits and dress materials.",
      whyChoose: [
        {
          id: "w1",
          title: "Latest Fashion Varieties",
          text: "Fresh styles arrive regularly, so there is always something new to discover.",
        },
        {
          id: "w2",
          title: "Elegant Designs",
          text: "Carefully chosen prints, embroidery and silhouettes with a refined finish.",
        },
        {
          id: "w3",
          title: "Multiple Clothing Categories",
          text: "Ethnic, western, indo-western, festive wear and dress materials under one roof.",
        },
        {
          id: "w4",
          title: "Fashion for Every Occasion",
          text: "From daily wear to weddings, find the right outfit for every moment.",
        },
        {
          id: "w5",
          title: "Plus Size Options",
          text: "Flattering fits in extended sizes, because style belongs to everyone.",
        },
        {
          id: "w6",
          title: "Personalised Store Assistance",
          text: "Friendly in-store help with colours, sizes and styling suggestions.",
        },
      ],
    },
    admin: { ...DEFAULT_ADMIN },
    enquiries: enquiries.map((e) => ({ ...e })),
    activity: [{ id: "a0", text: "Demo store data loaded", at: BASE + 21 * DAY }],
  };
}
