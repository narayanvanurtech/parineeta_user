"use client";
import React, { useState, ChangeEvent, FormEvent, useEffect } from "react";

import {
  Send,
  ShoppingBag,
  Heart,
  Star,
  ArrowLeft,
  Phone,
  MessageCircle,
  X,
} from "lucide-react";

import Image from "next/image";
import { useRouter } from "next/navigation";
import axios from "axios";
import { API_BASE_URL } from "@/components/ApiUrl";
import { toast } from "sonner";

interface FormData {
  fullname: string;
  email: string;
  subject: string;
  message: string;
}

export default function ZivaBoutique() {
  const [allSubject, setAllSubject] = useState([]);
  const [openSubjectForm, setOpenSubjectForm] = useState(false);
  const [newSubject, setNewSubject] = useState("");
  const [formData, setFormData] = useState<FormData>({
    fullname: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState<boolean>(false);
  const router = useRouter();
  const token = localStorage.getItem("token");

  // WhatsApp and Phone numbers - CORRECT FORMAT
  // For India: +91 (country code) then 10-digit number
  // WhatsApp: Remove all special characters and spaces, keep country code without +
  // Phone: Keep + for calls
  const whatsappNumber = "918249109055"; // No + sign, no spaces
  const phoneNumber = "+918249109055"; // With + sign, no spaces

  // WhatsApp message - you can customize this default message
  const defaultWhatsAppMessage =
    "Hello Ziva Boutique! I would like to know more about your products.";

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    async function fetchSubject() {
      const res = await axios.get(`${API_BASE_URL}/ziba/allSubject`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      setAllSubject(res.data.subjects);
    }
    fetchSubject();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (
      !formData.fullname ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      return;
    }

    try {
      setSubmitted(true); // loading state

      const res = await axios.post(`${API_BASE_URL}/ziba`, formData);

      console.log("Response:", res.data);

      toast.success(res.data.message || "Ziva Boutique Added Successfully !")
      // ✅ reset form AFTER success
      setTimeout(() => {
        setFormData({
          fullname: "",
          email: "",
          subject: "",
          message: "",
        });
        setSubmitted(false);
      }, 2000);
    } catch (error: any) {
      console.error("Submit Error:", error);

      setSubmitted(false);

      alert(
        error?.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    }
  };

  const handleBackClick = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  // WhatsApp function - opens WhatsApp with pre-filled message to client
  const handleWhatsAppClick = () => {
    // Format: https://wa.me/PHONE_NUMBER?text=URL_ENCODED_MESSAGE
    // For India: 918249109055 (91 is country code, 8249109055 is the number)
    const encodedMessage = encodeURIComponent(defaultWhatsAppMessage);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Test the URL
    console.log("WhatsApp URL:", whatsappUrl);

    window.open(whatsappUrl, "_blank");
  };

  // Phone function - initiates a call to client
  const handlePhoneClick = () => {
    // For calls: tel:+918093022501
    const callUrl = `tel:${phoneNumber}`;
    console.log("Call URL:", callUrl);
    window.location.href = callUrl;
  };

  const handleAddNewSubject = async () => {
    if (!newSubject.trim()) return;

    const res = await axios.post(
      `${API_BASE_URL}/ziba/addSubject`,
      { name: newSubject },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      },
    );

    const addedSubject = res.data.subject;
    // ⬆️ backend should return created subject object

    // ✅ update dropdown instantly
    setAllSubject((prev) => [...prev, addedSubject]);

    // ✅ auto-select new subject
    setFormData((prev) => ({
      ...prev,
      subject: addedSubject._id,
    }));

    setNewSubject("");
    setOpenSubjectForm(false);
  };

  console.log(formData);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white relative">
      {/* Floating Social Icons */}
      <div className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-50 flex flex-col gap-3">
        {/* WhatsApp Button */}
        <button
          onClick={handleWhatsAppClick}
          className="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-green-500 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
          aria-label="Chat on WhatsApp"
          title="Chat with us on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
          <div className="absolute right-full mr-3 hidden group-hover:flex items-center">
            <div className="relative bg-gray-800 text-white text-xs sm:text-sm px-2 py-1 rounded whitespace-nowrap">
              Message us on WhatsApp
              <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 rotate-45 w-2 h-2 bg-gray-800"></div>
            </div>
          </div>
        </button>

        {/* Phone Button */}
        <button
          onClick={handlePhoneClick}
          className="group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-blue-500 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
          aria-label="Call us"
          title="Call us directly"
        >
          <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          <div className="absolute right-full mr-3 hidden group-hover:flex items-center">
            <div className="relative bg-gray-800 text-white text-xs sm:text-sm px-2 py-1 rounded whitespace-nowrap">
              Call us directly
              <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 rotate-45 w-2 h-2 bg-gray-800"></div>
            </div>
          </div>
        </button>
      </div>

      {/* Banner Section */}
      <div className="relative h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden">
        {/* Back Arrow Button */}
        <button
          onClick={handleBackClick}
          className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 group"
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 group-hover:text-pink-600 transition-colors" />
          <span className="text-xs sm:text-sm font-medium text-gray-700 group-hover:text-pink-600 transition-colors hidden xs:inline">
            Back
          </span>
        </button>

        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/Images/ziva/boutique.main.banner.jpg"
            alt="Ziva Boutique Banner"
            fill
            style={{ objectFit: "cover" }}
            priority
            className="brightness-75"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
            }}
          />
        </div>

        {/* Content */}
        <div
  className="absolute inset-0 flex items-center justify-center 
             bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: "url('\Image (4).png')" }}

> 

          <div className="text-center  text-white z-10 px-4 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-center mb-3 sm:mb-4">
              <ShoppingBag className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 mr-0 sm:mr-3 mb-2 sm:mb-0 drop-shadow-lg" />
              <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold tracking-wide drop-shadow-lg text-center sm:text-left">
                Ziva Boutique
              </h1>
            </div>
            <p className="text-lg sm:text-xl md:text-2xl font-light tracking-widest drop-shadow-lg mb-3 sm:mb-4">
              Where Style Meets Elegance
            </p>
            <div className="flex items-center justify-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 fill-yellow-400 text-yellow-400 drop-shadow-lg"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-6xl mx-auto px-3 xs:px-4 sm:px-6 py-8 sm:py-12 md:py-16">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
            About Ziva Boutique
          </h2>
          <div className="w-16 sm:w-20 md:w-90 h-[1.5px] bg-[#6B0B00] mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center mb-12 sm:mb-16">
          <div className="space-y-4 sm:space-y-6 order-2 lg:order-1">
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              Welcome to{" "}
              <span className="font-semibold text-[#AB8D22]">
                Ziva Boutique
              </span>
              , your ultimate destination for contemporary fashion and timeless
              elegance. Since our inception, we have been dedicated to bringing
              you the finest collection of clothing, accessories, and lifestyle
              products that celebrate your unique style.
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              At Ziva Boutique, we believe that fashion is more than just
              clothing – it&apos;s a form of self-expression. Our carefully
              curated collections feature both trending pieces and classic
              staples, ensuring you always find something that resonates with
              your personal aesthetic.
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              We pride ourselves on quality, affordability, and exceptional
              customer service. Every piece in our collection is handpicked to
              ensure it meets our high standards of craftsmanship and style.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 order-1 lg:order-2">
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 p-4 sm:p-6 rounded-lg text-center">
              <Heart className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-[#6B0B00] mx-auto mb-2 sm:mb-3" />
              <h3 className="font-bold text-base sm:text-lg md:text-xl text-gray-800 mb-1 sm:mb-2">
                Premium Quality
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Handpicked collections
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-indigo-100 p-4 sm:p-6 rounded-lg text-center">
              <ShoppingBag className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-[#AB8D22] mx-auto mb-2 sm:mb-3" />
              <h3 className="font-bold text-base sm:text-lg md:text-xl text-gray-800 mb-1 sm:mb-2">
                Latest Trends
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Always in fashion
              </p>
            </div>
            <div className="bg-gradient-to-br from-indigo-100 to-blue-100 p-4 sm:p-6 rounded-lg text-center">
              <Star className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-indigo-600 mx-auto mb-2 sm:mb-3" />
              <h3 className="font-bold text-base sm:text-lg md:text-xl text-gray-800 mb-1 sm:mb-2">
                5-Star Service
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Customer satisfaction
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-pink-100 p-4 sm:p-6 rounded-lg text-center">
              <Send className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-blue-600 mx-auto mb-2 sm:mb-3" />
              <h3 className="font-bold text-base sm:text-lg md:text-xl text-gray-800 mb-1 sm:mb-2">
                Fast Shipping
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">Quick delivery</p>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-2xl p-4 sm:p-6 md:p-8 lg:p-12 border border-pink-100">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 sm:mb-4">
              Get In Touch
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Have questions or feedback? We&apos;d love to hear from you!
            </p>
          </div>

          {submitted ? (
            <div className="text-center py-8 sm:py-12">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <svg
                  className="w-8 h-8 sm:w-10 sm:h-10 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                Message Sent Successfully!
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Thank you for contacting us. We will get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="fullname"
                    name="fullname"
                    value={formData.fullname}
                    onChange={handleChange}
                    className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition text-sm sm:text-base"
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition text-sm sm:text-base"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base"
                >
                  Subject
                </label>
                <select
                  className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition text-sm sm:text-base"
                  name="subject"
                  value={formData.subject}
                  onChange={(e) => {
                    if (e.target.value === "other") {
                      setOpenSubjectForm(true);
                    } else {
                      setFormData((prev) => ({
                        ...prev,
                        subject: e.target.value, // ObjectId ✅
                      }));
                    }
                  }}
                  required
                >
                  <option value="" disabled>
                    Select a subject
                  </option>

                  {allSubject.map((item: any) => (
                    <option key={item._id} value={item._id}>
                      {item.name}
                    </option>
                  ))}

                  <option value="other">➕ Add New Subject</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition resize-none text-sm sm:text-base"
                  placeholder="Tell us what's on your mind..."
                  required
                ></textarea>
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="text-[#fff] inline-flex items-center px-6 py-3 sm:px-8 sm:py-4 bg-[#6B0B00] transform hover:scale-105 transition duration-200 shadow-lg text-sm sm:text-base"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-[#fff]" />
                  Send Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
      {openSubjectForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg w-[90%] max-w-md p-6 relative">
            <button
              onClick={() => setOpenSubjectForm(false)}
              className="absolute right-4 top-4"
            >
              <X />
            </button>

            <h3 className="text-xl font-semibold mb-4">Add New Subject</h3>

            <input
              type="text"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              placeholder="Subject name"
              className="w-full px-4 py-3 border rounded mb-4 focus:ring-2 focus:ring-red-500 outline-none"
            />

            <button
              onClick={handleAddNewSubject}
              className="w-full bg-[#afff38] text-white py-3 rounded hover:opacity-90"
            >
              Add Subject
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
