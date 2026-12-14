import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Gift,
  Heart,
  Lock,
  Minus,
  Plus,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import Container from "../components/Container";
import Flex from "../components/Flex";
import Button from "../components/Button";
import Image from "../components/Image";
import ProductCard from "../components/ProductCard";
import { COMPLETE_THE_LOOK_IDS, PRODUCTS } from "../products";

const FREE_SHIPPING_THRESHOLD = 75;

const COMPLETE_THE_LOOK = COMPLETE_THE_LOOK_IDS.map((id) =>
  PRODUCTS.find((p) => p.id === id)
).filter(Boolean);

const Cart = () => {
  const {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    totalCount,
    subtotal,
    giftWrap,
    setGiftWrap,
    promo,
    setPromo,
    wishlist,
    toggleWishlist,
    setQuickViewProduct,
    placeOrder,
    userEmail,
    setActiveDrawer,
  } = useOutletContext();

  const [promoInput, setPromoInput] = useState(promo?.code || "LUME15");
  const [promoError, setPromoError] = useState("");
  const [checkoutMethod, setCheckoutMethod] = useState(null);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState(userEmail || "");
  const [shippingAddress, setShippingAddress] = useState("");
  const [checkoutError, setCheckoutError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const openCheckout = (method) => {
    setCheckoutMethod(method);
    if (!customerEmail && userEmail) {
      setCustomerEmail(userEmail);
    }
  };

  useEffect(() => {
    if (!checkoutMethod) return;
    const onKey = (e) => {
      if (e.key === "Escape") setCheckoutMethod(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [checkoutMethod]);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      setPromo(null);
      setPromoError("");
      return;
    }
    if (cleaned === "LUME15") {
      setPromo({ code: "LUME15", discountRate: 0.15 });
      setPromoInput("LUME15");
      setPromoError("");
    } else {
      setPromoError("Invalid code — try LUME15 for 15% off");
    }
  };

  const giftWrapCost = giftWrap && cartItems.length > 0 ? 5 : 0;
  const shippingCost =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 10;
  const estimatedTax = subtotal * 0.08;
  const discountAmount = promo ? subtotal * promo.discountRate : 0;
  const finalTotal = Math.max(
    0,
    subtotal + giftWrapCost + shippingCost + estimatedTax - discountAmount
  );

  const unlockedFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const isPromoApplied =
    Boolean(promo?.code) &&
    promo.code === promoInput.trim().toUpperCase();

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || !shippingAddress.trim()) {
      setCheckoutError("Please complete all shipping fields.");
      return;
    }
    setCheckoutError("");
    const order = placeOrder({
      total: finalTotal,
      itemsCount: totalCount,
      paymentMethod: checkoutMethod,
      email: customerEmail.trim(),
    });
    setCheckoutMethod(null);
    setConfirmedOrder(order);
  };

  return (
    <div className="pt-6 pb-8">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-[#141414] transition mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Continue shopping</span>
            </Link>
            <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#141414]">
              Your bag <span className="italic font-normal">({totalCount})</span>
            </h1>
          </div>

          <div className="bg-white border border-black/5 rounded-2xl px-5 py-3.5 w-full lg:w-[420px]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#141414]">
              <span className="w-5 h-5 rounded-full bg-[#D8F950] flex items-center justify-center shrink-0">
                <Check className="w-3 h-3" />
              </span>
              <span>
                {unlockedFreeShipping
                  ? "You’ve unlocked free express shipping!"
                  : `Add $${remaining.toFixed(2)} more for free express shipping`}
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#F6F5F0] rounded-full overflow-hidden mt-2.5">
              <div
                className="h-full bg-[#D8F950] transition-all duration-300"
                style={{
                  width: `${Math.min(
                    100,
                    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
                  )}%`,
                }}
              />
            </div>
          </div>
        </div>

        {confirmedOrder && (
          <div className="bg-white rounded-[28px] p-8 sm:p-10 border border-black/5 mb-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D8F950] text-[#141414] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                  Order confirmed · {confirmedOrder.paymentMethod}
                </span>
                <h2 className="font-serif-editorial text-3xl text-[#141414] mt-0.5">
                  Thank you! Order {confirmedOrder.id}
                </h2>
                <p className="text-xs text-neutral-500 mt-1">
                  Confirmation sent to {confirmedOrder.email} · Total paid $
                  {Number(confirmedOrder.total).toFixed(2)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveDrawer?.("track-order")}
              className="inline-flex items-center gap-2 bg-[#141414] text-white text-xs font-semibold px-5 py-3 rounded-full hover:opacity-90 transition cursor-pointer shrink-0"
            >
              <span>Track order</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-[28px] p-12 sm:p-14 text-center border border-black/5 mb-16">
            <h2 className="font-serif-editorial text-3xl text-[#141414]">
              Your bag is currently empty
            </h2>
            <p className="text-sm text-neutral-500 mt-2 mb-6">
              Add items from Best sellers or Complete the look below.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-[#141414] text-white text-xs font-semibold px-6 py-3 rounded-full hover:opacity-90 transition"
            >
              <span>Explore collection</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
            <div className="lg:col-span-8 space-y-4">
              {cartItems.map((item) => {
                const itemKey = item.cartKey || item.id;
                const isSaved = wishlist.includes(item.id);
                return (
                  <div
                    key={itemKey}
                    className="bg-white rounded-[24px] p-5 sm:p-6 border border-black/5 flex flex-col sm:flex-row gap-5"
                  >
                    <div
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shrink-0"
                      style={{ backgroundColor: item.bgTint || "#F6F5F0" }}
                    >
                      <Image
                        imgSrc={item.image}
                        imgAlt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <Flex className="items-start gap-4">
                        <div>
                          <h3 className="text-base font-bold text-[#141414]">
                            {item.name}
                          </h3>
                          <p className="text-xs text-neutral-500 mt-0.5">
                            Color: {item.color} · Size: {item.size}
                          </p>
                          {item.badge && (
                            <span
                              className={`inline-block mt-2 text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                                item.badge.variant === "red"
                                  ? "bg-[#E04F3E] text-white"
                                  : "bg-[#D8F950] text-[#141414]"
                              }`}
                            >
                              {item.badge.text}
                            </span>
                          )}
                        </div>

                        <div className="text-right shrink-0">
                          <p className="text-base font-bold text-[#141414]">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                          {item.originalPrice && (
                            <p className="text-xs text-neutral-400 line-through">
                              ${(item.originalPrice * item.quantity).toFixed(2)}
                            </p>
                          )}
                        </div>
                      </Flex>

                      <Flex className="flex-wrap gap-4 mt-5 pt-3 border-t border-black/5">
                        <div className="inline-flex items-center bg-[#F6F5F0] rounded-full p-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(itemKey, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white transition cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(itemKey, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white transition cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-4 text-xs text-neutral-500">
                          <button
                            type="button"
                            onClick={() => toggleWishlist(item.id)}
                            aria-pressed={isSaved}
                            className={`inline-flex items-center gap-1.5 transition cursor-pointer ${
                              isSaved
                                ? "text-[#E04F3E] font-medium"
                                : "hover:text-[#141414]"
                            }`}
                          >
                            <Heart
                              className={`w-3.5 h-3.5 ${
                                isSaved ? "fill-[#E04F3E] text-[#E04F3E]" : ""
                              }`}
                            />
                            <span>{isSaved ? "Saved" : "Save for later"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFromCart(itemKey)}
                            className="inline-flex items-center gap-1.5 hover:text-[#E04F3E] transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </Flex>
                    </div>
                  </div>
                );
              })}

              <div className="bg-white rounded-[24px] p-5 border border-black/5">
                <Flex className="gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F6F5F0] flex items-center justify-center shrink-0">
                      <Gift className="w-4 h-4 text-[#141414]" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#141414]">
                        Add gift wrapping + handwritten note
                      </h4>
                      <p className="text-[11px] text-neutral-500">
                        Recycled paper, linen ribbon · $5.00
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={giftWrap}
                    aria-label="Toggle gift wrapping"
                    onClick={() => setGiftWrap(!giftWrap)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                      giftWrap ? "bg-[#141414]" : "bg-neutral-200"
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        giftWrap ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </Flex>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white rounded-[28px] p-6 sm:p-7 border border-black/5">
              <h2 className="text-lg font-bold text-[#141414] mb-5">
                Order summary
              </h2>

              <div className="space-y-3 text-xs sm:text-sm">
                <Flex className="text-neutral-600">
                  <span>Subtotal ({totalCount} items)</span>
                  <span className="font-semibold text-[#141414]">
                    ${subtotal.toFixed(2)}
                  </span>
                </Flex>

                {giftWrap && (
                  <Flex className="text-neutral-600">
                    <span>Gift wrapping</span>
                    <span className="font-semibold text-[#141414]">$5.00</span>
                  </Flex>
                )}

                <Flex className="text-neutral-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-emerald-600">
                    {shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}
                  </span>
                </Flex>

                <Flex className="text-neutral-600">
                  <span>Estimated tax</span>
                  <span className="font-semibold text-[#141414]">
                    ${estimatedTax.toFixed(2)}
                  </span>
                </Flex>

                {promo && (
                  <Flex className="text-emerald-600 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <span>Discount ({promo.code})</span>
                      <button
                        type="button"
                        onClick={() => {
                          setPromo(null);
                          setPromoInput("");
                          setPromoError("");
                        }}
                        aria-label="Remove promo code"
                        className="text-neutral-400 hover:text-[#141414] cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </Flex>
                )}
              </div>

              <form
                onSubmit={handleApplyPromo}
                className="flex items-center gap-2 mt-5 pt-5 border-t border-black/5"
              >
                <div className="flex items-center bg-[#F6F5F0] rounded-full px-3.5 py-2 flex-1">
                  <Tag className="w-3.5 h-3.5 text-neutral-400 mr-2 shrink-0" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      if (promoError) setPromoError("");
                    }}
                    placeholder="Promo code (LUME15)"
                    aria-label="Promo code"
                    className="bg-transparent text-xs font-semibold uppercase outline-none w-full"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full border border-black/15 text-xs font-semibold hover:bg-[#141414] hover:text-white transition cursor-pointer"
                >
                  {isPromoApplied ? "Applied" : "Apply"}
                </button>
              </form>
              {promoError && (
                <p className="text-[11px] text-[#E04F3E] mt-1.5">{promoError}</p>
              )}

              <div className="mt-6 pt-5 border-t border-black/5">
                <Flex className="items-baseline">
                  <div>
                    <span className="text-sm font-bold text-[#141414] block">
                      Total
                    </span>
                    <span className="text-[10px] text-neutral-400">
                      Including VAT
                    </span>
                  </div>
                  <span className="font-serif-editorial text-4xl text-[#141414]">
                    ${finalTotal.toFixed(2)}
                  </span>
                </Flex>
              </div>

              <Button
                btnName="Secure checkout"
                onClick={() => openCheckout("Card")}
                icon={<Lock className="w-3.5 h-3.5 mr-2 -order-1" />}
                className="w-full mt-5 bg-[#141414] text-white font-semibold text-xs py-3.5 hover:opacity-90"
              />

              <div className="grid grid-cols-3 gap-2 mt-2.5">
                <button
                  type="button"
                  onClick={() => openCheckout("Apple Pay")}
                  className="bg-[#141414] text-white text-xs font-semibold py-2.5 rounded-full hover:opacity-90 transition cursor-pointer"
                >
                  Apple Pay
                </button>
                <button
                  type="button"
                  onClick={() => openCheckout("G Pay")}
                  className="bg-white border border-black/10 text-xs font-semibold py-2.5 rounded-full hover:bg-black/5 transition cursor-pointer"
                >
                  G Pay
                </button>
                <button
                  type="button"
                  onClick={() => openCheckout("PayPal")}
                  className="bg-white border border-black/10 text-xs font-semibold py-2.5 rounded-full hover:bg-black/5 transition cursor-pointer"
                >
                  PayPal
                </button>
              </div>

              <p className="text-[11px] text-center text-neutral-500 mt-3.5">
                Or 4 interest-free payments of{" "}
                <strong className="text-[#141414]">
                  ${(finalTotal / 4).toFixed(2)}
                </strong>
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] text-neutral-400 mt-4 pt-4 border-t border-black/5">
                <span>✓ SSL secure</span>
                <span>✓ 30-day returns</span>
                <span>✓ 2-year warranty</span>
              </div>
            </div>
          </div>
        )}

        <section className="pt-4">
          <Flex className="mb-7 gap-4">
            <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[#141414]">
              Complete <span className="italic font-normal">the look</span>
            </h2>

            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-white border border-black/10 rounded-full pl-4 pr-1.5 py-1.5 text-xs font-semibold hover:bg-[#141414] hover:text-white transition shrink-0"
            >
              <span>View all</span>
              <span className="w-6 h-6 rounded-full bg-[#141414] text-white flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </Flex>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPLETE_THE_LOOK.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                buttonLabel="Quick add"
                onAddToCart={addToCart}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={toggleWishlist}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </section>
      </Container>

      {/* Checkout Modal */}
      {checkoutMethod && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setCheckoutMethod(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Express checkout"
        >
          <div
            className="bg-white rounded-[28px] max-w-md w-full p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-black/5">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  Express Checkout · {checkoutMethod}
                </span>
                <h3 className="font-serif-editorial text-3xl text-[#141414]">
                  Complete order
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutMethod(null)}
                aria-label="Close checkout"
                className="w-8 h-8 rounded-full bg-[#F6F5F0] flex items-center justify-center hover:bg-[#141414] hover:text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="mt-5 space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-neutral-600 mb-1">
                  Full name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Clara Jensen"
                  className="w-full bg-[#F6F5F0] rounded-full px-4 py-2.5 text-xs outline-none border border-black/5 focus:border-[#141414]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-neutral-600 mb-1">
                  Email for receipt
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="clara@example.com"
                  className="w-full bg-[#F6F5F0] rounded-full px-4 py-2.5 text-xs outline-none border border-black/5 focus:border-[#141414]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-neutral-600 mb-1">
                  Shipping address
                </label>
                <input
                  type="text"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="24 Bredgade, Copenhagen / New York"
                  className="w-full bg-[#F6F5F0] rounded-full px-4 py-2.5 text-xs outline-none border border-black/5 focus:border-[#141414]"
                />
              </div>

              {checkoutError && (
                <p className="text-xs text-[#E04F3E]">{checkoutError}</p>
              )}

              <div className="pt-3 border-t border-black/5 flex items-center justify-between text-xs">
                <span className="text-neutral-500">
                  {totalCount} items total
                </span>
                <span className="font-bold text-base text-[#141414]">
                  ${finalTotal.toFixed(2)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#141414] text-white text-xs font-semibold py-3.5 rounded-full hover:opacity-90 transition cursor-pointer mt-2"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Pay ${finalTotal.toFixed(2)}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
