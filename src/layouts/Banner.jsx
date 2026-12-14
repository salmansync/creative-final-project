import { ArrowUpRight, Star, Sparkles } from "lucide-react";
import Container from "../components/Container";
import Flex from "../components/Flex";
import Button from "../components/Button";
import Image from "../components/Image";

import heroImg from "../assets/hero.png";
import avatar1 from "../assets/avatar1.png";
import avatar2 from "../assets/avatar2.png";
import avatar3 from "../assets/avatar3.png";
import { MARA_TOTE_IMAGE, PRODUCTS } from "../products";

const Banner = ({ onShopCollection, onExploreLookbook, onQuickView }) => {
  const featuredTote = PRODUCTS.find((p) => p.id === "prod-2");

  const primaryCtaIcon = (
    <span className="w-8 h-8 rounded-full bg-[#D8F950] text-[#141414] flex items-center justify-center ml-3 shrink-0 transition-transform duration-200 group-hover:scale-105">
      <ArrowUpRight className="w-4 h-4" />
    </span>
  );

  return (
    <section className="pt-2">
      <Container>
        {/* Two-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Editorial Card */}
          <div className="lg:col-span-5 bg-white rounded-[28px] p-7 sm:p-10 xl:p-12 flex flex-col justify-between min-h-[460px] sm:min-h-[560px] lg:h-[680px]">
            <div>
              {/* Collection Badge */}
              <div className="flex flex-wrap items-center gap-2 mb-7 sm:mb-9">
                <span className="bg-[#D8F950] text-[#141414] text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  New
                </span>
                <span className="bg-[#F6F5F0] text-[#141414]/80 text-xs font-medium px-3.5 py-1 rounded-full">
                  Spring / Summer &apos;26 Collection
                </span>
              </div>

              {/* Hero Heading */}
              <h1 className="font-serif-editorial text-5xl sm:text-6xl xl:text-[74px] leading-[0.94] tracking-tight text-[#141414] mb-6 sm:mb-7">
                Quiet luxury, <br />
                <span className="italic font-normal">everyday</span> wear.
              </h1>

              {/* Hero Description */}
              <p className="text-sm sm:text-[15px] text-neutral-500 leading-relaxed max-w-sm mb-7 sm:mb-9">
                Thoughtfully made essentials in natural fabrics — designed to last,
                priced to live in. Free returns for 30 days.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  btnName="Shop the collection"
                  icon={primaryCtaIcon}
                  onClick={onShopCollection}
                  className="bg-[#141414] text-white pl-6 pr-2 py-2 text-sm hover:opacity-90"
                />
                <Button
                  btnName="Explore lookbook"
                  onClick={onExploreLookbook}
                  className="bg-white text-[#141414] border border-[#E6E2D8] px-6 py-3 text-sm hover:bg-[#141414] hover:text-white hover:border-[#141414]"
                />
              </div>
            </div>

            {/* Customer Social Proof */}
            <div className="flex items-center gap-3.5 pt-8 sm:pt-10">
              <div className="flex -space-x-2.5">
                <Image
                  imgSrc={avatar1}
                  imgAlt="Customer 1"
                  className="w-10 h-10 rounded-full object-cover border-2 border-white"
                />
                <Image
                  imgSrc={avatar2}
                  imgAlt="Customer 2"
                  className="w-10 h-10 rounded-full object-cover border-2 border-white"
                />
                <Image
                  imgSrc={avatar3}
                  imgAlt="Customer 3"
                  className="w-10 h-10 rounded-full object-cover border-2 border-white"
                />
              </div>

              <div>
                <div className="flex items-center gap-1 text-xs font-bold text-[#141414]">
                  <Star className="w-3.5 h-3.5 fill-[#141414]" />
                  <Star className="w-3.5 h-3.5 fill-[#141414]" />
                  <Star className="w-3.5 h-3.5 fill-[#141414]" />
                  <Star className="w-3.5 h-3.5 fill-[#141414]" />
                  <Star className="w-3.5 h-3.5 fill-[#141414]" />
                  <span className="ml-1">4.9/5</span>
                </div>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Loved by 20,000+ customers
                </p>
              </div>
            </div>
          </div>

          {/* Right Model Card */}
          <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden min-h-[440px] sm:min-h-[560px] lg:h-[680px] bg-[#D9CFC3]">
            <Image
              imgSrc={heroImg}
              imgAlt="Spring Summer 26 Linen Suit"
              className="w-full h-full object-cover object-top"
            />

            {/* Top-Right Discount Badge */}
            <div className="absolute top-5 right-5 sm:top-7 sm:right-7 bg-[#D8F950] text-[#141414] rounded-2xl px-5 py-3.5 sm:px-6 sm:py-4 shadow-sm">
              <p className="font-serif-editorial text-4xl sm:text-5xl leading-none">
                -30%
              </p>
              <p className="text-[11px] sm:text-xs font-medium mt-1">
                on linen essentials
              </p>
            </div>

            {/* Bottom-Left Featured Product Card */}
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:bottom-7 sm:left-7 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 pr-4 sm:pr-5 shadow-lg sm:max-w-[310px]">
              <Flex className="gap-3.5">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-14 h-14 rounded-xl bg-[#E7DED5] overflow-hidden shrink-0">
                    <Image
                      imgSrc={MARA_TOTE_IMAGE}
                      imgAlt="Mara Leather Tote"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 pr-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                      Featured
                    </span>
                    <h3 className="text-sm font-semibold text-[#141414] leading-snug truncate">
                      Mara Leather Tote
                    </h3>
                    <p className="text-xs font-medium text-neutral-600 mt-0.5">
                      $189.00
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => featuredTote && onQuickView?.(featuredTote)}
                  aria-label="View Mara Leather Tote"
                  className="w-9 h-9 rounded-full bg-[#141414] text-white flex items-center justify-center shrink-0 hover:scale-105 transition cursor-pointer"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </Flex>
            </div>
          </div>
        </div>
      </Container>

      {/* Full-Width Lime Perks Bar */}
      <div className="mt-6 w-full bg-[#D8F950] py-3.5 sm:py-4">
        <Container>
          <Flex className="gap-5 sm:gap-6 overflow-x-auto text-xs sm:text-sm font-medium text-[#141414] whitespace-nowrap">
            <span className="shrink-0">Free shipping over $75</span>
            <Sparkles className="w-3.5 h-3.5 fill-[#141414] shrink-0" />
            <span className="shrink-0">30-day easy returns</span>
            <Sparkles className="w-3.5 h-3.5 fill-[#141414] shrink-0" />
            <span className="shrink-0">Carbon-neutral delivery</span>
            <Sparkles className="w-3.5 h-3.5 fill-[#141414] shrink-0" />
            <span className="shrink-0">Ethically made</span>
            <Sparkles className="w-3.5 h-3.5 fill-[#141414] shrink-0" />
            <span className="shrink-0">Pay in 4 interest-free</span>
          </Flex>
        </Container>
      </div>
    </section>
  );
};

export default Banner;
