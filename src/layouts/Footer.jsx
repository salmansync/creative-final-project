import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Camera, Globe, Music2, Play } from "lucide-react";
import Container from "../components/Container";
import Flex from "../components/Flex";

const Footer = ({ onOpenDrawer }) => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes("@")) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    setSubscribed(true);
    setEmail("");
  };

  const socialLinks = [
    { label: "Instagram", Icon: Camera, href: "https://instagram.com" },
    { label: "TikTok", Icon: Music2, href: "https://tiktok.com" },
    { label: "Journal", Icon: Globe, onClick: () => onOpenDrawer?.("journal") },
    { label: "YouTube", Icon: Play, href: "https://youtube.com" },
  ];

  return (
    <footer className="bg-[#141414] text-white rounded-t-[36px] mt-16 pt-14 sm:pt-16 overflow-hidden">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-14 border-b border-white/10">
          <div>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl leading-[1.05]">
              Join the lumé club, <br />
              <span className="italic font-normal">get 15% off.</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/60 mt-3 max-w-md">
              Early access to drops, members-only sales and styling notes. No
              spam, ever.
            </p>
          </div>

          <div className="w-full max-w-md">
            <form
              onSubmit={handleSubscribe}
              noValidate
              className="flex items-center bg-white/10 border border-white/10 rounded-full p-1.5 pl-5"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError("");
                }}
                placeholder={
                  subscribed ? "Welcome to the club!" : "Enter your email address"
                }
                aria-label="Newsletter email address"
                className="bg-transparent text-sm text-white placeholder:text-white/50 outline-none w-full min-w-0"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#D8F950] text-[#141414] font-semibold text-xs px-4 sm:px-5 py-2.5 rounded-full hover:brightness-95 transition shrink-0 cursor-pointer"
              >
                <span>{subscribed ? "Joined" : "Subscribe"}</span>
                <span className="w-5 h-5 rounded-full bg-[#141414] text-white flex items-center justify-center">
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </button>
            </form>
            {emailError ? (
              <p className="text-[11px] text-[#E04F3E] mt-2 pl-2">{emailError}</p>
            ) : subscribed ? (
              <p className="text-[11px] text-[#D8F950] mt-2 pl-2">
                Welcome! Use code LUME15 at checkout for 15% off.
              </p>
            ) : (
              <p className="text-[11px] text-white/40 mt-2.5 pl-2">
                By subscribing you agree to our{" "}
                <button
                  type="button"
                  onClick={() => onOpenDrawer?.("privacy")}
                  className="underline hover:text-white cursor-pointer"
                >
                  Privacy Policy
                </button>
                .
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 py-14 text-xs">
          <div className="col-span-2">
            <Link
              to="/"
              className="font-serif-editorial text-3xl text-white tracking-tight"
            >
              lumé.
            </Link>
            <p className="text-white/60 mt-3 max-w-xs leading-relaxed">
              Considered essentials for modern living. Designed in Copenhagen,
              made responsibly.
            </p>
            <div className="flex items-center gap-2.5 mt-5">
              {socialLinks.map(({ label, Icon, href, onClick }) =>
                onClick ? (
                  <button
                    key={label}
                    type="button"
                    onClick={onClick}
                    aria-label={label}
                    className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-[#141414] hover:bg-[#D8F950] hover:border-[#D8F950] transition cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-[#141414] hover:bg-[#D8F950] hover:border-[#D8F950] transition"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                )
              )}
            </div>
          </div>

          <div>
            <h4 className="font-semibold uppercase tracking-wider text-white/40 mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5 text-white/75">
              <li>
                <Link to="/new-in" className="hover:text-white transition">
                  New arrivals
                </Link>
              </li>
              <li>
                <Link
                  to="/?category=Apparel#best-sellers"
                  className="hover:text-white transition"
                >
                  Apparel
                </Link>
              </li>
              <li>
                <Link
                  to="/?category=Accessories#best-sellers"
                  className="hover:text-white transition"
                >
                  Accessories
                </Link>
              </li>
              <li>
                <Link
                  to="/?category=Home#best-sellers"
                  className="hover:text-white transition"
                >
                  Home &amp; Living
                </Link>
              </li>
              <li>
                <Link
                  to="/collections"
                  className="hover:text-white transition"
                >
                  Gift cards
                </Link>
              </li>
              <li>
                <Link to="/sale" className="hover:text-white transition">
                  Sale
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold uppercase tracking-wider text-white/40 mb-4">
              Help
            </h4>
            <ul className="space-y-2.5 text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDrawer?.("track-order")}
                  className="hover:text-white transition cursor-pointer"
                >
                  Order tracking
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDrawer?.("help")}
                  className="hover:text-white transition cursor-pointer"
                >
                  Shipping &amp; delivery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDrawer?.("help")}
                  className="hover:text-white transition cursor-pointer"
                >
                  Returns &amp; exchanges
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDrawer?.("help")}
                  className="hover:text-white transition cursor-pointer"
                >
                  Size guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDrawer?.("help")}
                  className="hover:text-white transition cursor-pointer"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold uppercase tracking-wider text-white/40 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDrawer?.("journal")}
                  className="hover:text-white transition cursor-pointer"
                >
                  About lumé
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDrawer?.("journal")}
                  className="hover:text-white transition cursor-pointer"
                >
                  Sustainability
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDrawer?.("journal")}
                  className="hover:text-white transition cursor-pointer"
                >
                  Journal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDrawer?.("help")}
                  className="hover:text-white transition cursor-pointer"
                >
                  Careers
                </button>
              </li>
              <li>
                <a
                  href="mailto:hello@lume.store"
                  className="hover:text-white transition"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold uppercase tracking-wider text-white/40 mb-4">
              Get in touch
            </h4>
            <ul className="space-y-2.5 text-white/75">
              <li className="text-white font-medium">
                <a href="mailto:hello@lume.store" className="hover:underline">
                  hello@lume.store
                </a>
              </li>
              <li>+1 (555) 019-2026</li>
              <li className="text-white/50">Mon–Sun · 8am–10pm</li>
            </ul>
          </div>
        </div>

        <Flex className="flex-col sm:flex-row gap-4 py-6 border-t border-white/10 text-[11px] text-white/45">
          <div className="flex flex-wrap items-center gap-4">
            <span>© 2026 lumé Studio. All rights reserved.</span>
            <button
              type="button"
              onClick={() => onOpenDrawer?.("privacy")}
              className="hover:text-white transition cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenDrawer?.("terms")}
              className="hover:text-white transition cursor-pointer"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => onOpenDrawer?.("privacy")}
              className="hover:text-white transition cursor-pointer"
            >
              Cookies
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {["VISA", "Mastercard", "Amex", "Apple Pay", "G Pay", "PayPal"].map(
              (pay) => (
                <span
                  key={pay}
                  className="px-2.5 py-1 rounded bg-white/10 text-white/80 text-[10px] font-medium"
                >
                  {pay}
                </span>
              )
            )}
          </div>
        </Flex>

        <div className="select-none text-center pt-4 -mb-5 sm:-mb-12">
          <span className="font-serif-editorial text-[#D8F950] text-[92px] sm:text-[190px] lg:text-[260px] xl:text-[290px] leading-[0.8] tracking-tight block">
            lumé.
          </span>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
