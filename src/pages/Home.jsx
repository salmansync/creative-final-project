import { useEffect, useState } from "react";
import { useOutletContext, useSearchParams } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Truck,
  RotateCcw,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import Banner from "../layouts/Banner";
import Container from "../components/Container";
import Flex from "../components/Flex";
import Button from "../components/Button";
import Image from "../components/Image";
import ProductCard from "../components/ProductCard";
import {
  PRODUCTS,
  GIFT_CARD_PRODUCT,
} from "../products";

const FILTER_TABS = ["All", "Footwear", "Bags", "Tech", "Watches"];
const PAGE_SIZE = 4;

const VALUE_PROPS = [
  {
    icon: Truck,
    title: "Free & fast shipping",
    desc: "Carbon-neutral delivery on all orders over $75 in 2–4 days.",
  },
  {
    icon: RotateCcw,
    title: "30-day easy returns",
    desc: "Changed your mind? Free prepaid return label included.",
  },
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    desc: "256-bit SSL encrypted checkout with 2-year craft warranty.",
  },
  {
    icon: Headphones,
    title: "Real human support",
    desc: "Reach our styling & care team 7 days a week.",
  },
];

const formatCountdown = (secondsLeft) => {
  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;
  return [
    { val: String(days).padStart(2, "0"), label: "Days" },
    { val: String(hours).padStart(2, "0"), label: "Hours" },
    { val: String(mins).padStart(2, "0"), label: "Mins" },
    { val: String(secs).padStart(2, "0"), label: "Secs" },
  ];
};

const Home = ({ routeView = "shop" }) => {
  const {
    addToCart,
    wishlist,
    toggleWishlist,
    searchQuery = "",
    setSearchQuery,
    setActiveDrawer,
    setQuickViewProduct,
    setActiveNavTab,
    handleSelectNavTab,
    sectionRefs,
  } = useOutletContext();

  const [searchParams, setSearchParams] = useSearchParams();
  const [pageState, setPageState] = useState({ key: "All", index: 0 });
  const [secondsLeft, setSecondsLeft] = useState(
    3 * 86400 + 14 * 3600 + 38 * 60 + 52
  );

  // Live countdown ticker for Summer Sale
  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const categoryParam = searchParams.get("category");
  const activeTab =
    categoryParam ||
    (routeView === "new-in"
      ? "New in"
      : routeView === "sale"
      ? "Sale"
      : "All");

  const filterKey = `${routeView}:${activeTab}:${searchQuery}`;
  const pageIndex = pageState.key === filterKey ? pageState.index : 0;

  // Open journal drawer when visiting /journal
  useEffect(() => {
    if (routeView === "journal") {
      setActiveDrawer?.("journal");
    }
  }, [routeView, setActiveDrawer]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Scroll to products automatically when switching to new-in, sale, or collections
  useEffect(() => {
    if (routeView === "new-in") {
      sectionRefs?.newArrivalsRef?.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else if (routeView === "sale") {
      sectionRefs?.summerSaleRef?.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else if (routeView === "collections") {
      sectionRefs?.categoriesRef?.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [routeView, sectionRefs]);

  // Scroll to Best Sellers when ?category= changes (e.g. Collections dropdown)
  useEffect(() => {
    if (categoryParam) {
      sectionRefs?.bestSellersRef?.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [categoryParam, sectionRefs]);

  // Highlight active navbar tab while scrolling
  useEffect(() => {
    let rafId = null;
    const updateActiveOnScroll = () => {
      rafId = null;
      const threshold = 220;
      const newArrivalsTop =
        sectionRefs?.newArrivalsRef?.current?.getBoundingClientRect().top ??
        Infinity;
      const summerSaleTop =
        sectionRefs?.summerSaleRef?.current?.getBoundingClientRect().top ??
        Infinity;

      if (summerSaleTop <= threshold) {
        setActiveNavTab?.("sale");
      } else if (newArrivalsTop <= threshold) {
        setActiveNavTab?.("new-in");
      } else {
        setActiveNavTab?.("shop");
      }
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateActiveOnScroll);
    };

    updateActiveOnScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [sectionRefs, setActiveNavTab]);

  const newArrivalProducts = PRODUCTS.filter((p) => p.isNew);

  const handleSelectFilter = (filterName, targetId = "best-sellers") => {
    setPageState({ key: `${routeView}:${filterName}:${searchQuery}`, index: 0 });
    if (filterName === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: filterName });
    }
    if (targetId) scrollToSection(targetId);
  };

  const trimmedSearch = searchQuery.trim().toLowerCase();

  const filteredProducts = PRODUCTS.filter((p) => {
    if (trimmedSearch) {
      const matchesSearch =
        p.name.toLowerCase().includes(trimmedSearch) ||
        p.category.toLowerCase().includes(trimmedSearch) ||
        p.subtitle.toLowerCase().includes(trimmedSearch);
      if (!matchesSearch) return false;
    }

    if (activeTab === "All") return true;
    if (activeTab === "New in") return p.isNew;
    if (activeTab === "Sale") return p.isSale;
    return p.category === activeTab;
  });

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePageIndex = Math.min(pageIndex, totalPages - 1);
  const visibleProducts = filteredProducts.slice(
    safePageIndex * PAGE_SIZE,
    safePageIndex * PAGE_SIZE + PAGE_SIZE
  );

  const circleArrow = (
    <span className="w-7 h-7 rounded-full bg-[#141414] text-white flex items-center justify-center ml-2 shrink-0">
      <ArrowUpRight className="w-3.5 h-3.5" />
    </span>
  );

  const countdownUnits = formatCountdown(secondsLeft);

  return (
    <>
      <Banner
        onShopCollection={() => {
          handleSelectFilter("All", "best-sellers");
        }}
        onExploreLookbook={() => setActiveDrawer?.("lookbook")}
        onQuickView={setQuickViewProduct}
      />

      {/* Shop by Category */}
      <section
        id="categories"
        ref={sectionRefs?.categoriesRef}
        className="py-14 sm:py-16 scroll-mt-28"
      >
        <Container>
          <Flex className="flex-wrap items-end gap-4 mb-8">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                Curated Edits
              </span>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[#141414] mt-1">
                Shop by <span className="italic font-normal">category</span>
              </h2>
            </div>

            <Button
              btnName="View all categories"
              icon={circleArrow}
              onClick={() => handleSelectFilter("All", "best-sellers")}
              className="bg-white border border-black/10 pl-5 pr-2 py-2 text-xs font-semibold hover:bg-[#141414] hover:text-white"
            />
          </Flex>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Tall Card: Apparel */}
            <button
              type="button"
              onClick={() => handleSelectFilter("Apparel")}
              className="lg:col-span-4 relative rounded-[28px] overflow-hidden h-[340px] sm:h-[400px] lg:h-[420px] group cursor-pointer text-left"
            >
              <Image
                imgSrc="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80"
                imgAlt="Apparel"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-sm">
                <Flex className="gap-4">
                  <div>
                    <h3 className="text-sm font-bold text-[#141414]">Apparel</h3>
                    <p className="text-[11px] text-neutral-500">64 items</p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-[#141414] text-white flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Flex>
              </div>
            </button>

            {/* Middle Column: Accessories + 2 Split Cards */}
            <div className="lg:col-span-4 flex flex-col gap-5 lg:h-[420px]">
              <button
                type="button"
                onClick={() => handleSelectFilter("Accessories")}
                className="relative rounded-[28px] overflow-hidden min-h-[220px] flex-1 group cursor-pointer text-left"
              >
                <Image
                  imgSrc="https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=900&q=80"
                  imgAlt="Accessories"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-2.5 shadow-sm">
                  <Flex className="gap-3.5">
                    <div>
                      <h3 className="text-sm font-bold text-[#141414]">
                        Accessories
                      </h3>
                      <p className="text-[11px] text-neutral-500">38 items</p>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-[#141414] text-white flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </Flex>
                </div>
              </button>

              <div className="grid grid-cols-2 gap-5 min-h-[175px]">
                <button
                  type="button"
                  onClick={() => handleSelectNavTab?.("new-in")}
                  className="bg-[#D8F950] rounded-[28px] p-5 flex flex-col justify-between cursor-pointer hover:brightness-95 transition text-left"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#141414]/60">
                      Just Dropped
                    </span>
                    <h3 className="font-serif-editorial text-2xl text-[#141414] leading-tight mt-1">
                      New <br /> arrivals
                    </h3>
                  </div>
                  <Flex>
                    <span className="text-[11px] font-medium">
                      24 new styles
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#141414] text-white flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </Flex>
                </button>

                <button
                  type="button"
                  onClick={() => setQuickViewProduct?.(GIFT_CARD_PRODUCT)}
                  className="bg-[#141414] text-white rounded-[28px] p-5 flex flex-col justify-between cursor-pointer hover:bg-[#1f1f1f] transition text-left"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-white/50">
                      For Someone
                    </span>
                    <h3 className="font-serif-editorial text-2xl leading-tight mt-1">
                      Gift <br /> cards
                    </h3>
                  </div>
                  <Flex>
                    <span className="text-[11px] text-white/70">From $25</span>
                    <span className="w-8 h-8 rounded-full bg-[#D8F950] text-[#141414] flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </Flex>
                </button>
              </div>
            </div>

            {/* Right Tall Card: Home & Living */}
            <button
              type="button"
              onClick={() => handleSelectFilter("Home")}
              className="lg:col-span-4 relative rounded-[28px] overflow-hidden h-[340px] sm:h-[400px] lg:h-[420px] group cursor-pointer text-left"
            >
              <Image
                imgSrc="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80"
                imgAlt="Home & Living"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-sm">
                <Flex className="gap-4">
                  <div>
                    <h3 className="text-sm font-bold text-[#141414]">
                      Home &amp; Living
                    </h3>
                    <p className="text-[11px] text-neutral-500">42 items</p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-[#141414] text-white flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Flex>
              </div>
            </button>
          </div>
        </Container>
      </section>

      {/* Best Sellers This Week */}
      <section
        id="best-sellers"
        ref={sectionRefs?.bestSellersRef}
        className="py-10 scroll-mt-28"
      >
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                Most Loved
              </span>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[#141414] mt-1">
                Best sellers <span className="italic font-normal">this week</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleSelectFilter(tab, null)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                    activeTab === tab
                      ? "bg-[#141414] text-white"
                      : "bg-white text-[#141414] border border-black/5 hover:bg-black/5"
                  }`}
                >
                  {tab}
                </button>
              ))}

              {!FILTER_TABS.includes(activeTab) && (
                <button
                  type="button"
                  onClick={() => handleSelectFilter("All", null)}
                  className="px-4 py-2 rounded-full text-xs font-semibold bg-[#D8F950] text-[#141414] cursor-pointer"
                >
                  {activeTab} ×
                </button>
              )}

              <div className="hidden sm:flex items-center gap-1.5 ml-2">
                <button
                  type="button"
                  onClick={() =>
                    setPageState({
                      key: filterKey,
                      index: (safePageIndex - 1 + totalPages) % totalPages,
                    })
                  }
                  disabled={totalPages <= 1}
                  aria-label="Previous products"
                  className="w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center hover:bg-[#141414] hover:text-white disabled:opacity-40 transition cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPageState({
                      key: filterKey,
                      index: (safePageIndex + 1) % totalPages,
                    })
                  }
                  disabled={totalPages <= 1}
                  aria-label="Next products"
                  className="w-9 h-9 rounded-full bg-[#141414] text-white flex items-center justify-center hover:opacity-90 disabled:opacity-40 transition cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {visibleProducts.length === 0 ? (
            <div className="bg-white rounded-[24px] p-10 text-center border border-black/5">
              <p className="text-sm font-semibold text-[#141414]">
                No products found for this filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery?.("");
                  handleSelectFilter("All", null);
                }}
                className="mt-3 inline-flex items-center px-5 py-2 rounded-full bg-[#141414] text-white text-xs font-semibold cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  buttonLabel="Add to bag"
                  onAddToCart={addToCart}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={toggleWishlist}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* New Arrivals */}
      <section
        id="new-arrivals"
        ref={sectionRefs?.newArrivalsRef}
        className="py-12 sm:py-14 scroll-mt-28"
      >
        <Container>
          <Flex className="flex-wrap items-end gap-4 mb-8">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                Just Dropped
              </span>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl text-[#141414] mt-1">
                New <span className="italic font-normal">arrivals</span>
              </h2>
            </div>

            <Button
              btnName="Shop best sellers"
              icon={circleArrow}
              onClick={() => handleSelectNavTab?.("shop")}
              className="bg-white border border-black/10 pl-5 pr-2 py-2 text-xs font-semibold hover:bg-[#141414] hover:text-white"
            />
          </Flex>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivalProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                buttonLabel="Add to bag"
                onAddToCart={addToCart}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={toggleWishlist}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Summer Sale Banner */}
      <section
        id="summer-sale"
        ref={sectionRefs?.summerSaleRef}
        className="py-12 sm:py-14 scroll-mt-28"
      >
        <Container>
          <div className="bg-[#141414] rounded-[32px] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-8 sm:p-14 flex flex-col justify-between text-white">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#D8F950]">
                  Limited Time Offer
                </span>
                <h2 className="font-serif-editorial text-4xl sm:text-6xl leading-[1.02] mt-3">
                  Summer Sale — <br />
                  <span className="italic font-normal">up to 40% off</span>
                </h2>
                <p className="text-xs sm:text-sm text-white/65 mt-4 max-w-md leading-relaxed">
                  Selected warm-weather staples, breathable linens and everyday
                  accessories. While stock lasts.
                </p>

                <div className="flex flex-wrap items-center gap-3 mt-8">
                  {countdownUnits.map((unit) => (
                    <div
                      key={unit.label}
                      className="w-15 h-15 sm:w-16 sm:h-16 rounded-2xl bg-white/10 border border-white/10 flex flex-col items-center justify-center"
                    >
                      <span className="text-lg font-bold leading-none tabular-nums">
                        {unit.val}
                      </span>
                      <span className="text-[10px] text-white/50 mt-1">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-9">
                <Button
                  btnName="Shop the sale"
                  onClick={() => handleSelectFilter("Sale", "best-sellers")}
                  icon={
                    <span className="w-8 h-8 rounded-full bg-[#141414] text-white flex items-center justify-center ml-3">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  }
                  className="bg-[#D8F950] text-[#141414] font-semibold text-xs pl-6 pr-2 py-2 hover:brightness-95"
                />
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[300px] sm:min-h-[360px] lg:min-h-[460px]">
              <Image
                imgSrc="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=80"
                imgAlt="Summer Sale Accessories Edit"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 4 Value Props */}
      <section className="py-4">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUE_PROPS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-[24px] p-6 border border-black/5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#D8F950] text-[#141414] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-[#141414]">{title}</h3>
                <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};

export default Home;
