import { useEffect, useState } from "react";
import { Heart, Plus, Star, X } from "lucide-react";
import Image from "./Image";
import { getColorHex, getColorName } from "../products";

const QuickViewModal = ({
  product,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  const [selectedColorHex, setSelectedColorHex] = useState(
    getColorHex(product?.colors?.[0])
  );
  const [selectedSize, setSelectedSize] = useState(
    product?.defaultSize || product?.sizes?.[0] || "One Size"
  );

  useEffect(() => {
    if (!product) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const isGiftCard = product.id.startsWith("gift-card");
  const displayPrice = isGiftCard
    ? Number(String(selectedSize).replace("$", "")) || product.price
    : product.price;

  const handleAdd = () => {
    onAddToCart(product, 1, {
      color: getColorName(product, selectedColorHex),
      size: selectedSize,
      price: displayPrice,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="bg-white rounded-[28px] max-w-2xl w-full overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="sm:col-span-6 relative min-h-[260px] sm:min-h-[380px]"
          style={{ backgroundColor: product.bgTint || "#EAE6DF" }}
        >
          <Image
            imgSrc={product.image}
            imgAlt={product.name}
            className="w-full h-full object-cover"
          />
          {product.badge && (
            <span
              className={`absolute top-4 left-4 text-[11px] font-bold px-3 py-1 rounded-full ${
                product.badge.variant === "red"
                  ? "bg-[#E04F3E] text-white"
                  : "bg-[#D8F950] text-[#141414]"
              }`}
            >
              {product.badge.text}
            </span>
          )}
        </div>

        <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                  {product.category}
                </p>
                <h3 className="font-serif-editorial text-3xl text-[#141414] mt-0.5 leading-tight">
                  {product.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick view"
                className="w-8 h-8 rounded-full bg-[#F6F5F0] flex items-center justify-center hover:bg-[#141414] hover:text-white transition cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between mt-3">
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-[#141414]">
                  ${Number(displayPrice).toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-neutral-400 line-through">
                    ${Number(product.originalPrice).toFixed(2)}
                  </span>
                )}
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#141414]">
                <Star className="w-3.5 h-3.5 fill-[#141414]" />
                {product.rating} ({product.reviewsCount})
              </span>
            </div>

            <p className="text-xs text-neutral-500 leading-relaxed mt-3">
              {product.description}
            </p>

            {product.colors?.length > 0 && (
              <div className="mt-5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Color: {getColorName(product, selectedColorHex)}
                </span>
                <div className="flex items-center gap-2 mt-2">
                  {product.colors.map((c) => {
                    const hex = getColorHex(c);
                    const name = getColorName(product, c);
                    return (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setSelectedColorHex(hex)}
                        aria-label={`Select color ${name}`}
                        className={`w-6 h-6 rounded-full border cursor-pointer transition ${
                          selectedColorHex === hex
                            ? "ring-2 ring-offset-2 ring-[#141414] border-black/20"
                            : "border-black/15"
                        }`}
                        style={{ backgroundColor: hex }}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {product.sizes?.length > 0 && (
              <div className="mt-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  {isGiftCard ? "Amount" : "Size"}
                </span>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                        selectedSize === size
                          ? "bg-[#141414] text-white"
                          : "bg-[#F6F5F0] text-[#141414] hover:bg-black/10"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2.5 mt-6 pt-4 border-t border-black/5">
            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#141414] text-white text-xs font-semibold py-3 rounded-full hover:opacity-90 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add to bag — ${Number(displayPrice).toFixed(2)}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className="w-11 h-11 rounded-full border border-black/10 flex items-center justify-center hover:bg-[#F6F5F0] transition cursor-pointer shrink-0"
            >
              <Heart
                className={`w-4 h-4 ${
                  isWishlisted ? "fill-[#E04F3E] text-[#E04F3E]" : "text-[#141414]"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
