/* =========================================================
   PRODUCTS DATA
   Static local dataset (no external API) so the store works
   reliably offline / without depending on a third-party API.
   Images are placeholder images generated on the fly.
   ========================================================= */

const PRODUCTS = [
  // ---------------- MOBILES ----------------
  { id: 1,  category: "mobiles", brand: "Samsung", name: "Samsung Galaxy S24 Ultra", price: 42999, oldPrice: 47999, rating: 4.7, img: "https://placehold.co/500x500/1b2a4a/ffffff?text=Galaxy+S24+Ultra", desc: "6.8'' Dynamic AMOLED, Snapdragon 8 Gen3, 200MP camera, S-Pen included, 5000mAh battery." },
  { id: 2,  category: "mobiles", brand: "iPhone",  name: "iPhone 15 Pro Max",       price: 59999, oldPrice: 64999, rating: 4.9, img: "https://placehold.co/500x500/2b2b2b/ffffff?text=iPhone+15+Pro+Max", desc: "A17 Pro chip, titanium frame, 48MP main camera, ProMotion display, USB-C." },
  { id: 3,  category: "mobiles", brand: "Xiaomi",  name: "Xiaomi 14 Pro",          price: 27999, oldPrice: 30999, rating: 4.5, img: "https://placehold.co/500x500/ff6b35/ffffff?text=Xiaomi+14+Pro", desc: "Leica optics, Snapdragon 8 Gen3, 120W HyperCharge, WQHD+ AMOLED display." },
  { id: 4,  category: "mobiles", brand: "Lenovo",  name: "Lenovo Legion Phone Duel", price: 21999, oldPrice: 24999, rating: 4.3, img: "https://placehold.co/500x500/292929/ffffff?text=Legion+Phone", desc: "Gaming-focused phone with dual cooling fans, 144Hz display, and 5500mAh battery." },
  { id: 5,  category: "mobiles", brand: "Oppo",    name: "Oppo Find X7",          price: 24999, oldPrice: 27999, rating: 4.4, img: "https://placehold.co/500x500/22a699/ffffff?text=Oppo+Find+X7", desc: "Hasselblad co-engineered camera, 100W SuperVOOC charging, curved AMOLED display." },
  { id: 6,  category: "mobiles", brand: "HTC",     name: "HTC U24 Pro",           price: 15999, oldPrice: 17999, rating: 4.0, img: "https://placehold.co/500x500/6a4c93/ffffff?text=HTC+U24+Pro", desc: "Compact flagship with clean Android experience and dependable all-day battery." },
  { id: 7,  category: "mobiles", brand: "Nokia",   name: "Nokia XR30",            price: 12999, oldPrice: 14999, rating: 4.1, img: "https://placehold.co/500x500/003a70/ffffff?text=Nokia+XR30", desc: "Rugged, drop-proof design, MIL-STD-810H certified, 3-day battery life." },
  { id: 8,  category: "mobiles", brand: "Huawei",  name: "Huawei P70 Pro",        price: 26999, oldPrice: 29999, rating: 4.4, img: "https://placehold.co/500x500/c8102e/ffffff?text=Huawei+P70+Pro", desc: "XMAGE imaging system, HarmonyOS, elegant curved glass body." },

  // ---------------- LAPTOPS ----------------
  { id: 9,  category: "laptops", brand: "HP",      name: "HP Spectre x360",       price: 54999, oldPrice: 59999, rating: 4.6, img: "https://placehold.co/500x500/0096d6/ffffff?text=HP+Spectre+x360", desc: "Convertible 2-in-1, Intel Core Ultra 7, OLED touch display, gem-cut design." },
  { id: 10, category: "laptops", brand: "Asus",    name: "Asus ROG Zephyrus G14", price: 62999, oldPrice: 67999, rating: 4.7, img: "https://placehold.co/500x500/000000/ffffff?text=ROG+Zephyrus+G14", desc: "RTX 4070, Ryzen 9, AniMe Matrix lid, 165Hz QHD+ display for gaming on the go." },
  { id: 11, category: "laptops", brand: "Mac",     name: "MacBook Pro 16'' M3",   price: 89999, oldPrice: 94999, rating: 4.9, img: "https://placehold.co/500x500/1d1d1f/ffffff?text=MacBook+Pro+16", desc: "Apple M3 Pro chip, Liquid Retina XDR display, up to 22 hours of battery life." },
  { id: 12, category: "laptops", brand: "Dell",    name: "Dell XPS 13 Plus",      price: 47999, oldPrice: 52999, rating: 4.5, img: "https://placehold.co/500x500/4a90d9/ffffff?text=Dell+XPS+13", desc: "Edge-to-edge keyboard, capacitive function row, InfinityEdge 13.4'' display." },
  { id: 13, category: "laptops", brand: "Samsung", name: "Samsung Galaxy Book4 Pro", price: 44999, oldPrice: 49999, rating: 4.4, img: "https://placehold.co/500x500/1b2a4a/ffffff?text=Galaxy+Book4+Pro", desc: "AMOLED touch display, Intel Core Ultra, ultra-slim 1.15kg magnesium body." },
  { id: 14, category: "laptops", brand: "Huawei",  name: "Huawei MateBook X Pro", price: 41999, oldPrice: 45999, rating: 4.3, img: "https://placehold.co/500x500/c8102e/ffffff?text=MateBook+X+Pro", desc: "3.1K touch display, full-size keyboard, ultra-light full-metal unibody." },

  // ---------------- SMART WATCHES ----------------
  { id: 15, category: "watches", brand: "Apple",   name: "Apple Watch Ultra 2",   price: 32999, oldPrice: 35999, rating: 4.8, img: "https://placehold.co/500x500/1d1d1f/ffffff?text=Watch+Ultra+2", desc: "Titanium case, dual-frequency GPS, up to 36 hours of battery life." },
  { id: 16, category: "watches", brand: "Samsung", name: "Galaxy Watch6 Classic", price: 14999, oldPrice: 16999, rating: 4.5, img: "https://placehold.co/500x500/1b2a4a/ffffff?text=Watch6+Classic", desc: "Rotating bezel, sapphire crystal glass, advanced sleep & body composition tracking." },
  { id: 17, category: "watches", brand: "Xiaomi",  name: "Xiaomi Watch S3",       price: 4999,  oldPrice: 5999,  rating: 4.2, img: "https://placehold.co/500x500/ff6b35/ffffff?text=Watch+S3", desc: "Interchangeable bezels, AMOLED display, 15-day battery life." },
  { id: 18, category: "watches", brand: "Huawei",  name: "Huawei Watch GT4",      price: 7999,  oldPrice: 8999,  rating: 4.4, img: "https://placehold.co/500x500/c8102e/ffffff?text=Watch+GT4", desc: "Elegant design, precise health monitoring, up to 2 weeks of battery life." },
  { id: 19, category: "watches", brand: "Oppo",    name: "Oppo Watch X",          price: 8999,  oldPrice: 9999,  rating: 4.3, img: "https://placehold.co/500x500/22a699/ffffff?text=Oppo+Watch+X", desc: "Dual-engine architecture for smooth performance and 12-day battery life." },
  { id: 20, category: "watches", brand: "Lenovo",  name: "Lenovo Watch 9 Active", price: 3499,  oldPrice: 3999,  rating: 4.0, img: "https://placehold.co/500x500/292929/ffffff?text=Watch+9+Active", desc: "Lightweight fitness-focused smartwatch with 20-day standby battery." },
];

/* Egypt governorates and flat shipping fee (EGP) */
const GOVERNORATES = [
  { name: "Cairo", fee: 60 },
  { name: "Giza", fee: 60 },
  { name: "Alexandria", fee: 70 },
  { name: "Qalyubia", fee: 75 },
  { name: "Sharqia", fee: 80 },
  { name: "Dakahlia", fee: 80 },
  { name: "Gharbia", fee: 80 },
  { name: "Monufia", fee: 80 },
  { name: "Beheira", fee: 85 },
  { name: "Kafr El Sheikh", fee: 85 },
  { name: "Damietta", fee: 90 },
  { name: "Port Said", fee: 90 },
  { name: "Ismailia", fee: 90 },
  { name: "Suez", fee: 90 },
  { name: "North Sinai", fee: 130 },
  { name: "South Sinai", fee: 140 },
  { name: "Beni Suef", fee: 95 },
  { name: "Fayoum", fee: 95 },
  { name: "Minya", fee: 100 },
  { name: "Assiut", fee: 105 },
  { name: "Sohag", fee: 110 },
  { name: "Qena", fee: 115 },
  { name: "Luxor", fee: 120 },
  { name: "Aswan", fee: 130 },
  { name: "Red Sea", fee: 140 },
  { name: "New Valley", fee: 150 },
  { name: "Matrouh", fee: 130 },
];
