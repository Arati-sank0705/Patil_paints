// ==========================================
// PAITIT - Paint Shop Data
// ==========================================

const products = [
  // INTERIOR PAINTS
  { id: 1, name: "Royal Silk Matte", category: "interior", price: 1299, originalPrice: 1599, color: "#F5E6D3", colorName: "Warm Ivory", finish: "Matte", coverage: "130-140 sq ft/L", size: "4L", description: "Ultra-smooth matte finish with excellent hiding power. Perfect for bedrooms and living areas.", rating: 4.5, reviews: 128, featured: true, inStock: true },
  { id: 2, name: "Velvet Touch Emulsion", category: "interior", price: 1899, originalPrice: 2299, color: "#A8D8EA", colorName: "Sky Serenity", finish: "Satin", coverage: "120-130 sq ft/L", size: "4L", description: "Premium satin finish that adds elegance to any room. Washable and stain-resistant.", rating: 4.7, reviews: 256, featured: true, inStock: true },
  { id: 3, name: "EcoFresh Interior", category: "interior", price: 999, originalPrice: 1199, color: "#C8E6C9", colorName: "Mint Breeze", finish: "Matte", coverage: "140-150 sq ft/L", size: "4L", description: "Low-VOC eco-friendly paint with anti-bacterial properties. Safe for kids rooms.", rating: 4.3, reviews: 89, featured: false, inStock: true },
  { id: 4, name: "Luxury Sheen Gold", category: "interior", price: 2499, originalPrice: 2999, color: "#FFD700", colorName: "Royal Gold", finish: "Gloss", coverage: "100-110 sq ft/L", size: "4L", description: "Metallic gold finish for accent walls and feature areas. Stunning luxurious ambiance.", rating: 4.8, reviews: 67, featured: true, inStock: true },
  { id: 5, name: "Suede Effect Interior", category: "interior", price: 1699, originalPrice: 1999, color: "#D4A574", colorName: "Warm Caramel", finish: "Textured", coverage: "80-90 sq ft/L", size: "4L", description: "Beautiful suede-like textured finish. Adds depth and character to feature walls.", rating: 4.4, reviews: 43, featured: false, inStock: true },
  { id: 6, name: "Classic Matt Emulsion", category: "interior", price: 799, originalPrice: 999, color: "#E8E8E8", colorName: "Cloud White", finish: "Matte", coverage: "150-160 sq ft/L", size: "4L", description: "Affordable yet high-quality matte emulsion. Excellent coverage in just two coats.", rating: 4.1, reviews: 312, featured: false, inStock: true },

  // EXTERIOR PAINTS
  { id: 7, name: "WeatherGuard Ultra", category: "exterior", price: 2199, originalPrice: 2699, color: "#8B4513", colorName: "Terra Brown", finish: "Semi-Gloss", coverage: "100-110 sq ft/L", size: "10L", description: "Premium weather-resistant exterior paint with UV protection. Lasts up to 10 years.", rating: 4.6, reviews: 198, featured: true, inStock: true },
  { id: 8, name: "StormShield Exterior", category: "exterior", price: 2899, originalPrice: 3499, color: "#2C3E50", colorName: "Midnight Navy", finish: "Gloss", coverage: "90-100 sq ft/L", size: "10L", description: "Maximum durability with anti-algae and anti-fungal properties. Waterproof formula.", rating: 4.9, reviews: 145, featured: true, inStock: true },
  { id: 9, name: "SunBlock Exterior", category: "exterior", price: 1799, originalPrice: 2199, color: "#FAFAD2", colorName: "Sunlit Cream", finish: "Satin", coverage: "110-120 sq ft/L", size: "10L", description: "Heat-reflective paint that keeps walls cool. Reduces indoor temperature by up to 5°C.", rating: 4.4, reviews: 76, featured: false, inStock: true },
  { id: 10, name: "AllSeason Flex", category: "exterior", price: 1599, originalPrice: 1899, color: "#BC8F8F", colorName: "Rosewood", finish: "Matte", coverage: "120-130 sq ft/L", size: "10L", description: "Flexible coating that resists cracking. Ideal for surfaces prone to expansion.", rating: 4.2, reviews: 54, featured: false, inStock: true },
  { id: 11, name: "RainGuard Texture", category: "exterior", price: 3299, originalPrice: 3999, color: "#708090", colorName: "Slate Grey", finish: "Textured", coverage: "60-70 sq ft/L", size: "10L", description: "Heavy-duty textured exterior finish. Excellent waterproofing and crack-bridging.", rating: 4.7, reviews: 88, featured: false, inStock: true },

  // PRIMERS
  { id: 12, name: "Universal Primer Pro", category: "primers", price: 899, originalPrice: 1099, color: "#FFFFFF", colorName: "Pure White", finish: "Matte", coverage: "160-180 sq ft/L", size: "4L", description: "All-surface primer for interior and exterior. Excellent adhesion on concrete, wood, metal.", rating: 4.5, reviews: 234, featured: true, inStock: true },
  { id: 13, name: "Stain Blocker Primer", category: "primers", price: 1299, originalPrice: 1499, color: "#F8F8FF", colorName: "Ghost White", finish: "Matte", coverage: "140-160 sq ft/L", size: "4L", description: "Heavy-duty stain blocking primer. Covers water stains and smoke damage.", rating: 4.6, reviews: 167, featured: false, inStock: true },
  { id: 14, name: "Wood Primer Special", category: "primers", price: 1099, originalPrice: 1399, color: "#FFF8DC", colorName: "Cornsilk", finish: "Matte", coverage: "120-140 sq ft/L", size: "4L", description: "Specialized wood primer with anti-termite properties. Perfect base for wood finishing.", rating: 4.3, reviews: 92, featured: false, inStock: true },
  { id: 15, name: "Metal Etch Primer", category: "primers", price: 1499, originalPrice: 1799, color: "#D3D3D3", colorName: "Light Grey", finish: "Matte", coverage: "100-120 sq ft/L", size: "4L", description: "Anti-corrosive primer for metal surfaces. Excellent rust prevention.", rating: 4.4, reviews: 71, featured: false, inStock: true }
];

const colorPalette = {
  warm: [
    { name: "Crimson Red", hex: "#DC143C" }, { name: "Coral Sunset", hex: "#FF6B6B" },
    { name: "Tangerine", hex: "#FF8C42" }, { name: "Burnt Orange", hex: "#CC5500" },
    { name: "Golden Amber", hex: "#FFBF00" }, { name: "Sunflower", hex: "#FFD700" },
    { name: "Peach Blush", hex: "#FFDAB9" }, { name: "Terracotta", hex: "#E2725B" },
    { name: "Rust", hex: "#B7410E" }, { name: "Salmon Pink", hex: "#FA8072" },
    { name: "Rose Gold", hex: "#B76E79" }, { name: "Warm Sand", hex: "#E6C9A8" },
    { name: "Papaya", hex: "#FF6347" }, { name: "Marigold", hex: "#EAA221" },
    { name: "Copper", hex: "#B87333" }, { name: "Cherry Blossom", hex: "#FFB7C5" }
  ],
  cool: [
    { name: "Ocean Blue", hex: "#006994" }, { name: "Sky Serenity", hex: "#87CEEB" },
    { name: "Teal Dream", hex: "#008080" }, { name: "Emerald Green", hex: "#50C878" },
    { name: "Forest Green", hex: "#228B22" }, { name: "Mint Fresh", hex: "#98FF98" },
    { name: "Lavender", hex: "#E6E6FA" }, { name: "Royal Purple", hex: "#7851A9" },
    { name: "Navy Depth", hex: "#000080" }, { name: "Aquamarine", hex: "#7FFFD4" },
    { name: "Cerulean", hex: "#007BA7" }, { name: "Sage Green", hex: "#9DC183" },
    { name: "Periwinkle", hex: "#CCCCFF" }, { name: "Turquoise", hex: "#40E0D0" },
    { name: "Indigo", hex: "#4B0082" }, { name: "Seafoam", hex: "#93E9BE" }
  ],
  neutral: [
    { name: "Pure White", hex: "#FFFFFF" }, { name: "Snow White", hex: "#FFFAFA" },
    { name: "Ivory Cream", hex: "#FFFFF0" }, { name: "Antique White", hex: "#FAEBD7" },
    { name: "Linen", hex: "#FAF0E6" }, { name: "Warm Beige", hex: "#D2B48C" },
    { name: "Taupe", hex: "#483C32" }, { name: "Pewter Grey", hex: "#96A8A1" },
    { name: "Silver Mist", hex: "#C0C0C0" }, { name: "Dove Grey", hex: "#B0B0B0" },
    { name: "Charcoal", hex: "#36454F" }, { name: "Midnight Black", hex: "#1A1A1A" },
    { name: "Greige", hex: "#C4B7A6" }, { name: "Mushroom", hex: "#BAA882" },
    { name: "Stone", hex: "#928E85" }, { name: "Espresso", hex: "#3C2415" }
  ]
};

const shopInfo = {
  name: "Patil Paints",
  tagline: "Transform Your World With Color",
  address: "Jyotiba Sankulan, Umbraj",
  phone: "+91 95279 35997",
  whatsapp: "919527935997",
  email: "patilsunny618@gmail.com",
  hours: "Mon-Sat: 9AM-8PM | Sun: 10AM-6PM",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d500!2d74.101831!3d17.4046955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc229917afa8d29%3A0x49c522d087e78566!2sVijay%20cycles%20%26%20toys!5e0!3m2!1sen!2sin!4v1713816164000!5m2!1sen!2sin"
};
