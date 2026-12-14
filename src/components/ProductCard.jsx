import { useEffect, useRef, useState } from "react";
import { Heart, Plus, Check, Star } from "lucide-react";
import Image from "./Image";
import Flex from "./Flex";
import { getColorHex, getColorName } from "../products";

const ProductCard = ({
  product,
  buttonLabel = "Add to bag",
  onAddToCart,
  isWishlisted = false,
  onToggleWishlist,
  onQuickView,
}) => {
  const [selectedColorHex, setSelectedColorHex] = useState(
    getColorHex(product.colors?.[0])
  );
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart?.(product, 1, {
      color: getColorName(product, selectedColorHex),
    });
    setJustAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <div className="group flex flex-col">
      <div
        onClick={() => onQuickView?.(product)}
        className="relative aspect-[4/4.3] rounded-[24px] overflow-hidden mb-3.5 cursor-pointer"
        style={{ backgroundColor: product.bgTint || "#EAE6DF" }}
      >
        <Image
          imgSrc={product.image}
          imgAlt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />

        {product.badge && (
          <span
            className={`absolute top-3.5 left-3.5 text-[11px] font-bold px-3 py-1 rounded-full ${
              product.badge.variant === "red"
                ? "bg-[#E04F3E] text-white"
                : "bg-[#D8F950] text-[#141414]"
            }`}
          >
            {product.badge.text}
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist?.(product.id);
          }}
          aria-pressed={isWishlisted}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 flex items-center justify-center shadow-sm hover:scale-105 transition cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${
              isWishlisted ? "fill-[#E04F3E] text-[#E04F3E]" : "text-[#141414]"
            }`}
          />
        </button>

        <button
          type="button"
          onClick={handleAdd}
          className={`absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold shadow-md transition-all duration-200 cursor-pointer ${
            justAdded
              ? "bg-[#D8F950] text-[#141414]"
              : "bg-[#141414] text-white hover:bg-[#2a2a2a]"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Added</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>{buttonLabel}</span>
            </>
          )}
        </button>
      </div>

      <Flex className="items-start gap-2">
        <button
          type="button"
          onClick={() => onQuickView?.(product)}
          className="text-left text-[15px] font-semibold text-[#141414] leading-snug hover:underline cursor-pointer"
        >
          {product.name}
        </button>
        <span className="text-[15px] font-bold text-[#141414] shrink-0">
          ${Number(product.price).toFixed(0)}
        </span>
      </Flex>

      <Flex className="text-xs text-neutral-500 mt-0.5 gap-2">
        <span className="truncate">{product.subtitle}</span>
        <span className="inline-flex items-center gap-1 font-medium text-[#141414] shrink-0">
          <Star className="w-3 h-3 fill-[#141414]" />
          {product.rating} ({product.reviewsCount})
        </span>
      </Flex>

      {product.colors?.length > 0 && (
        <div className="flex items-center gap-1.5 mt-2.5">
          {product.colors.map((c) => {
            const hex = getColorHex(c);
            const name = getColorName(product, c);
            return (
              <button
                key={hex}
                type="button"
                onClick={() => setSelectedColorHex(hex)}
                aria-label={`Select color ${name}`}
                aria-pressed={selectedColorHex === hex}
                className={`w-3.5 h-3.5 rounded-full border cursor-pointer transition ${
                  selectedColorHex === hex
                    ? "ring-1 ring-offset-1 ring-[#141414] border-black/20"
                    : "border-black/15"
                }`}
                style={{ backgroundColor: hex }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProductCard;
