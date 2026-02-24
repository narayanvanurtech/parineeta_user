"use client";

import React from "react";

const SectionCard = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="rounded-xl border bg-white border-gray-200 p-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">
        {title}
      </h2>
      <div className="text-gray-700 leading-7 text-[15px] space-y-4">
        {children}
      </div>
    </div>
  );
};

const InfoBox = ({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: "default" | "warning" | "danger" | "purple";
}) => {
  const styles = {
    default: "bg-gray-50 border-gray-200",
    warning: "bg-amber-50 border-amber-200",
    danger: "bg-red-50 border-red-200",
    purple: "bg-purple-50 border-purple-200",
  };

  return (
    <div className={`border rounded-lg p-6 ${styles[variant]}`}>
      <div className="text-gray-800 text-[15px] leading-7">
        {children}
      </div>
    </div>
  );
};

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f5f5f3]">
      {/* Hero Section */}
      <div className="bg-[#e9e7e1] border-b">
        <div className="max-w-5xl mx-auto px-6 py-14">
          <h1 className="text-4xl md:text-4xl font-serif tracking-[0.3em] text-gray-900">
            SHIPPING POLICIES
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            Applicable for all interfaces of PARINEETA
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 py-12 space-y-10">

        {/* About */}
        <section className="space-y-4">
          <h2 className="text-3xl font-semibold text-gray-900">
            About PARINEETA
          </h2>
          <p>
            PARINEETA is an online platform for servicing customers for their
            custom stitched costumes and fashionwear. This shipping policy is
            applicable for all interfaces of PARINEETA including Mobile
            Applications, Digital Mediums, Social Websites and Applications.
          </p>
          <p>
            The details of the products, services or product specifications
            mentioned on digital mediums are approximate values as they are
            custom fit measurements and may differ based on fabric quality
            and specifications.
          </p>
        </section>

        {/* Policy Acceptance */}
        <SectionCard title="Policy Acceptance & Terms">
          <InfoBox>
            By accessing, shopping and ordering on PARINEETA interfaces, you
            indicate your unconditional acceptance of these shipping policy
            terms. These terms may change from time to time due to operational
            or regulatory requirements.
          </InfoBox>

          <p>
            Use of the site is available only to persons who can legally enter
            into contracts under applicable laws. PARINEETA reserves the right
            to terminate access if users violate applicable legal policies.
          </p>

          <p>
            <span className="font-semibold">Jurisdiction:</span> All disputes
            related to PARINEETA interfaces will be under the jurisdiction of
            Bhubaneswar, Odisha, India.
          </p>
        </SectionCard>

        {/* Shipping Options */}
        <SectionCard title="Shipping Options & Logistics Partners">
          <p>
            We ship domestically through authorized Indian shipping providers
            and logistics partners.
          </p>

          <ul className="list-disc pl-6 space-y-2">
            <li>PARINEETA reserves the right to select the logistics provider</li>
            <li>All delivery and pickup costs will be notified in the price breakup</li>
            <li>Charges vary based on location, urgency, and order type</li>
            <li>Hyperlocal deliveries may be managed by partner or in-house staff</li>
          </ul>
        </SectionCard>

        {/* Order Processing */}
        <SectionCard title="Order Processing & Delivery Timeline">
          <p>
            Due to the personalized nature of fashion-related orders, delivery
            dates are mutually agreed upon by the customer and authorized
            PARINEETA team members.
          </p>

          <InfoBox variant="warning">
            <span className="font-semibold">Important:</span> While we strive to
            meet agreed timelines, delays may occur due to seasonal loads,
            manpower disruptions, or logistics issues. PARINEETA shall not be
            held responsible for such delays.
          </InfoBox>
        </SectionCard>

        {/* Delivery Hours */}
        <SectionCard title="Delivery Hours & Charges">
          <div className="space-y-4">
            <div className="bg-gray-50 border rounded-lg p-4">
              <h3 className="font-semibold">Working Hours</h3>
              <p>10:00 AM – 7:00 PM (Weekdays & Saturdays)</p>
            </div>

            <div className="bg-gray-50 border rounded-lg p-4">
              <h3 className="font-semibold">Pickup & Delivery Charges</h3>
              <p>
                Charges start from ₹99/- and vary based on weight, urgency,
                distance and shipment volume.
              </p>
            </div>

            <div className="bg-gray-50 border rounded-lg p-4">
              <h3 className="font-semibold">Shipping Charges Display</h3>
              <p>Shipping charges are applied at checkout.</p>
            </div>
          </div>
        </SectionCard>

        {/* COD */}
        <SectionCard title="Payment & Cash on Delivery Policy">
          <InfoBox variant="danger">
            PARINEETA does not provide Cash on Delivery (COD) options.
            COD may be extended only at the sole discretion of authorized
            PARINEETA team members.
          </InfoBox>
        </SectionCard>

        {/* Delivery Attempts */}
        <SectionCard title="Delivery Attempts & Failed Deliveries">
          <ul className="list-disc pl-6 space-y-2">
            <li>Next business day re-attempt between 10:00 AM – 7:00 PM</li>
            <li>Multiple attempts may be made</li>
            <li>Customers may contact support for assistance</li>
          </ul>
        </SectionCard>

        {/* Secure Delivery */}
        <SectionCard title="Secure Delivery Verification">
          <p>
            Deliveries are verified through authenticated OTP sent to your
            PARINEETA app and SMS.
          </p>

          <InfoBox variant="warning">
            OTP SMS delivery depends on telecom providers.
            PARINEETA is not responsible for SMS delivery failures.
          </InfoBox>
        </SectionCard>

        {/* Address Guidelines */}
        <SectionCard title="Delivery Address Guidelines">
          <InfoBox variant="danger">
            Address cannot be modified once the order is placed.
          </InfoBox>

          <p className="mt-4 font-semibold">Restricted Addresses</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Gated communities</li>
            <li>Office addresses</li>
            <li>Inaccessible locations</li>
          </ul>
        </SectionCard>

        {/* Repeat Shipment */}
        <SectionCard title="Repeat Shipment Charges">
          <InfoBox variant="danger">
            Repeat shipments due to inaccessible addresses will be additionally
            charged to the customer at PARINEETA's discretion.
          </InfoBox>
        </SectionCard>

        {/* Emergency */}
        <SectionCard title="Emergency & Special Deliveries">
          <p>
            Emergency deliveries or hand-carry services may incur additional
            charges to be borne by the customer.
          </p>
        </SectionCard>

        {/* International */}
        <SectionCard title="International Orders">
          <InfoBox variant="purple">
            <p>
              Your package may be subject to import duties and taxes when shipped internationally.
            </p>
            <p className="font-semibold mt-4">
              You are responsible for paying these fees.
            </p>
            <p className="mt-4">
              Please check with your local customs office before placing an order.
            </p>
          </InfoBox>
        </SectionCard>

        {/* Tracking */}
        <SectionCard title="Tracking Your Order">
          <p>
            Once dispatched, you will receive an email with tracking information.
            You can track your package on the carrier’s website.
          </p>
          <p>
            For queries, contact:{" "}
            <span className="font-semibold">support@parineeta.com</span>
          </p>
        </SectionCard>

        {/* Contact */}
        <SectionCard title="Contact Us">
          <p>If you have questions regarding shipping policies:</p>
          <div className="mt-4 space-y-2">
            <p><span className="font-semibold">Phone:</span> +91 9124725574</p>
            <p><span className="font-semibold">Email:</span> support@parineeta.com</p>
          </div>
        </SectionCard>

      </div>
    </div>
  );
}