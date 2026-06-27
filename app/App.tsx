import { useState } from "react";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Star,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Plus,
  Minus,
  Trash2,
  Shield,
  Truck,
  RefreshCw,
  Zap,
  Cpu,
  Monitor,
  HardDrive,
  MemoryStick,
  SlidersHorizontal,
  Check,
  Heart,
  Share2,
  ArrowRight,
  Tag,
} from "lucide-react";

type Screen = "home" | "product" | "cart";

interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  badge?: "sale" | "new" | "hot";
  inStock: boolean;
  image: string;
  specs: string[];
}

const products: Product[] = [
  {
    id: 1,
    name: "GeForce RTX 4090 SUPRIM X 24G",
    brand: "MSI",
    category: "Graphics Cards",
    price: 1799.99,
    originalPrice: 1999.99,
    rating: 4.9,
    reviews: 847,
    badge: "sale",
    inStock: true,
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&h=400&fit=crop&auto=format",
    specs: ["24GB GDDR6X", "16384 CUDA Cores", "2610 MHz Boost"],
  },
  {
    id: 2,
    name: "Radeon RX 7900 XTX Gaming OC",
    brand: "Gigabyte",
    category: "Graphics Cards",
    price: 949.99,
    rating: 4.7,
    reviews: 523,
    badge: "hot",
    inStock: true,
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=600&h=400&fit=crop&auto=format",
    specs: ["24GB GDDR6", "4096 Stream Proc.", "2615 MHz Game Clk"],
  },
  {
    id: 3,
    name: "Core i9-14900K Processor",
    brand: "Intel",
    category: "Processors",
    price: 529.99,
    originalPrice: 589.99,
    rating: 4.8,
    reviews: 1204,
    badge: "sale",
    inStock: true,
    image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=600&h=400&fit=crop&auto=format",
    specs: ["24 Cores / 32 Threads", "6.0 GHz Max Turbo", "253W TDP"],
  },
  {
    id: 4,
    name: "Ryzen 9 7950X3D Processor",
    brand: "AMD",
    category: "Processors",
    price: 699.99,
    rating: 4.9,
    reviews: 689,
    badge: "new",
    inStock: true,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop&auto=format",
    specs: ["16 Cores / 32 Threads", "5.7 GHz Max Boost", "144MB L3 3D V-Cache"],
  },
  {
    id: 5,
    name: "GeForce RTX 4080 SUPER ROG STRIX",
    brand: "ASUS",
    category: "Graphics Cards",
    price: 1099.99,
    originalPrice: 1249.99,
    rating: 4.8,
    reviews: 412,
    badge: "sale",
    inStock: false,
    image: "https://images.unsplash.com/photo-1592659762303-90081d34b277?w=600&h=400&fit=crop&auto=format",
    specs: ["16GB GDDR6X", "10240 CUDA Cores", "2610 MHz Boost"],
  },
  {
    id: 6,
    name: "Core i7-14700K Processor",
    brand: "Intel",
    category: "Processors",
    price: 399.99,
    rating: 4.7,
    reviews: 934,
    inStock: true,
    image: "https://images.unsplash.com/photo-1568293969047-bf5b4e98f57a?w=600&h=400&fit=crop&auto=format",
    specs: ["20 Cores / 28 Threads", "5.6 GHz Max Turbo", "125W TDP"],
  },
  {
    id: 7,
    name: "RTX 4070 Ti SUPER Founders Edition",
    brand: "NVIDIA",
    category: "Graphics Cards",
    price: 799.99,
    rating: 4.6,
    reviews: 278,
    badge: "new",
    inStock: true,
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop&auto=format",
    specs: ["16GB GDDR6X", "8448 CUDA Cores", "2610 MHz Boost"],
  },
  {
    id: 8,
    name: "Ryzen 7 7800X3D Processor",
    brand: "AMD",
    category: "Processors",
    price: 379.99,
    originalPrice: 449.99,
    rating: 4.9,
    reviews: 1567,
    badge: "sale",
    inStock: true,
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop&auto=format",
    specs: ["8 Cores / 16 Threads", "5.0 GHz Max Boost", "96MB L3 3D V-Cache"],
  },
];

const categories = ["All", "Graphics Cards", "Processors", "Memory", "Storage", "Motherboards", "Cooling"];
const brands = ["NVIDIA", "AMD", "Intel", "ASUS", "MSI", "Gigabyte", "Corsair", "NZXT"];
const priceRanges = ["Under $200", "$200 – $500", "$500 – $1,000", "Over $1,000"];

interface CartItem {
  product: Product;
  quantity: number;
}

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`${size === "sm" ? "w-3 h-3" : "w-4 h-4"} ${
            s <= Math.floor(rating) ? "fill-[#FF6B00] text-[#FF6B00]" : "text-[#444]"
          }`}
        />
      ))}
    </div>
  );
}

function Badge({ type }: { type: "sale" | "new" | "hot" }) {
  const config = {
    sale: { label: "SALE", bg: "bg-[#FF6B00]" },
    new: { label: "NEW", bg: "bg-[#0052FF]" },
    hot: { label: "HOT", bg: "bg-[#FF3B3B]" },
  };
  const { label, bg } = config[type];
  return (
    <span className={`${bg} text-white text-[10px] font-bold px-2 py-0.5 rounded-sm tracking-widest font-mono`}>
      {label}
    </span>
  );
}

function ProductCard({
  product,
  onView,
  onAddToCart,
}: {
  product: Product;
  onView: (p: Product) => void;
  onAddToCart: (p: Product) => void;
}) {
  const [wished, setWished] = useState(false);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      className="group bg-card border border-border rounded-lg overflow-hidden flex flex-col cursor-pointer hover:border-[#0052FF]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#0052FF]/5"
      onClick={() => onView(product)}
    >
      <div className="relative overflow-hidden bg-[#111] aspect-[4/3]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && <Badge type={product.badge} />}
          {discount > 0 && (
            <span className="bg-[#FF6B00] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm font-mono tracking-wide">
              -{discount}%
            </span>
          )}
        </div>

        <button
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center border border-white/10 hover:border-[#FF6B00]/60 transition-all duration-200 opacity-0 group-hover:opacity-100"
          onClick={(e) => { e.stopPropagation(); setWished(!wished); }}
        >
          <Heart className={`w-4 h-4 ${wished ? "fill-[#FF6B00] text-[#FF6B00]" : "text-white/70"}`} />
        </button>

        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white/70 text-sm font-semibold tracking-wider uppercase">Out of Stock</span>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <p className="text-[11px] text-muted-foreground uppercase tracking-widest font-mono mb-1">{product.brand}</p>
          <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-2">{product.name}</h3>
        </div>

        <div className="flex items-center gap-2">
          <StarRating rating={product.rating} />
          <span className="text-[11px] text-muted-foreground font-mono">({product.reviews.toLocaleString()})</span>
        </div>

        <div className="flex flex-wrap gap-1">
          {product.specs.slice(0, 2).map((spec) => (
            <span key={spec} className="text-[10px] font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded-sm border border-border">
              {spec}
            </span>
          ))}
        </div>

        <div className="flex items-end justify-between mt-auto pt-2 border-t border-border">
          <div>
            <p className="text-lg font-bold text-foreground">${product.price.toFixed(2)}</p>
            {product.originalPrice && (
              <p className="text-xs text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</p>
            )}
          </div>
          <button
            disabled={!product.inStock}
            onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
            className="flex items-center gap-1.5 bg-[#0052FF] hover:bg-[#0047E0] disabled:bg-muted disabled:text-muted-foreground text-white text-xs font-bold px-3 py-2 rounded-md transition-all duration-200 disabled:cursor-not-allowed hover:shadow-md hover:shadow-[#0052FF]/30"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

function Nav({
  cartCount,
  onCartClick,
  onLogoClick,
  currentScreen,
}: {
  cartCount: number;
  onCartClick: () => void;
  onLogoClick: () => void;
  currentScreen: Screen;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-md border-b border-border">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-16 flex items-center gap-4">
        {/* Logo */}
        <button onClick={onLogoClick} className="flex items-center gap-2.5 flex-shrink-0">
          <div className="w-8 h-8 bg-[#0052FF] rounded-md flex items-center justify-center">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <span className="text-white font-bold text-lg tracking-tight">
            Hardware<span className="text-[#0052FF]">Hub</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 ml-6">
          {["Graphics Cards", "Processors", "Memory", "Storage", "Deals"].map((item) => (
            <button
              key={item}
              className={`text-sm font-medium transition-colors duration-200 ${
                item === "Deals" ? "text-[#FF6B00] hover:text-[#FF8C33]" : "text-[#B0B0B0] hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Search */}
        <div className="flex-1 max-w-md mx-4 hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search components, brands..."
              className="w-full bg-muted border border-border rounded-md pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#0052FF]/60 focus:ring-1 focus:ring-[#0052FF]/30 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <Search className="w-5 h-5" />
          </button>
          <button className="hidden md:flex items-center gap-1.5 text-[#B0B0B0] hover:text-white text-sm font-medium transition-colors px-2 py-1">
            <User className="w-4 h-4" />
            <span className="hidden lg:inline">Account</span>
          </button>
          <button
            onClick={onCartClick}
            className="relative flex items-center gap-1.5 bg-[#0052FF] hover:bg-[#0047E0] text-white text-sm font-semibold px-3 py-2 rounded-md transition-all duration-200 hover:shadow-md hover:shadow-[#0052FF]/30"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#FF6B00] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile search */}
      {searchOpen && (
        <div className="md:hidden px-4 pb-3 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search components..."
              className="w-full bg-muted border border-border rounded-md pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#0052FF]/60"
              autoFocus
            />
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-[#0D0D0D] px-4 py-4 flex flex-col gap-3">
          {["Graphics Cards", "Processors", "Memory", "Storage", "Deals", "Account"].map((item) => (
            <button
              key={item}
              className={`text-left text-sm font-medium py-2 border-b border-border/50 transition-colors ${
                item === "Deals" ? "text-[#FF6B00]" : "text-[#B0B0B0] hover:text-white"
              }`}
              onClick={() => setMobileOpen(false)}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function FilterSidebar({
  activeCategory,
  setActiveCategory,
  activeBrands,
  toggleBrand,
  activePriceRange,
  setActivePriceRange,
  mobileOpen,
  setMobileOpen,
}: {
  activeCategory: string;
  setActiveCategory: (c: string) => void;
  activeBrands: string[];
  toggleBrand: (b: string) => void;
  activePriceRange: string;
  setActivePriceRange: (p: string) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}) {
  const content = (
    <div className="flex flex-col gap-6">
      {/* Category */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 font-mono">Category</h4>
        <div className="flex flex-col gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-left text-sm px-3 py-2 rounded-md transition-all duration-150 ${
                activeCategory === cat
                  ? "bg-[#0052FF]/15 text-[#0052FF] font-semibold border border-[#0052FF]/30"
                  : "text-[#B0B0B0] hover:text-white hover:bg-muted"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 font-mono">Brand</h4>
        <div className="flex flex-col gap-2">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center gap-2.5 cursor-pointer group">
              <div
                onClick={() => toggleBrand(brand)}
                className={`w-4 h-4 rounded border flex items-center justify-center transition-all flex-shrink-0 ${
                  activeBrands.includes(brand)
                    ? "bg-[#0052FF] border-[#0052FF]"
                    : "border-border group-hover:border-[#0052FF]/50"
                }`}
              >
                {activeBrands.includes(brand) && <Check className="w-3 h-3 text-white" />}
              </div>
              <span className="text-sm text-[#B0B0B0] group-hover:text-white transition-colors">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 font-mono">Price Range</h4>
        <div className="flex flex-col gap-1">
          {priceRanges.map((range) => (
            <button
              key={range}
              onClick={() => setActivePriceRange(activePriceRange === range ? "" : range)}
              className={`text-left text-sm px-3 py-2 rounded-md transition-all duration-150 ${
                activePriceRange === range
                  ? "bg-[#0052FF]/15 text-[#0052FF] font-semibold border border-[#0052FF]/30"
                  : "text-[#B0B0B0] hover:text-white hover:bg-muted"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* In Stock */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 font-mono">Availability</h4>
        <label className="flex items-center gap-2.5 cursor-pointer group">
          <div className="w-4 h-4 rounded border border-border group-hover:border-[#0052FF]/50 flex items-center justify-center transition-all">
          </div>
          <span className="text-sm text-[#B0B0B0] group-hover:text-white transition-colors">In Stock Only</span>
        </label>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:block w-56 flex-shrink-0">{content}</aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-[#161616] border-r border-border p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-foreground">Filters</h3>
              <button onClick={() => setMobileOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>
            {content}
          </div>
        </div>
      )}
    </>
  );
}

function HomePage({
  onViewProduct,
  onAddToCart,
  cartCount,
  onCartClick,
}: {
  onViewProduct: (p: Product) => void;
  onAddToCart: (p: Product) => void;
  cartCount: number;
  onCartClick: () => void;
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeBrands, setActiveBrands] = useState<string[]>([]);
  const [activePriceRange, setActivePriceRange] = useState("");
  const [sortBy, setSortBy] = useState("Featured");
  const [filterOpen, setFilterOpen] = useState(false);

  const toggleBrand = (b: string) =>
    setActiveBrands((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));

  const filtered = products.filter((p) => {
    if (activeCategory !== "All" && p.category !== activeCategory) return false;
    if (activeBrands.length > 0 && !activeBrands.includes(p.brand)) return false;
    if (activePriceRange) {
      if (activePriceRange === "Under $200" && p.price >= 200) return false;
      if (activePriceRange === "$200 – $500" && (p.price < 200 || p.price > 500)) return false;
      if (activePriceRange === "$500 – $1,000" && (p.price < 500 || p.price > 1000)) return false;
      if (activePriceRange === "Over $1,000" && p.price <= 1000) return false;
    }
    return true;
  });

  return (
    <div>
      {/* Hero */}
      <div className="relative overflow-hidden bg-[#0A0A0A] border-b border-border">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1593640408182-31c228d62bb3?w=1440&h=600&fit=crop&auto=format"
            alt="PC components hero"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
        </div>

        <div className="relative max-w-[1440px] mx-auto px-4 md:px-8 py-16 md:py-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="h-px w-8 bg-[#0052FF]" />
              <span className="text-[#0052FF] text-xs font-bold uppercase tracking-widest font-mono">Limited Time Deals</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-[1.05] mb-4">
              Next-Gen
              <br />
              <span className="text-[#0052FF]">Performance</span>
              <br />
              Hardware.
            </h1>
            <p className="text-[#999] text-base md:text-lg mb-8 max-w-lg leading-relaxed">
              Upgrade your rig with premium GPUs, CPUs, and components. Best prices on RTX 40 Series and Ryzen 7000.
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <button className="flex items-center gap-2 bg-[#0052FF] hover:bg-[#0047E0] text-white font-bold px-6 py-3 rounded-md transition-all duration-200 hover:shadow-xl hover:shadow-[#0052FF]/30 text-sm">
                Shop Deals <ArrowRight className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 border border-border hover:border-white/30 text-[#B0B0B0] hover:text-white font-semibold px-6 py-3 rounded-md transition-all duration-200 text-sm">
                Build a PC <Zap className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category pills */}
        <div className="relative max-w-[1440px] mx-auto px-4 md:px-8 pb-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {[
              { icon: Monitor, label: "GPUs" },
              { icon: Cpu, label: "CPUs" },
              { icon: MemoryStick, label: "RAM" },
              { icon: HardDrive, label: "Storage" },
            ].map(({ icon: Icon, label }) => (
              <button
                key={label}
                className="flex items-center gap-2 flex-shrink-0 bg-muted hover:bg-[#0052FF]/20 border border-border hover:border-[#0052FF]/40 text-[#B0B0B0] hover:text-white rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200"
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Promo Bar */}
      <div className="bg-[#0052FF] py-2.5 px-4">
        <div className="max-w-[1440px] mx-auto flex items-center justify-center gap-8 overflow-x-auto">
          {["Free Shipping on Orders $99+", "Price Match Guarantee", "RTX 40 Series In Stock Now"].map((text, i) => (
            <div key={text} className="flex items-center gap-2 flex-shrink-0">
              {i > 0 && <span className="w-1 h-1 rounded-full bg-white/40" />}
              <Truck className="w-3.5 h-3.5 text-white/80" />
              <span className="text-white text-xs font-semibold">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-foreground">
              {activeCategory === "All" ? "All Products" : activeCategory}
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">{filtered.length} products found</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 border border-border rounded-md px-3 py-2 text-sm text-[#B0B0B0] hover:text-white hover:border-white/30 transition-all"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-muted border border-border rounded-md pl-3 pr-8 py-2 text-sm text-foreground focus:outline-none focus:border-[#0052FF]/50 cursor-pointer"
              >
                {["Featured", "Price: Low to High", "Price: High to Low", "Best Rated", "Newest"].map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          <FilterSidebar
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            activeBrands={activeBrands}
            toggleBrand={toggleBrand}
            activePriceRange={activePriceRange}
            setActivePriceRange={setActivePriceRange}
            mobileOpen={filterOpen}
            setMobileOpen={setFilterOpen}
          />

          {/* Grid */}
          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                <Search className="w-10 h-10 mb-3 opacity-30" />
                <p className="font-medium">No products match your filters</p>
                <button
                  onClick={() => { setActiveCategory("All"); setActiveBrands([]); setActivePriceRange(""); }}
                  className="mt-3 text-[#0052FF] text-sm hover:underline"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} onView={onViewProduct} onAddToCart={onAddToCart} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border mt-16 bg-[#0A0A0A]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-[#0052FF] rounded-md flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-bold">Hardware<span className="text-[#0052FF]">Hub</span></span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Premium PC components for builders, gamers, and professionals.
              </p>
            </div>
            {[
              { title: "Products", links: ["Graphics Cards", "Processors", "Memory", "Storage", "Cooling"] },
              { title: "Support", links: ["Track Order", "Returns", "Warranty", "Contact Us", "Live Chat"] },
              { title: "Company", links: ["About Us", "Careers", "Press", "Blog", "Partners"] },
            ].map(({ title, links }) => (
              <div key={title}>
                <h4 className="text-white text-sm font-bold mb-4 uppercase tracking-wider">{title}</h4>
                <ul className="flex flex-col gap-2">
                  {links.map((link) => (
                    <li key={link}>
                      <button className="text-muted-foreground hover:text-white text-sm transition-colors">{link}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-muted-foreground text-xs">© 2025 HardwareHub. All rights reserved.</p>
            <div className="flex items-center gap-4">
              {["Privacy", "Terms", "Cookies"].map((item) => (
                <button key={item} className="text-muted-foreground hover:text-white text-xs transition-colors">{item}</button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProductDetailPage({
  product,
  onBack,
  onAddToCart,
  cartCount,
  onCartClick,
}: {
  product: Product;
  onBack: () => void;
  onAddToCart: (p: Product) => void;
  cartCount: number;
  onCartClick: () => void;
}) {
  const [activeTab, setActiveTab] = useState("Specs");
  const [qty, setQty] = useState(1);
  const [selectedImg, setSelectedImg] = useState(0);
  const [added, setAdded] = useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const altImages = [product.image, product.image, product.image, product.image];

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const specs = [
    { label: "Brand", value: product.brand },
    { label: "Category", value: product.category },
    ...product.specs.map((s, i) => ({ label: `Specification ${i + 1}`, value: s })),
    { label: "Availability", value: product.inStock ? "In Stock" : "Out of Stock" },
    { label: "Warranty", value: "3 Year Limited Warranty" },
  ];

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <button onClick={onBack} className="hover:text-white transition-colors">Home</button>
          <ChevronRight className="w-3 h-3" />
          <span>{product.category}</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground truncate max-w-[200px]">{product.name}</span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16">
          {/* Images */}
          <div className="flex flex-col gap-4">
            <div className="relative bg-[#111] rounded-xl overflow-hidden aspect-[4/3] border border-border">
              <img
                src={altImages[selectedImg]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <div className="absolute top-4 left-4">
                  <Badge type={product.badge} />
                </div>
              )}
              {discount > 0 && (
                <div className="absolute top-4 right-4 bg-[#FF6B00] text-white text-xs font-bold px-3 py-1 rounded-md font-mono">
                  -{discount}% OFF
                </div>
              )}
            </div>
            <div className="flex gap-3">
              {altImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  className={`flex-1 aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImg === i ? "border-[#0052FF]" : "border-border hover:border-white/30"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover opacity-70 hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#0052FF] text-xs font-bold uppercase tracking-widest font-mono">{product.brand}</span>
                {product.badge && <Badge type={product.badge} />}
              </div>
              <h1 className="text-2xl md:text-3xl font-black text-foreground leading-tight">{product.name}</h1>
            </div>

            <div className="flex items-center gap-3">
              <StarRating rating={product.rating} size="md" />
              <span className="text-sm text-muted-foreground font-mono">{product.rating} / 5.0</span>
              <span className="text-sm text-[#0052FF] font-medium hover:underline cursor-pointer">
                {product.reviews.toLocaleString()} reviews
              </span>
            </div>

            <div className="border-t border-b border-border py-4">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-black text-foreground">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <div className="flex flex-col">
                    <span className="text-lg text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
                    <span className="text-xs font-bold text-[#FF6B00] font-mono">
                      You save ${(product.originalPrice - product.price).toFixed(2)} ({discount}% OFF)
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Quick specs */}
            <div className="grid grid-cols-3 gap-2">
              {product.specs.map((spec) => (
                <div key={spec} className="bg-muted border border-border rounded-lg p-3 text-center">
                  <p className="text-xs font-mono text-muted-foreground mb-1 truncate">{spec.split(" ")[0]}</p>
                  <p className="text-xs font-bold text-foreground leading-snug">
                    {spec.replace(spec.split(" ")[0], "").trim()}
                  </p>
                </div>
              ))}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${product.inStock ? "bg-green-400" : "bg-red-400"}`} />
              <span className={`text-sm font-semibold ${product.inStock ? "text-green-400" : "text-red-400"}`}>
                {product.inStock ? "In Stock — Ships within 24hrs" : "Currently Out of Stock"}
              </span>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center border border-border rounded-md overflow-hidden">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-white hover:bg-muted transition-all"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-sm font-bold text-foreground border-x border-border h-10 flex items-center justify-center font-mono">
                  {qty}
                </span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-white hover:bg-muted transition-all"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                disabled={!product.inStock}
                onClick={handleAdd}
                className={`flex-1 flex items-center justify-center gap-2 font-bold py-2.5 px-6 rounded-md transition-all duration-200 text-sm ${
                  added
                    ? "bg-green-500 text-white"
                    : "bg-[#0052FF] hover:bg-[#0047E0] text-white hover:shadow-xl hover:shadow-[#0052FF]/30 disabled:bg-muted disabled:text-muted-foreground"
                }`}
              >
                {added ? (
                  <><Check className="w-4 h-4" /> Added to Cart</>
                ) : (
                  <><ShoppingCart className="w-4 h-4" /> Add to Cart</>
                )}
              </button>

              <button className="w-10 h-10 border border-border rounded-md flex items-center justify-center text-muted-foreground hover:text-white hover:border-white/30 transition-all">
                <Heart className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 border border-border rounded-md flex items-center justify-center text-muted-foreground hover:text-white hover:border-white/30 transition-all">
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border">
              {[
                { icon: Truck, label: "Free Shipping", sub: "Orders over $99" },
                { icon: RefreshCw, label: "30-Day Returns", sub: "Hassle free" },
                { icon: Shield, label: "3-Year Warranty", sub: "Manufacturer" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex flex-col items-center text-center gap-1 p-3 bg-muted rounded-lg">
                  <Icon className="w-4 h-4 text-[#0052FF]" />
                  <span className="text-xs font-semibold text-foreground">{label}</span>
                  <span className="text-[10px] text-muted-foreground">{sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12 border-t border-border">
          <div className="flex gap-1 pt-1 overflow-x-auto">
            {["Specs", "Description", "Reviews", "Compatibility"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 px-5 py-3 text-sm font-semibold border-b-2 transition-all duration-150 ${
                  activeTab === tab
                    ? "border-[#0052FF] text-[#0052FF]"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="pt-6">
            {activeTab === "Specs" && (
              <div className="bg-card border border-border rounded-xl overflow-hidden max-w-2xl">
                {specs.map((spec, i) => (
                  <div key={spec.label} className={`flex items-start ${i % 2 === 0 ? "bg-muted/30" : ""}`}>
                    <div className="w-40 p-4 text-xs font-bold uppercase tracking-wider text-muted-foreground font-mono flex-shrink-0">
                      {spec.label}
                    </div>
                    <div className="flex-1 p-4 border-l border-border text-sm text-foreground">{spec.value}</div>
                  </div>
                ))}
              </div>
            )}
            {activeTab === "Description" && (
              <div className="max-w-2xl text-[#B0B0B0] text-sm leading-relaxed space-y-4">
                <p>
                  The {product.name} represents the pinnacle of {product.category.toLowerCase()} engineering, designed for enthusiasts who demand the absolute best in performance and reliability.
                </p>
                <p>
                  With {product.specs[0]}, this component delivers exceptional throughput and efficiency, making it ideal for demanding workloads including 4K gaming, 3D rendering, and machine learning applications.
                </p>
                <p>
                  Backed by {product.brand}'s industry-leading manufacturing process and strict quality control, every unit undergoes rigorous testing to ensure consistent performance and long-term stability.
                </p>
              </div>
            )}
            {activeTab === "Reviews" && (
              <div className="max-w-2xl space-y-4">
                {[
                  { user: "Alex K.", rating: 5, date: "Dec 14, 2024", comment: "Absolutely incredible performance. Runs everything I throw at it effortlessly. Build quality is top-tier." },
                  { user: "Marcus T.", rating: 5, date: "Dec 8, 2024", comment: "Worth every penny. Temperatures are excellent under load and the performance uplift is massive." },
                  { user: "Sarah M.", rating: 4, date: "Nov 29, 2024", comment: "Great product overall. Packaging could be better but the card itself is flawless." },
                ].map(({ user, rating, date, comment }) => (
                  <div key={user} className="bg-card border border-border rounded-xl p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#0052FF]/20 border border-[#0052FF]/30 flex items-center justify-center text-[#0052FF] font-bold text-sm">
                          {user[0]}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{user}</p>
                          <p className="text-xs text-muted-foreground">{date}</p>
                        </div>
                      </div>
                      <StarRating rating={rating} />
                    </div>
                    <p className="text-sm text-[#B0B0B0] leading-relaxed">{comment}</p>
                  </div>
                ))}
              </div>
            )}
            {activeTab === "Compatibility" && (
              <div className="max-w-2xl bg-card border border-border rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-500/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">PCIe 4.0 / 5.0 Compatible</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Works with all modern AMD and Intel platforms</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-500/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">ATX / E-ATX Motherboard Support</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Fits standard full-tower and mid-tower cases</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#FF6B00]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Zap className="w-3.5 h-3.5 text-[#FF6B00]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Requires 850W+ PSU Recommended</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Ensure adequate power delivery for optimal performance</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        <div className="mt-16">
          <h2 className="text-lg font-bold text-foreground mb-5">You Might Also Like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {products
              .filter((p) => p.id !== product.id && p.category === product.category)
              .slice(0, 4)
              .map((p) => (
                <ProductCard key={p.id} product={p} onView={() => {}} onAddToCart={onAddToCart} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CartPage({
  cart,
  onUpdateQty,
  onRemove,
  onBack,
  onCheckout,
}: {
  cart: CartItem[];
  onUpdateQty: (id: number, qty: number) => void;
  onRemove: (id: number) => void;
  onBack: () => void;
  onCheckout: () => void;
}) {
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const savings = cart.reduce(
    (sum, item) =>
      item.product.originalPrice
        ? sum + (item.product.originalPrice - item.product.price) * item.quantity
        : sum,
    0
  );
  const shipping = subtotal >= 99 ? 0 : 9.99;
  const promoDiscount = promoApplied ? subtotal * 0.05 : 0;
  const tax = (subtotal - promoDiscount) * 0.08;
  const total = subtotal - promoDiscount + shipping + tax;

  return (
    <div className="min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-6 pb-16">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Continue Shopping
          </button>
          <span className="text-border">|</span>
          <h1 className="text-2xl font-black text-foreground">Shopping Cart</h1>
          <span className="text-muted-foreground text-sm font-mono">({cart.length} {cart.length === 1 ? "item" : "items"})</span>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
              <ShoppingCart className="w-9 h-9 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground text-sm mb-6">Browse our latest components to get started.</p>
            <button
              onClick={onBack}
              className="bg-[#0052FF] hover:bg-[#0047E0] text-white font-bold px-6 py-3 rounded-md text-sm transition-all duration-200"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {/* Free shipping banner */}
              {shipping > 0 && (
                <div className="bg-[#0052FF]/10 border border-[#0052FF]/20 rounded-lg px-4 py-3 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#0052FF] flex-shrink-0" />
                  <p className="text-sm text-[#B0B0B0]">
                    Add <span className="text-white font-bold">${(99 - subtotal).toFixed(2)}</span> more for free shipping
                  </p>
                </div>
              )}
              {shipping === 0 && (
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg px-4 py-3 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <p className="text-sm text-green-400 font-semibold">You qualify for free shipping!</p>
                </div>
              )}

              {cart.map((item) => {
                const discount = item.product.originalPrice
                  ? Math.round(((item.product.originalPrice - item.product.price) / item.product.originalPrice) * 100)
                  : 0;
                return (
                  <div
                    key={item.product.id}
                    className="bg-card border border-border rounded-xl p-4 md:p-5 flex gap-4 hover:border-[#0052FF]/20 transition-all"
                  >
                    <div className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 bg-[#111] rounded-lg overflow-hidden border border-border">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-0.5">{item.product.brand}</p>
                          <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-2">{item.product.name}</h3>
                        </div>
                        <button
                          onClick={() => onRemove(item.product.id)}
                          className="flex-shrink-0 w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-red-400 hover:bg-red-400/10 rounded-md transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {item.product.specs.slice(0, 2).map((spec) => (
                          <span key={spec} className="text-[10px] font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded-sm">
                            {spec}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between flex-wrap gap-2 mt-auto">
                        <div className="flex items-center border border-border rounded-md overflow-hidden">
                          <button
                            onClick={() => onUpdateQty(item.product.id, Math.max(1, item.quantity - 1))}
                            className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-white hover:bg-muted transition-all"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-10 text-center text-sm font-bold text-foreground border-x border-border h-8 flex items-center justify-center font-mono">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-white hover:bg-muted transition-all"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-base font-black text-foreground">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </p>
                          {item.product.originalPrice && (
                            <p className="text-xs text-muted-foreground line-through">
                              ${(item.product.originalPrice * item.quantity).toFixed(2)}
                            </p>
                          )}
                          {discount > 0 && (
                            <span className="text-[10px] font-bold text-[#FF6B00] font-mono">-{discount}%</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-xl p-6 sticky top-20 flex flex-col gap-5">
                <h2 className="text-base font-bold text-foreground">Order Summary</h2>

                {/* Promo */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-mono mb-2 block">
                    Promo Code
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="SAVE10"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="w-full bg-muted border border-border rounded-md pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#0052FF]/50 focus:ring-1 focus:ring-[#0052FF]/20"
                      />
                    </div>
                    <button
                      onClick={() => promoCode && setPromoApplied(true)}
                      className={`px-3 py-2 rounded-md text-xs font-bold transition-all ${
                        promoApplied
                          ? "bg-green-500/10 text-green-400 border border-green-500/20"
                          : "bg-[#0052FF] hover:bg-[#0047E0] text-white"
                      }`}
                    >
                      {promoApplied ? <Check className="w-4 h-4" /> : "Apply"}
                    </button>
                  </div>
                  {promoApplied && (
                    <p className="text-xs text-green-400 mt-1.5 font-mono">5% discount applied!</p>
                  )}
                </div>

                {/* Line items */}
                <div className="flex flex-col gap-3 border-t border-border pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                    <span className="text-foreground font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-[#FF6B00]">Savings</span>
                      <span className="text-[#FF6B00] font-semibold">-${savings.toFixed(2)}</span>
                    </div>
                  )}
                  {promoApplied && (
                    <div className="flex justify-between text-sm">
                      <span className="text-green-400">Promo (5%)</span>
                      <span className="text-green-400 font-semibold">-${promoDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className={shipping === 0 ? "text-green-400 font-semibold" : "text-foreground font-semibold"}>
                      {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax (8%)</span>
                    <span className="text-foreground font-semibold">${tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="border-t border-border pt-4 flex justify-between items-center">
                  <span className="font-bold text-foreground">Total</span>
                  <div className="text-right">
                    <p className="text-2xl font-black text-foreground">${total.toFixed(2)}</p>
                    {savings > 0 && (
                      <p className="text-xs text-[#FF6B00] font-mono">Saved ${savings.toFixed(2)} today</p>
                    )}
                  </div>
                </div>

                <button
                  onClick={onCheckout}
                  className="w-full bg-[#0052FF] hover:bg-[#0047E0] text-white font-bold py-3.5 rounded-md text-sm transition-all duration-200 hover:shadow-xl hover:shadow-[#0052FF]/30 flex items-center justify-center gap-2"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex flex-col gap-2">
                  {[
                    { icon: Shield, text: "SSL Secure Checkout" },
                    { icon: RefreshCw, text: "30-Day Free Returns" },
                    { icon: Truck, text: "Fast & Free Shipping on $99+" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Icon className="w-3 h-3 text-[#0052FF] flex-shrink-0" />
                      {text}
                    </div>
                  ))}
                </div>

                {/* Payment icons */}
                <div className="border-t border-border pt-4">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono mb-3">Accepted Payment</p>
                  <div className="flex gap-2 flex-wrap">
                    {["VISA", "MC", "AMEX", "PayPal", "Apple Pay"].map((method) => (
                      <span key={method} className="text-[10px] font-bold font-mono bg-muted border border-border px-2 py-1 rounded text-muted-foreground">
                        {method}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) return prev.map((i) => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQty = (id: number, qty: number) => {
    setCart((prev) => prev.map((i) => i.product.id === id ? { ...i, quantity: qty } : i));
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((i) => i.product.id !== id));
  };

  const viewProduct = (p: Product) => {
    setSelectedProduct(p);
    setScreen("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Nav
        cartCount={cartCount}
        onCartClick={() => setScreen("cart")}
        onLogoClick={() => setScreen("home")}
        currentScreen={screen}
      />

      {screen === "home" && (
        <HomePage
          onViewProduct={viewProduct}
          onAddToCart={addToCart}
          cartCount={cartCount}
          onCartClick={() => setScreen("cart")}
        />
      )}

      {screen === "product" && selectedProduct && (
        <ProductDetailPage
          product={selectedProduct}
          onBack={() => setScreen("home")}
          onAddToCart={addToCart}
          cartCount={cartCount}
          onCartClick={() => setScreen("cart")}
        />
      )}

      {screen === "cart" && (
        <CartPage
          cart={cart}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
          onBack={() => setScreen("home")}
          onCheckout={() => alert("Proceeding to checkout...")}
        />
      )}
    </div>
  );
}
