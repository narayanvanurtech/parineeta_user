"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How do I place an order?",
    answer:
      "To place an order, browse our collection, select your preferred item, customize it as per your needs, and proceed to checkout. You can create an account or continue as a guest. Fill in your measurements and delivery address, choose your payment method, and complete the purchase.",
  },
  { question: "What are the available payment methods?", answer: "We accept UPI, Debit/Credit Cards, Net Banking and other secure payment options." },
  { question: "How long does delivery take?", answer: "Delivery timelines depend on customization and location. Standard delivery takes 5–10 business days." },
  { question: "Can I modify my order after placing it?", answer: "Yes, you can modify your order within 24 hours of placing it by contacting support." },
  { question: "What is your cancellation policy?", answer: "Orders can be cancelled within 24 hours. Customized items cannot be cancelled once production begins." },
  { question: "How do I initiate a return?", answer: "Contact our support team with your order ID to initiate a return request." },
  { question: "What is your refund policy?", answer: "Refunds are processed within 5–7 business days after approval." },
  { question: "Can I get alterations done at your centres?", answer: "Yes, both free and paid alteration services are available." },
  { question: "What if I receive a damaged or defective item?", answer: "Please contact us within 48 hours with photos for quick resolution." },
  { question: "How accurate are the product images?", answer: "We try our best to ensure accurate representation. Slight color variations may occur." },
  { question: "Do you provide international shipping?", answer: "Yes, international shipping is available at additional charges." },
  { question: "How can I track my order?", answer: "Tracking details will be shared via email/SMS once your order is shipped." },
  { question: "What if my measurements are incorrect?", answer: "Please double-check measurements before placing an order. Parineeta is not responsible for incorrect measurements." },
  { question: "Can I use a discount code with my order?", answer: "Yes, you can apply a valid discount code at checkout." },
  { question: "How do I contact customer support?", answer: "You can contact us via email or phone during working hours." },
];

export default function SupportPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-gray-50 text-gray-800">

      {/* Header */}
      <section className="bg-[#eae6df] py-16 text-center">
        <h1 className="text-4xl font-semibold tracking-widest">
          CUSTOMER SUPPORT
        </h1>
        <p className="mt-4 text-gray-600">
          We're here to help you with any questions or concerns
        </p>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-12 space-y-16">

        {/* Get in Touch */}
        <section>
          <h2 className="text-2xl font-semibold mb-8">Get in Touch</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <Card title="Email Support">
              <p>For detailed inquiries and documentation</p>
              <p className="font-semibold mt-3">sasmita.sahoo@pareenita.com</p>
              <p className="text-sm text-gray-500">24/7 Response</p>
            </Card>

            <Card title="Phone Support">
              <p>Speak with our customer care team</p>
              <p className="font-semibold mt-3">+91 8249109055</p>
              <p className="text-sm text-gray-500">10:00 AM - 7:00 PM IST</p>
            </Card>

            <Card title="Working Hours">
              <p>Monday to Saturday</p>
              <p className="font-semibold mt-3">Closed on Sundays</p>
              <p className="text-sm text-gray-500">10:00 AM - 7:00 PM IST</p>
            </Card>

            <Card title="Physical Centre">
              <p>Visit our showroom in Bhubaneswar</p>
              <p className="font-semibold mt-3">
                <ul>
  <li>
    <strong>PAREENITA – Master Canteen</strong><br />
    108C, Lalchand Market Complex,<br />
    In front of Veenit Hotel,<br />
    Master Canteen, Bhubaneswar
  </li>

  <li>
    <strong>PAREENITA – DN Regalia Mall</strong><br />
    1st Floor, In front of Food Court,<br />
    DN Regalia Mall, Patrapada,<br />
    Bhubaneswar
  </li>

  <li>
    <strong>ZIVAA-1 – DN Oxy Park</strong><br />
    Ground Floor,<br />
    DN Oxy Park Commercial Complex,<br />
    Dumduma, Bhubaneswar
  </li>

  <li>
    <strong>ZIVAA-1 – Subham Market Complex</strong><br />
    1st Floor,<br />
    Subham Market Complex,<br />
    Near Ram Mandir,<br />
    Bhubaneswar
  </li>
</ul>
              </p>
              <p className="text-sm text-gray-500">10:00 AM - 7:00 PM IST</p>
            </Card>
          </div>
        </section>

        {/* Quick Links */}
        {/* <section>
          <h2 className="text-2xl font-semibold mb-8">Quick Links</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <Card title="Shipping Policies">
              Learn about delivery options and charges
            </Card>
            <Card title="Alterations">
              Free and paid alteration options
            </Card>
            <Card title="Refunds & Cancellation">
              Understand our refund and cancellation terms
            </Card>
          </div>
        </section> */}

        {/* FAQ */}
        {/* <section>
          <h2 className="text-2xl font-semibold mb-8">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border rounded-lg"
              >
                <button
                  className="w-full text-left px-6 py-4 font-medium flex justify-between items-center"
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                >
                  {faq.question}
                  <span>{openIndex === index ? "−" : "+"}</span>
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-4 text-gray-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section> */}

        {/* Feedback */}
        {/* <section className="bg-white p-8 rounded-xl border">
          <h2 className="text-2xl font-semibold mb-4">
            We'd Love Your Feedback
          </h2>
          <p className="text-gray-600 mb-4">
            Your experience matters to us. If you have suggestions for
            improvement or feedback about our products and services,
            please share it with us.
          </p>
          <p><strong>Email:</strong> feedback@parineeta.in</p>
          <p><strong>Phone:</strong>+91 8249109055</p>
          <p className="mt-4 text-sm text-gray-500">
            All feedback is reviewed by our management team and helps
            us serve you better.
          </p>
        </section> */}

        {/* Important Info */}
        {/* <section>
          <h2 className="text-2xl font-semibold mb-8">
            Important Information
          </h2>

          <div className="space-y-4">
            <InfoCard title="Measurement Accuracy">
              Accurate measurements are crucial for custom-fit garments.
              Please measure carefully and double-check before submitting
              your order. Parineeta is not responsible for fit issues due
              to incorrect measurements.
            </InfoCard>

            <InfoCard title="Working Hours">
              Our customer support and delivery services operate from
              10:00 AM to 7:00 PM IST, Monday to Saturday. We're closed
              on Sundays.
            </InfoCard>

            <InfoCard title="Data Security">
              Never share sensitive information like bank details via
              phone or email unsolicited. Our support team will only
              request your Order ID and email address.
            </InfoCard>
          </div>
        </section> */}

      </div>
    </div>
  );
}

/* Reusable Card */
function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white p-6 rounded-xl border hover:shadow-md transition">
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <div className="text-gray-600">{children}</div>
    </div>
  );
}

/* Info Card */
function InfoCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white p-6 rounded-xl border">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{children}</p>
    </div>
  );
}