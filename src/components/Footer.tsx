"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Phone, MapPin } from "lucide-react";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaEnvelope,
  FaPinterest,
  FaYoutube,
  FaLinkedin,
  FaTiktok,
} from "react-icons/fa";

export default function PareenitaFooter() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    if (email) {
      console.log("Email submitted:", email);
      setEmail("");
    }
  };

  // Navigation handlers
  const navigateTo = (path: string) => {
    router.push(path);
  };

  return (
    <footer className="text-white" style={{ backgroundColor: "#400700" }}>
      {/* Logo and Description */}
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-5 lg:px-8 py-3 xs:py-4 text-center">
        <div className="inline-block mb-2 xs:mb-3">
          {/* Logo Section */}
          <div className="mb-2 xs:mb-3">
            <img
              src="/Images/logo/bgremove.png"
              alt="Pareenita Logo"
              className="h-24 xs:h-28 sm:h-32 md:h-36 lg:h-40 w-auto mx-auto mb-1 xs:mb-2"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = "none";
                const fallback = target.nextElementSibling;
                if (fallback) {
                  fallback.classList.remove("hidden");
                }
              }}
            />
            {/* Fallback logo in case image doesn't load */}
            <div className="hidden">
              <div className="w-16 h-16 xs:w-18 xs:h-18 sm:w-20 sm:h-20 mx-auto mb-1 xs:mb-2 bg-white/10 backdrop-blur rounded-full flex items-center justify-center border-4 border-white/20">
                <span className="text-2xl xs:text-3xl font-serif italic text-white">
                  P
                </span>
              </div>
              <h2 className="text-xl xs:text-2xl font-serif tracking-wider text-white">
                PAREENITA
              </h2>
            </div>
          </div>
        </div>
        <p className="max-w-xs xs:max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl mx-auto text-white/80 text-[10px] xs:text-xs sm:text-sm leading-relaxed mb-1 xs:mb-2 px-2">
          At Pareenita, we believe shopping should be seamless and stress-free.
          We offer carefully selected products, secure checkout, fast delivery,
          and dedicated customer support—ensuring you enjoy a premium online
          shopping experience every time.
        </p>
      </div>

      {/* Contact Info */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 border-t border-white/10">
  <div className="flex justify-end">
    <div className="flex items-center gap-3 sm:gap-4">

      {/* WhatsApp */}
      <button
        onClick={() => window.open("https://wa.me/918249109055", "_blank")}
        className="group w-9 h-9 sm:w-10 cursor-pointer sm:h-10 rounded-full bg-green-500 flex items-center justify-center transition-all duration-300 hover:bg-green-600 hover:scale-110 hover:shadow-lg"
        aria-label="WhatsApp"
      >
        <FaWhatsapp className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
      </button>

      {/* Instagram */}
      <button
        onClick={() =>
          window.open(
            "https://www.instagram.com/pareenitabbsr?igsh=djBybHZvc21qYXY0",
            "_blank"
          )
        }
        className="group w-9 h-9 sm:w-10 cursor-pointer sm:h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center transition-all duration-300 hover:from-purple-600 hover:to-pink-600 hover:scale-110 hover:shadow-lg"
        aria-label="Instagram"
      >
        <FaInstagram className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
      </button>

      {/* Facebook */}
      <button
        onClick={() => window.open("https://facebook.com", "_blank")}
        className="group w-9 h-9 sm:w-10 cursor-pointer sm:h-10 rounded-full bg-blue-600 flex items-center justify-center transition-all duration-300 hover:bg-blue-700 hover:scale-110 hover:shadow-lg"
        aria-label="Facebook"
      >
        <FaFacebook className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
      </button>

      {/* Twitter/X */}
      <button
        onClick={() => window.open("https://twitter.com", "_blank")}
        className="group w-9 h-9 sm:w-10 cursor-pointer sm:h-10 rounded-full bg-black flex items-center justify-center transition-all duration-300 hover:bg-gray-800 hover:scale-110 hover:shadow-lg"
        aria-label="Twitter/X"
      >
        <FaTwitter className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
      </button>

      {/* Email */}
      <button
        onClick={() =>
          window.open("mailto:sasmita.sahoo@pareenita.com")
        }
        className="group w-9 h-9 sm:w-10 cursor-pointer sm:h-10 rounded-full bg-red-500 flex items-center justify-center transition-all duration-300 hover:bg-red-600 hover:scale-110 hover:shadow-lg"
        aria-label="Email"
      >
        <FaEnvelope className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
      </button>

    </div>
  </div>
</div>

      {/* Links Section */}
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-5 lg:px-8 py-3 xs:py-4 border-t border-white/10">
        <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4">
          {/* Shop By Category */}
          <div>
            <h3 className="font-semibold mb-1 xs:mb-2 text-xs xs:text-sm">
              Shop By Category
            </h3>
            <ul className="space-y-0.5 xs:space-y-1 text-white/80">
              <li>
                <button
                  onClick={() => navigateTo("/saree/saree-section")}
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Sarees
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("/kurtis")}
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Kurtis
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("/lehenga")}
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Lehengas
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("/jewellery")}
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Jewellery
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("/handbags")}
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Handbags
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          {/* <div>
            <h3 className="font-semibold mb-1 xs:mb-2 text-xs xs:text-sm">Services</h3>
            <ul className="space-y-0.5 xs:space-y-1 text-white/80">
              <li>
                <button 
                  onClick={() => navigateTo('/services/size-guide-fit-help')} 
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Size Guide & Fit Help
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('/services/track-your-order')} 
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Track Your Order
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('/services/returns-exchanges')} 
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Returns & Exchanges
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('/services/bulk-corporate-orders')} 
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Bulk/Corporate Orders
                </button>
              </li>
            </ul>
          </div> */}

          {/* Tracking Polices */}
          <div>
            <h3 className="font-semibold mb-1 xs:mb-2 text-xs xs:text-sm">
              Order Tracking
            </h3>
            <ul className="space-y-0.5 xs:space-y-1 text-white/80">
              <li>
                <button
                  onClick={() => navigateTo("/shipping-policies")}
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Shipping Policies
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("/return-policies")}
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Return Polices
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("/refund-policies")}
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Refund Policies
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo("/support")}
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  support
                </button>
              </li>
            </ul>
          </div>
          {/* Zivaa Boutique */}
          {/* <div>
            <h3 className="font-semibold mb-1 xs:mb-2 text-xs xs:text-sm">Zivaa Boutique</h3>
            <ul className="space-y-0.5 xs:space-y-1 text-white/80">
              <li>
                <button 
                  onClick={() => navigateTo('/boutique/custom-tailoring')} 
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Custom Tailoring
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('/boutique/personal-styling')} 
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Personal Styling
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('/boutique/virtual-consultations')} 
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Virtual Consultations
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('/boutique/bridal-services')} 
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Bridal Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('/stories-interviews')} 
                  className="hover:text-white transition-colors text-[10px] xs:text-xs cursor-pointer text-left w-full py-0.5"
                >
                  Blog
                </button>
              </li>
            </ul>
          </div> */}

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-1 xs:mb-2 text-xs xs:text-sm">
              Contact Us
            </h3>
            <ul className="space-y-0.5 xs:space-y-1 text-white/80">
              <li>
                <div className="flex items-start xs:items-center gap-2">
                  <div className="w-5 h-5 xs:w-6 xs:h-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5 xs:mt-0">
                    <Mail className="w-2.5 h-2.5 xs:w-3 xs:h-3" />
                  </div>
                  <div>
                    <p className="text-[10px] xs:text-xs text-white/60 mb-0.5">
                      Mail
                    </p>
                    <p className="font-medium text-[10px] xs:text-xs leading-tight">
                      sasmita.sahoo@pareenita.com
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-start xs:items-center gap-2">
                  <div className="w-5 h-5 xs:w-6 xs:h-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5 xs:mt-0">
                    <Phone className="w-2.5 h-2.5 xs:w-3 xs:h-3" />
                  </div>
                  <div>
                    <p className="text-[10px] xs:text-xs text-white/60 mb-0.5">
                      Phone
                    </p>
                    <p className="font-medium text-[10px] xs:text-xs leading-tight">
                      +91 8249109055
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex items-start xs:items-center gap-2 lg:col-span-1 xs:col-span-2">
                  <div className="w-5 h-5 xs:w-6 xs:h-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5 xs:mt-0">
                    <MapPin className="w-2.5 h-2.5 xs:w-3 xs:h-3" />
                  </div>
                  <div>
                    <p className="text-[10px] xs:text-xs text-white/60 mb-0.5">
                      Address
                    </p>
                    <p className="font-medium text-[10px] xs:text-xs leading-tight">
                      <div className="flex flex-col gap-2">
                        <div>
                          1. PAREENITA 108C, Lalchand Market Complex, Infront of
                          Veenit Hotel, Master Canteen, Bhubaneswar.
                        </div>
                        <div>
                          2. PAREENITA 1st Floor, Infront of Food Court, DN
                          Regalia Mall, Patrapada, Bhubaneswar
                        </div>
                        <div>3. ZIVAA-1</div>
                        i. Ground Floor, DN Oxy Park Commercial Complex,
                        Dumduma, Bhubaneswar. ii. 1 st Floor, Subham Market
                        Complex, Near Ram Mandir, Bhubaneswar
                      </div>
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-5 lg:px-8 py-2">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-[10px] xs:text-xs">
            <div className="flex flex-wrap justify-center md:justify-start gap-1 xs:gap-2 text-white/60"></div>
            <div className="text-white/60 text-center md:text-right text-[10px] xs:text-xs mt-1 md:mt-0">
              © 2025 Pareenita. All rights reserved. | Designed by{" "}
              <span className="text-red-500">❤</span> Vanur Tech Media ({" "}
              <a
                className="cursor-pointer text-blue-500"
                href="https://www.vanurmedia.com/"
              >
                https://www.vanurmedia.com/
              </a>{" "}
              )
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
