import { useCallback, useEffect, useRef, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import QuickViewModal from "../components/QuickViewModal";
import StoreDrawers from "../components/StoreDrawers";

const readStorage = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

const RootLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(() => readStorage("lume_cart", []));
  const [wishlist, setWishlist] = useState(() =>
    readStorage("lume_wishlist", [])
  );
  const [orders, setOrders] = useState(() => readStorage("lume_orders", []));
  const [userEmail, setUserEmail] = useState(() =>
    readStorage("lume_user_email", "")
  );
  const [giftWrap, setGiftWrap] = useState(false);
  const [promo, setPromo] = useState({ code: "LUME15", discountRate: 0.15 });
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDrawer, setActiveDrawer] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [activeNavTab, setActiveNavTab] = useState("shop");
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);
  const bestSellersRef = useRef(null);
  const newArrivalsRef = useRef(null);
  const categoriesRef = useRef(null);
  const summerSaleRef = useRef(null);
  const pendingScrollTabRef = useRef(null);

  const scrollRefToTarget = useCallback((tabKey) => {
    const refMap = {
      shop: bestSellersRef,
      "new-in": newArrivalsRef,
      categories: categoriesRef,
      sale: summerSaleRef,
    };
    const targetRef = refMap[tabKey];
    if (targetRef?.current) {
      targetRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      return true;
    }
    return false;
  }, []);

  const handleSelectNavTab = useCallback(
    (tabKey) => {
      setActiveNavTab(tabKey);
      if (location.pathname !== "/") {
        pendingScrollTabRef.current = tabKey;
        navigate("/");
        return;
      }
      scrollRefToTarget(tabKey);
    },
    [location.pathname, navigate, scrollRefToTarget]
  );

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (location.pathname === "/" && pendingScrollTabRef.current) {
      const targetTab = pendingScrollTabRef.current;
      pendingScrollTabRef.current = null;
      requestAnimationFrame(() => {
        scrollRefToTarget(targetTab);
      });
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname, scrollRefToTarget]);

  useEffect(() => {
    try {
      localStorage.setItem("lume_cart", JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem("lume_wishlist", JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem("lume_orders", JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem("lume_user_email", JSON.stringify(userEmail));
    } catch {
      // Ignore storage quota errors
    }
  }, [userEmail]);

  const addToCart = useCallback(
    (product, quantity = 1, options = {}) => {
      const chosenColor = options.color || product.defaultColor || "Standard";
      const chosenSize = options.size || product.defaultSize || "One Size";
      const unitPrice = options.price ?? product.price;
      const itemKey = `${product.id}__${chosenColor}__${chosenSize}`;

      setCartItems((prev) => {
        const idx = prev.findIndex((item) => {
          const existingKey =
            item.cartKey || `${item.id}__${item.color}__${item.size}`;
          return existingKey === itemKey || (!item.cartKey && item.id === product.id);
        });
        if (idx > -1) {
          return prev.map((item, i) =>
            i === idx
              ? { ...item, cartKey: itemKey, quantity: item.quantity + quantity }
              : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            cartKey: itemKey,
            name: product.name,
            price: unitPrice,
            originalPrice: product.originalPrice || null,
            badge: product.badge || null,
            image: product.image,
            bgTint: product.bgTint || "#F6F5F0",
            color: chosenColor,
            size: chosenSize,
            quantity,
          },
        ];
      });

      showToast(`Added ${product.name} to bag`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((itemKey, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          (item.cartKey || item.id) === itemKey
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((itemKey) => {
    setCartItems((prev) =>
      prev.filter((item) => (item.cartKey || item.id) !== itemKey)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setGiftWrap(false);
  }, []);

  const toggleWishlist = useCallback(
    (id) => {
      setWishlist((prev) => {
        const exists = prev.includes(id);
        showToast(exists ? "Removed from wishlist" : "Saved to wishlist");
        return exists ? prev.filter((item) => item !== id) : [...prev, id];
      });
    },
    [showToast]
  );

  const placeOrder = useCallback(
    ({ total, itemsCount, paymentMethod, email }) => {
      const orderId = `LUME-${Math.floor(1000 + Math.random() * 9000)}`;
      const newOrder = {
        id: orderId,
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        status: "Confirmed — preparing shipment",
        total,
        itemsCount,
        paymentMethod,
        email,
      };
      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      return newOrder;
    },
    [clearCart]
  );

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#F6F5F0] text-[#141414] flex flex-col">
      <Header
        totalCount={totalCount}
        wishlist={wishlist}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenDrawer={setActiveDrawer}
        onQuickView={setQuickViewProduct}
        activeNavTab={activeNavTab}
        onSelectNavTab={handleSelectNavTab}
      />

      <main className="flex-1">
        <Outlet
          context={{
            cartItems,
            addToCart,
            updateQuantity,
            removeFromCart,
            clearCart,
            totalCount,
            subtotal,
            wishlist,
            toggleWishlist,
            giftWrap,
            setGiftWrap,
            promo,
            setPromo,
            searchQuery,
            setSearchQuery,
            setActiveDrawer,
            setQuickViewProduct,
            placeOrder,
            userEmail,
            showToast,
            activeNavTab,
            setActiveNavTab,
            handleSelectNavTab,
            sectionRefs: {
              bestSellersRef,
              newArrivalsRef,
              categoriesRef,
              summerSaleRef,
            },
          }}
        />
      </main>

      <Footer onOpenDrawer={setActiveDrawer} />

      {quickViewProduct && (
        <QuickViewModal
          key={quickViewProduct.id}
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={addToCart}
          isWishlisted={wishlist.includes(quickViewProduct.id)}
          onToggleWishlist={toggleWishlist}
        />
      )}

      <StoreDrawers
        activeDrawer={activeDrawer}
        onClose={() => setActiveDrawer(null)}
        wishlist={wishlist}
        toggleWishlist={toggleWishlist}
        addToCart={addToCart}
        orders={orders}
        userEmail={userEmail}
        onSignIn={(email) => {
          setUserEmail(email);
          showToast(`Signed in as ${email}`);
        }}
        onSignOut={() => {
          setUserEmail("");
          showToast("Signed out");
        }}
        onQuickView={setQuickViewProduct}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#141414] text-white text-xs font-semibold pl-3 pr-4 py-2.5 rounded-full shadow-lg flex items-center gap-2"
        >
          <span className="w-5 h-5 rounded-full bg-[#D8F950] text-[#141414] flex items-center justify-center shrink-0">
            <Check className="w-3 h-3" />
          </span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
};

export default RootLayout;
