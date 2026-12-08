import { ArrowUpRight, Star, Sparkles } from "lucide-react";
import Container from "../components/Container";
import Flex from "../components/Flex";
import Button from "../components/Button";
import Image from "../components/Image";

import heroImg from "../assets/hero.png";
import toteImg from "../assets/tote.png";
import avatar1 from "../assets/avatar1.png";
import avatar2 from "../assets/avatar2.png";
import avatar3 from "../assets/avatar3.png";

const Banner = () => {
  const ctaButtonStyle =
    "bg-white text-[#141414] border border-[#E6E2D8] px-6 py-3 text-sm gap-0 hover:bg-[#141414] hover:text-white hover:border-[#141414] hover:pl-6 hover:pr-2 hover:py-2 hover:gap-3";

  const ctaArrowIcon = (
    <span className="w-0 h-0 opacity-0 overflow-hidden rounded-full bg-[#D8F950] text-[#141414] flex items-center justify-center transition-all duration-200 group-hover:w-8 group-hover:h-8 group-hover:opacity-100">
      <ArrowUpRight className="w-4 h-4 shrink-0" />
    </span>
  );

  return (
    <section className="pt-1">
      <Container>
        {/* Two-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Editorial Card */}
          <div className="lg:col-span-5 bg-white rounded-[28px] p-9 sm:p-12 flex flex-col justify-between min-h-[580px] lg:h-[705px]">
            <div>
              {/* Collection Badge */}
              <div className="flex items-center gap-2 mb-9">
                <span className="bg-[#D8F950] text-[#141414] text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  New
                </span>
                <span className="bg-[#F6F5F0] text-[#141414]/80 text-xs font-medium px-3.5 py-1 rounded-full">
                  Spring / Summer &apos;26 Collection
                </span>
              </div>

              {/* Hero Heading */}
              <h1 className="font-serif-editorial text-6xl sm:text-[78px] leading-[0.94] tracking-tight text-[#141414] mb-7">
                Quiet luxury, <br />
                <span className="italic font-normal">everyday</span> wear.
              </h1>

              {/* Hero Description */}
              <p className="text-sm sm:text-[15px] text-neutral-500 leading-relaxed max-w-sm mb-9">
                Thoughtfully made essentials in natural fabrics — designed to last,
                priced to live in. Free returns for 30 days.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  btnName="Shop the collection"
                  icon={ctaArrowIcon}
                  className={ctaButtonStyle}
                />
                <Button
                  btnName="Explore lookbook"
                  icon={ctaArrowIcon}
                  className={ctaButtonStyle}
                />
              </div>
            </div>

            {/* Customer Social Proof */}
            <div className="flex items-center gap-3.5 pt-10">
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
          <div className="lg:col-span-7 relative rounded-[28px] overflow-hidden min-h-[580px] lg:h-[705px] bg-[#D9CFC3]">
            <Image
              imgSrc={heroImg}
              imgAlt="Spring Summer 26 Linen Suit"
              className="w-full h-full object-cover object-top"
            />

            {/* Top-Right Discount Badge */}
            <div className="absolute top-7 right-7 bg-[#D8F950] text-[#141414] rounded-2xl px-6 py-4 shadow-sm">
              <p className="font-serif-editorial text-5xl leading-none">-30%</p>
              <p className="text-xs font-medium mt-1">on linen essentials</p>
            </div>

            {/* Bottom-Left Featured Product Card */}
            <div className="absolute bottom-7 left-7 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 pr-5 shadow-lg max-w-[310px]">
              <Flex className="gap-3.5">
                <div className="w-14 h-14 rounded-xl bg-[#F6F5F0] overflow-hidden shrink-0">
                  <Image
                    imgSrc={toteImg}
                    imgAlt="Mara Leather Tote"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="pr-2">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                    Featured
                  </span>
                  <h3 className="text-sm font-semibold text-[#141414] leading-snug">
                    Mara Leather Tote
                  </h3>
                  <p className="text-xs font-medium text-neutral-600 mt-0.5">
                    $189.00
                  </p>
                </div>

                <button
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
      <div className="mt-6 w-full bg-[#D8F950] py-4">
        <Container>
          <Flex className="gap-6 overflow-x-auto text-sm font-medium text-[#141414]">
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