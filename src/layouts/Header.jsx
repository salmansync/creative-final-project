import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Search,
  User,
  Heart,
  ShoppingBag,
  Sparkles,
  Menu,
  X,
} from "lucide-react";
import Container from "../components/Container";
import Flex from "../components/Flex";
import Image from "../components/Image";
import { PRODUCTS } from "../products";

const COLLECTION_ITEMS = [
  { label: "All collections", category: "All" },
  { label: "Footwear", category: "Footwear" },
  { label: "Bags", category: "Bags" },
  { label: "Tech & Audio", category: "Tech" },
  { label: "Watches", category: "Watches" },
  { label: "Apparel", category: "Apparel" },
  { label: "Accessories", category: "Accessories" },
  { label: "Home & Living", category: "Home" },
];

const Header = ({
  totalCount = 0,
  wishlist = [],
  searchQuery = "",
  onSearchChange,
  onOpenDrawer,
  onQuickView,
  activeNavTab = "shop",
  onSelectNavTab,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const collectionsRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (collectionsRef.current && !collectionsRef.current.contains(e.target)) {
        setCollectionsOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const isHomePage = location.pathname === "/" || location.pathname === "/new-in" || location.pathname === "/collections" || location.pathname === "/sale";

  const pillTabClass = (isActive) =>
    `inline-flex items-center px-5 py-2 rounded-full transition-all duration-200 cursor-pointer ${
      isActive
        ? "bg-[#141414] text-white"
        : "text-[#141414] hover:bg-[#141414] hover:text-white"
    }`;

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const searchResults = trimmedQuery
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.category.toLowerCase().includes(trimmedQuery) ||
          p.subtitle.toLowerCase().includes(trimmedQuery)
      )
    : [];

  const handleSelectCategory = (category) => {
    setCollectionsOpen(false);
    setMobileMenuOpen(false);
    navigate(`/?category=${encodeURIComponent(category)}#best-sellers`);
  };

  return (
    <header className="w-full sticky top-0 z-40">
      {/* Top Announcement Bar */}
      <div className="bg-[#141414] text-white text-xs py-2.5">
        <Container>
          <Flex>
            <span className="text-white/80 font-medium hidden sm:inline">
              EN · USD $
            </span>

            <div className="flex items-center gap-2 text-center mx-auto sm:mx-0">
              <Sparkles className="w-3.5 h-3.5 text-[#D8F950] fill-[#D8F950] shrink-0" />
              <p className="tracking-wide truncate">
                Free shipping on orders over $75 —{" "}
                <span className="text-white/80">The Linen Edit is here</span>
              </p>
              <Sparkles className="w-3.5 h-3.5 text-[#D8F950] fill-[#D8F950] shrink-0" />
            </div>

            <div className="hidden md:flex items-center gap-3.5 text-white/80">
              <button
                type="button"
                onClick={() => onOpenDrawer?.("track-order")}
                className="hover:text-white transition cursor-pointer"
              >
                Track order
              </button>
              <button
                type="button"
                onClick={() => onOpenDrawer?.("help")}
                className="hover:text-white transition cursor-pointer"
              >
                Help
              </button>
            </div>
          </Flex>
        </Container>
      </div>

      {/* Main Navigation */}
      <nav className="py-4 bg-[#F6F5F0]/95 backdrop-blur-md border-b border-black/5">
        <Container>
          <Flex className="gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden w-10 h-10 rounded-full bg-white border border-black/5 flex items-center justify-center hover:bg-[#141414] hover:text-white transition cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>

              <Link
                to="/"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  setCollectionsOpen(false);
                  if (location.pathname === "/" && !location.search) {
                    e.preventDefault();
                  }
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="font-serif-editorial text-4xl leading-none tracking-tight text-[#141414]"
              >
                lumé.
              </Link>
            </div>

            <ul className="hidden lg:flex items-center gap-1.5 bg-white/95 p-1.5 rounded-full border border-black/5 text-sm font-medium">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectNavTab?.("shop")}
                  className={pillTabClass(isHomePage && activeNavTab === "shop")}
                >
                  Shop
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectNavTab?.("new-in")}
                  className={pillTabClass(
                    isHomePage && activeNavTab === "new-in"
                  )}
                >
                  New in
                </button>
              </li>
              <li className="relative" ref={collectionsRef}>
                <button
                  type="button"
                  onClick={() => setCollectionsOpen((prev) => !prev)}
                  aria-expanded={collectionsOpen}
                  className={`inline-flex items-center gap-1 px-5 py-2 rounded-full transition-all duration-200 cursor-pointer ${
                    collectionsOpen
                      ? "bg-[#141414] text-white"
                      : "text-[#141414] hover:bg-[#141414] hover:text-white"
                  }`}
                >
                  <span>Collections</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      collectionsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {collectionsOpen && (
                  <div className="absolute left-0 top-full mt-2 w-52 bg-white rounded-2xl p-2 shadow-xl border border-black/5 z-50">
                    {COLLECTION_ITEMS.map((item) => (
                      <button
                        key={item.category}
                        type="button"
                        onClick={() => handleSelectCategory(item.category)}
                        className="w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium text-[#141414] hover:bg-[#F6F5F0] transition cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDrawer?.("journal")}
                  className="inline-flex items-center px-5 py-2 rounded-full text-[#141414] hover:bg-[#141414] hover:text-white transition-all duration-200 cursor-pointer"
                >
                  Journal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectNavTab?.("sale")}
                  className={`inline-flex items-center px-5 py-2 rounded-full transition-all duration-200 cursor-pointer ${
                    isHomePage && activeNavTab === "sale"
                      ? "bg-[#E04F3E] text-white"
                      : "text-[#E04F3E] hover:bg-[#141414] hover:text-white"
                  }`}
                >
                  Sale
                </button>
              </li>
            </ul>

            <div className="flex items-center gap-2 sm:gap-2.5">
              <div className="relative hidden md:block" ref={searchRef}>
                <div className="flex items-center bg-white border border-black/5 rounded-full px-4 py-2.5 w-56 xl:w-64">
                  <Search className="w-4 h-4 text-neutral-400 mr-2 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onFocus={() => setSearchFocused(true)}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    placeholder="Search products..."
                    aria-label="Search products"
                    className="bg-transparent text-xs outline-none w-full placeholder:text-neutral-400"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange?.("")}
                      aria-label="Clear search"
                      className="text-neutral-400 hover:text-[#141414] ml-1 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {searchFocused && trimmedQuery && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl p-2 shadow-xl border border-black/5 z-50">
                    {searchResults.length === 0 ? (
                      <p className="text-xs text-neutral-500 p-3 text-center">
                        No products matching &ldquo;{searchQuery}&rdquo;
                      </p>
                    ) : (
                      searchResults.slice(0, 5).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onQuickView?.(item);
                            setSearchFocused(false);
                          }}
                          className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-[#F6F5F0] text-left transition cursor-pointer"
                        >
                          <div
                            className="w-10 h-10 rounded-lg overflow-hidden shrink-0"
                            style={{ backgroundColor: item.bgTint }}
                          >
                            <Image
                              imgSrc={item.image}
                              imgAlt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-[#141414] truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-neutral-500">
                              {item.category} · ${item.price}
                            </p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onOpenDrawer?.("account")}
                aria-label="Account"
                className="w-10 h-10 rounded-full bg-white border border-black/5 flex items-center justify-center hover:bg-[#141414] hover:text-white transition cursor-pointer"
              >
                <User className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenDrawer?.("wishlist")}
                aria-label="Wishlist"
                className="relative w-10 h-10 rounded-full bg-white border border-black/5 flex items-center justify-center hover:bg-[#141414] hover:text-white transition cursor-pointer"
              >
                <Heart className="w-4 h-4" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#E04F3E] text-white text-[10px] font-bold flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>

              <Link
                to="/cart"
                aria-label="Shopping Bag"
                className="relative w-10 h-10 rounded-full bg-[#141414] text-white flex items-center justify-center hover:opacity-90 transition"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D8F950] text-[#141414] text-[10px] font-bold flex items-center justify-center border border-[#141414]">
                  {totalCount}
                </span>
              </Link>
            </div>
          </Flex>

          {/* Mobile / Tablet Navigation Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-3 pt-3 border-t border-black/10 space-y-3">
              <div className="flex items-center bg-white border border-black/5 rounded-full px-4 py-2.5">
                <Search className="w-4 h-4 text-neutral-400 mr-2 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange?.(e.target.value)}
                  placeholder="Search products..."
                  aria-label="Search products mobile"
                  className="bg-transparent text-xs outline-none w-full placeholder:text-neutral-400"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSelectNavTab?.("shop");
                  }}
                  className={pillTabClass(isHomePage && activeNavTab === "shop")}
                >
                  Shop
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSelectNavTab?.("new-in");
                  }}
                  className={pillTabClass(
                    isHomePage && activeNavTab === "new-in"
                  )}
                >
                  New in
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSelectNavTab?.("categories");
                  }}
                  className={pillTabClass(false)}
                >
                  Collections
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenDrawer?.("journal");
                  }}
                  className="inline-flex items-center px-5 py-2 rounded-full text-sm font-medium text-[#141414] bg-white border border-black/5 cursor-pointer"
                >
                  Journal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSelectNavTab?.("sale");
                  }}
                  className={`inline-flex items-center px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isHomePage && activeNavTab === "sale"
                      ? "bg-[#E04F3E] text-white"
                      : "text-[#E04F3E] bg-white border border-black/5"
                  }`}
                >
                  Sale
                </button>
              </div>

              <div className="flex items-center gap-4 text-xs text-neutral-500 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenDrawer?.("track-order");
                  }}
                  className="hover:text-[#141414] cursor-pointer"
                >
                  Track order
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenDrawer?.("help");
                  }}
                  className="hover:text-[#141414] cursor-pointer"
                >
                  Help
                </button>
              </div>
            </div>
          )}
        </Container>
      </nav>
    </header>
  );
};

export default Header;
