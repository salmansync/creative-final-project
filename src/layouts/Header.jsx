import { Link } from "react-router-dom";
import { ChevronDown, Search, User, Heart, ShoppingBag, Sparkles } from "lucide-react";
import Container from "../components/Container";
import Flex from "../components/Flex";

const Header = () => {
  return (
    <header className="w-full">
      {/* Top Announcement Bar */}
      <div className="bg-[#141414] text-white text-xs py-2.5">
        <Container>
          <Flex>
            <span className="text-white/80 font-medium">EN · USD $</span>

            <div className="flex items-center gap-2 text-center">
              <Sparkles className="w-3.5 h-3.5 text-[#D8F950] fill-[#D8F950]" />
              <p className="tracking-wide">
                Free shipping on orders over $75 —{" "}
                <span className="text-white/80">The Linen Edit is here</span>
              </p>
              <Sparkles className="w-3.5 h-3.5 text-[#D8F950] fill-[#D8F950]" />
            </div>

            <div className="flex items-center gap-3.5 text-white/80">
              <Link to="/track-order" className="hover:text-white transition">
                Track order
              </Link>
              <span>·</span>
              <Link to="/help" className="hover:text-white transition">
                Help
              </Link>
            </div>
          </Flex>
        </Container>
      </div>

      {/* Main Navigation */}
      <nav className="py-4 bg-[#F6F5F0]">
        <Container>
          <Flex className="gap-4">
            {/* Brand Logo */}
            <Link
              to="/"
              className="font-serif-editorial text-4xl leading-none tracking-tight text-[#141414]"
            >
              lumé.
            </Link>

            {/* Navigation Links */}
            <ul className="hidden lg:flex items-center gap-2 bg-white/90 p-1.5 rounded-full border border-black/5 text-sm font-medium">
              <li>
                <Link
                  to="/shop"
                  className="inline-flex items-center px-5 py-2 rounded-full bg-[#141414] text-white transition-all duration-200"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  to="/new-in"
                  className="inline-flex items-center px-5 py-2 rounded-full text-[#141414] hover:bg-[#141414] hover:text-white transition-all duration-200"
                >
                  New in
                </Link>
              </li>
              <li>
                <Link
                  to="/collections"
                  className="inline-flex items-center gap-1 px-5 py-2 rounded-full text-[#141414] hover:bg-[#141414] hover:text-white transition-all duration-200"
                >
                  <span>Collections</span>
                  <ChevronDown className="w-4 h-4" />
                </Link>
              </li>
              <li>
                <Link
                  to="/journal"
                  className="inline-flex items-center px-5 py-2 rounded-full text-[#141414] hover:bg-[#141414] hover:text-white transition-all duration-200"
                >
                  Journal
                </Link>
              </li>
              <li>
                <Link
                  to="/sale"
                  className="inline-flex items-center px-5 py-2 rounded-full text-[#E04F3E] hover:bg-[#141414] hover:text-white transition-all duration-200"
                >
                  Sale
                </Link>
              </li>
            </ul>

            {/* Search & Action Icons */}
            <div className="flex items-center gap-2.5">
              <div className="hidden md:flex items-center bg-white border border-black/5 rounded-full px-4 py-2.5 w-64">
                <Search className="w-4 h-4 text-neutral-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="bg-transparent text-xs outline-none w-full placeholder:text-neutral-400"
                />
              </div>

              <button
                aria-label="Account"
                className="w-10 h-10 rounded-full bg-white border border-black/5 flex items-center justify-center hover:bg-[#141414] hover:text-white transition cursor-pointer"
              >
                <User className="w-4 h-4" />
              </button>

              <button
                aria-label="Wishlist"
                className="w-10 h-10 rounded-full bg-white border border-black/5 flex items-center justify-center hover:bg-[#141414] hover:text-white transition cursor-pointer"
              >
                <Heart className="w-4 h-4" />
              </button>

              <button
                aria-label="Shopping Bag"
                className="w-10 h-10 rounded-full bg-[#141414] text-white flex items-center justify-center hover:opacity-90 transition cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
              </button>
            </div>
          </Flex>
        </Container>
      </nav>
    </header>
  );
};

export default Header;