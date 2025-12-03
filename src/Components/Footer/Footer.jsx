import { FaTwitter, FaInstagram, FaFacebook } from "react-icons/fa";
import logo from "../../assets/logo.jpg";
import { Link } from "react-router";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", to: "/" },
    { name: "Winter Care Tips", to: "/tips" },
    { name: "About Us", to: "/about-us" },
    { name: "Contact Us", to: "/contact" },
  ];

  return (
    <footer className="bg-[#271300] text-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16 mb-12 justify-items-center">
          {/* Brand & Description */}
          <div className="space-y-6 flex-1">
            <Link
              to="/"
              className="flex items-center gap-3 text-2xl font-semibold text-[#f2701f] transition-colors duration-300"
            >
              <img
                src={logo}
                alt="WarmPaws Logo"
                className="w-10 h-10 rounded-full object-cover"
              />
              WarmPaws
            </Link>
            <p className="text-[#ffffffb3] leading-relaxed text-sm lg:text-base">
              Our winter pet care website is dedicated to helping pet owners
              keep their furry friends safe, healthy, and comfortable during the
              colder months.
            </p>
          </div>

          <div className="flex gap-20 lg:col-span-2">
            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-semibold text-[#cacac3] mb-6">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-[#ffffffcc] hover:text-[#fee2d1] hover:translate-x-1 transition-all duration-300 block text-sm lg:text-base"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Privacy Policy */}
            <div>
              <h3 className="text-xl font-semibold text-[#cacac3] mb-6">
                Privacy Policy
              </h3>
              <ul className="space-y-3">
                {[
                  "Information that we collect",
                  "Your privacy controls",
                  "About this policy",
                  "Updates",
                ].map((item) => (
                  <Link
                    key={item}
                    to="/privacy"
                    className="block text-[#ffffffcc] hover:text-[#fee2d1] hover:translate-x-1 transition-all duration-300 text-sm lg:text-base"
                  >
                    {item}
                  </Link>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Links */}
          <div className="">
            <h3 className="text-xl font-semibold text-[#cacac3] mb-6">
              Follow Us
            </h3>
            <div className="flex gap-6">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ffffffcc] hover:text-[#1DA1F2] hover:scale-110 transition-all duration-300"
                aria-label="Twitter"
              >
                <FaXTwitter size={28} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ffffffcc] hover:text-[#E4405F] hover:scale-110 transition-all duration-300"
                aria-label="Instagram"
              >
                <FaInstagram size={28} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ffffffcc] hover:text-[#1877F2] hover:scale-110 transition-all duration-300"
                aria-label="Facebook"
              >
                <FaFacebook size={28} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#ffffff1a] pt-8 text-center">
          <p className="text-[#a6abafa3] text-sm">
            © {currentYear} WarmPaws. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
