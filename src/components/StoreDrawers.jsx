import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  Heart,
  Package,
  Plus,
  Trash2,
  User,
  X,
} from "lucide-react";
import Image from "./Image";
import { PRODUCTS } from "../products";

const StoreDrawers = ({
  activeDrawer,
  onClose,
  wishlist,
  toggleWishlist,
  addToCart,
  orders,
  userEmail,
  onSignIn,
  onSignOut,
  onQuickView,
}) => {
  const [emailInput, setEmailInput] = useState("");
  const [orderLookup, setOrderLookup] = useState("");
  const [lookupResult, setLookupResult] = useState(null);

  useEffect(() => {
    if (!activeDrawer) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeDrawer, onClose]);

  if (!activeDrawer) return null;

  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    const q = orderLookup.trim().toUpperCase();
    if (!q) {
      setLookupResult({ error: "Please enter an order number (e.g. LUME-2026)." });
      return;
    }
    const found = orders.find((o) => o.id.toUpperCase() === q);
    if (found) {
      setLookupResult({ order: found });
    } else if (q === "LUME-2026") {
      setLookupResult({
        order: {
          id: "LUME-2026",
          status: "In transit — arriving Thursday",
          date: "Dec 12, 2026",
          total: 318.0,
          itemsCount: 2,
        },
      });
    } else {
      setLookupResult({
        error: `No order found matching "${q}". Try LUME-2026 or place an order at checkout.`,
      });
    }
  };

  const handleAccountSubmit = (e) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    onSignIn(emailInput.trim());
    setEmailInput("");
  };

  const drawerTitles = {
    wishlist: `Saved items (${wishlistProducts.length})`,
    account: userEmail ? "Your lumé account" : "Sign in to lumé.",
    "track-order": "Track your order",
    help: "Customer care & FAQ",
    lookbook: "Spring / Summer '26 Lookbook",
    journal: "The lumé Journal",
    privacy: "Privacy & Cookies",
    terms: "Terms of Service",
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-end"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={drawerTitles[activeDrawer] || "Store panel"}
    >
      <div
        className="bg-[#F6F5F0] w-full max-w-md h-full overflow-y-auto p-6 sm:p-7 flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-black/10">
            <h2 className="font-serif-editorial text-3xl text-[#141414]">
              {drawerTitles[activeDrawer] || "lumé."}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close panel"
              className="w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center hover:bg-[#141414] hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {activeDrawer === "wishlist" && (
            <div className="mt-5 space-y-3">
              {wishlistProducts.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 text-center border border-black/5">
                  <Heart className="w-7 h-7 mx-auto text-neutral-300 mb-2" />
                  <p className="text-sm font-semibold text-[#141414]">
                    Your wishlist is empty
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">
                    Tap the heart icon on any product to save it for later.
                  </p>
                </div>
              ) : (
                wishlistProducts.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl p-3.5 border border-black/5 flex items-center gap-3.5"
                  >
                    <div
                      className="w-16 h-16 rounded-xl overflow-hidden shrink-0"
                      style={{ backgroundColor: item.bgTint || "#EAE6DF" }}
                    >
                      <Image
                        imgSrc={item.image}
                        imgAlt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-[#141414] truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-neutral-500">
                        ${Number(item.price).toFixed(2)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => addToCart(item, 1)}
                          className="inline-flex items-center gap-1 bg-[#141414] text-white text-[11px] font-semibold px-3 py-1 rounded-full hover:opacity-90 transition cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Add to bag</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(item.id)}
                          aria-label={`Remove ${item.name} from wishlist`}
                          className="text-neutral-400 hover:text-[#E04F3E] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeDrawer === "account" && (
            <div className="mt-5 space-y-5">
              {userEmail ? (
                <div className="bg-white rounded-2xl p-5 border border-black/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#D8F950] flex items-center justify-center">
                      <User className="w-4 h-4 text-[#141414]" />
                    </div>
                    <div>
                      <p className="text-xs text-neutral-500">Signed in as</p>
                      <p className="text-sm font-bold text-[#141414]">
                        {userEmail}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="mt-4 w-full py-2 rounded-full border border-black/15 text-xs font-semibold hover:bg-[#141414] hover:text-white transition cursor-pointer"
                  >
                    Sign out
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleAccountSubmit}
                  className="bg-white rounded-2xl p-5 border border-black/5 space-y-3"
                >
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Sign in with your email to access member perks, 15% welcome
                    credit (<span className="font-semibold">LUME15</span>), and
                    order history.
                  </p>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-[#F6F5F0] rounded-full px-4 py-2.5 text-xs outline-none border border-black/5 focus:border-[#141414]"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#141414] text-white text-xs font-semibold py-2.5 rounded-full hover:opacity-90 transition cursor-pointer"
                  >
                    Continue
                  </button>
                </form>
              )}

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2.5">
                  Recent orders ({orders.length})
                </h3>
                {orders.length === 0 ? (
                  <p className="text-xs text-neutral-500 bg-white rounded-2xl p-4 border border-black/5">
                    No orders placed yet. Complete checkout from your bag to see
                    orders here.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="bg-white rounded-2xl p-4 border border-black/5 text-xs"
                      >
                        <div className="flex items-center justify-between font-bold text-[#141414]">
                          <span>{order.id}</span>
                          <span>${Number(order.total).toFixed(2)}</span>
                        </div>
                        <p className="text-neutral-500 mt-1">
                          {order.date} · {order.itemsCount} items ·{" "}
                          <span className="text-emerald-700 font-medium">
                            {order.status}
                          </span>
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeDrawer === "track-order" && (
            <div className="mt-5 space-y-4">
              <form
                onSubmit={handleTrackSubmit}
                className="bg-white rounded-2xl p-5 border border-black/5 space-y-3"
              >
                <p className="text-xs text-neutral-600">
                  Enter your confirmation number (try{" "}
                  <button
                    type="button"
                    onClick={() => setOrderLookup("LUME-2026")}
                    className="font-bold underline cursor-pointer"
                  >
                    LUME-2026
                  </button>{" "}
                  or an order you placed).
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={orderLookup}
                    onChange={(e) => setOrderLookup(e.target.value)}
                    placeholder="Order ID (e.g. LUME-2026)"
                    className="flex-1 bg-[#F6F5F0] rounded-full px-4 py-2 text-xs uppercase font-semibold outline-none border border-black/5"
                  />
                  <button
                    type="submit"
                    className="bg-[#141414] text-white text-xs font-semibold px-4 py-2 rounded-full cursor-pointer"
                  >
                    Track
                  </button>
                </div>
              </form>

              {lookupResult?.error && (
                <p className="text-xs text-[#E04F3E] bg-white rounded-2xl p-4 border border-[#E04F3E]/20">
                  {lookupResult.error}
                </p>
              )}

              {lookupResult?.order && (
                <div className="bg-white rounded-2xl p-5 border border-black/5 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Order {lookupResult.order.id}</span>
                  </div>
                  <p className="text-sm font-semibold text-[#141414]">
                    {lookupResult.order.status}
                  </p>
                  <p className="text-xs text-neutral-500">
                    Placed {lookupResult.order.date} ·{" "}
                    {lookupResult.order.itemsCount} items · Total $
                    {Number(lookupResult.order.total).toFixed(2)}
                  </p>
                </div>
              )}
            </div>
          )}

          {activeDrawer === "help" && (
            <div className="mt-5 space-y-3 text-xs">
              {[
                {
                  q: "Shipping & carbon-neutral delivery",
                  a: "Orders over $75 qualify for free express carbon-neutral shipping (2–4 business days). Orders under $75 ship for a flat $10 rate.",
                },
                {
                  q: "30-day easy returns & exchanges",
                  a: "Unworn items with original tags can be returned or exchanged free within 30 days using the prepaid label inside your parcel.",
                },
                {
                  q: "2-year craft warranty",
                  a: "All footwear, leather goods, watches, and audio pieces include a 2-year warranty against manufacturing defects.",
                },
                {
                  q: "Promo codes",
                  a: "Use code LUME15 at checkout for 15% off your order.",
                },
              ].map((faq) => (
                <div
                  key={faq.q}
                  className="bg-white rounded-2xl p-4 border border-black/5"
                >
                  <h4 className="font-bold text-[#141414]">{faq.q}</h4>
                  <p className="text-neutral-500 mt-1.5 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          )}

          {(activeDrawer === "lookbook" || activeDrawer === "journal") && (
            <div className="mt-5 space-y-4">
              <div className="bg-white rounded-2xl p-5 border border-black/5">
                <span className="inline-block bg-[#D8F950] text-[#141414] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  {activeDrawer === "lookbook"
                    ? "Spring / Summer '26"
                    : "Copenhagen Studio Notes"}
                </span>
                <h3 className="font-serif-editorial text-2xl text-[#141414] mt-2">
                  The Linen Edit: Natural textures for slow mornings
                </h3>
                <p className="text-xs text-neutral-500 mt-2 leading-relaxed">
                  Designed in Copenhagen around breathable European flax,
                  pebbled Italian leather, and warm mineral ceramics. Every
                  piece pairs effortlessly across seasons.
                </p>
              </div>

              <div className="space-y-2.5">
                {PRODUCTS.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    className="bg-white rounded-2xl p-3 border border-black/5 flex items-center gap-3"
                  >
                    <div
                      className="w-14 h-14 rounded-xl overflow-hidden shrink-0"
                      style={{ backgroundColor: p.bgTint }}
                    >
                      <Image
                        imgSrc={p.image}
                        imgAlt={p.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-[#141414] truncate">
                        {p.name}
                      </h4>
                      <p className="text-[11px] text-neutral-500">
                        ${p.price}.00
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onQuickView(p);
                        onClose();
                      }}
                      className="w-8 h-8 rounded-full bg-[#141414] text-white flex items-center justify-center shrink-0 cursor-pointer"
                      aria-label={`View ${p.name}`}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeDrawer === "privacy" || activeDrawer === "terms") && (
            <div className="mt-5 bg-white rounded-2xl p-5 border border-black/5 text-xs text-neutral-600 leading-relaxed space-y-3">
              <p>
                {activeDrawer === "privacy"
                  ? "lumé Studio respects your privacy. Cart items, wishlist selections, and demo orders are stored locally in your browser via localStorage and are never shared with third parties."
                  : "All prices are displayed in USD. Free carbon-neutral shipping applies automatically on orders over $75, and 30-day complimentary returns are included with every order."}
              </p>
            </div>
          )}
        </div>

        <div className="pt-5 mt-6 border-t border-black/10">
          <Link
            to="/cart"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#141414] text-white text-xs font-semibold py-3 rounded-full hover:opacity-90 transition"
          >
            <Package className="w-3.5 h-3.5" />
            <span>Go to bag</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StoreDrawers;
