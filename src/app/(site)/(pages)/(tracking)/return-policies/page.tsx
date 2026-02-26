"use client";


interface CardProps{
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = "" }) => {
  return (
    <div className={`rounded-xl border p-6 md:p-8 ${className}`}>
      {children}
    </div>
  );
};

export default function ReplacementPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f6f4ef]">

      {/* Hero Section */}
      <div className="bg-[#e8e4dc] border-b">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h1 className="text-4xl md:text-4xl font-serif tracking-[0.3em] text-[#1f2a37]">
            REPLACEMENT & ALTERATIONS POLICY
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            Learn about our replacement and alteration services
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 py-14 space-y-14">

        {/* About Products */}
        <section className="space-y-6">
          <h2 className="text-3xl font-serif text-[#1f2a37]">
            About Our Products
          </h2>

          <p className="text-gray-700 leading-8">
            Products and services at PARINEETA are designer styled,
            handcrafted and curated from various parts of India and
            around the world. Due to the intricate nature of
            custom-designed and custom-fit workflow, there may be
            variations in colours, fabrics, dyes, prints or embroideries.
          </p>

          <p className="text-gray-700 leading-8">
            Customers agree to variations in color, texture, fabric
            stretch, threads and accessories due to the online nature
            of transactions, digital photography, and inherent fabric
            specifications.
          </p>
        </section>

        {/* Replacement Policy */}
        <section className="space-y-8">
          <h2 className="text-3xl font-serif text-[#1f2a37]">
            Replacement Policy
          </h2>

          <Card className="bg-blue-50 border-blue-200">
            <h3 className="text-xl font-semibold mb-3">
              Misplaced Fabric or Garment
            </h3>
            <p className="text-gray-700 leading-7">
              If PARINEETA misplaces any fabric or garment, liability
              is limited to replacement of the monetary value of the
              fabric or similar replacement, subject to proof of purchase.
            </p>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <h3 className="text-xl font-semibold mb-3">
              Design or Fitting Dissatisfaction
            </h3>
            <p className="text-gray-700 leading-7">
              If you are not satisfied with the garment's design or
              fitting, liability is limited up to INR ₹3,000/- or refund
              of stitching charges component, whichever is higher.
            </p>
            <p className="text-sm italic mt-4 text-gray-600">
              Note: If fabric cost is included in refund, the garment
              will be retained as PARINEETA property for audit purposes.
            </p>
          </Card>
        </section>

        {/* Free Alterations */}
        <section className="space-y-8">
          <h2 className="text-3xl font-serif text-[#1f2a37]">
            Free Alterations
          </h2>

          <Card className="bg-green-50 border-green-200">
            <h3 className="text-xl font-semibold mb-4">
              Size Alterations at Our Centre
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li>✓ Free size/measurement changes if required cloth is available</li>
              <li>✓ Available only when customer visits centre in person</li>
              <li>✓ Limited to size changes only — NOT style changes</li>
            </ul>
          </Card>

          <Card className="bg-yellow-50 border-yellow-200">
            <p className="text-gray-800">
              <span className="font-semibold">Important:</span> Style changes
              (e.g., converting sleeves) are NOT considered alterations
              and are not covered.
            </p>
          </Card>
        </section>

        {/* Paid Alterations */}
        <section className="space-y-8">
          <h2 className="text-3xl font-serif text-[#1f2a37]">
            Paid Alterations
          </h2>

          <Card className="bg-gray-50 border-gray-200">
            <h3 className="text-xl font-semibold mb-3">
              Outstation Orders (Beyond 7 Days)
            </h3>
            <p className="text-gray-700">
              For outstation orders where pickup & delivery is not provided,
              alterations beyond 7 days from delivery require customer to
              bear shipping costs to nearest PARINEETA centre.
            </p>
          </Card>

          <Card className="bg-gray-50 border-gray-200">
            <h3 className="text-xl font-semibold mb-3">
              Pickup & Delivery Service Areas
            </h3>
            <p className="text-gray-700">
              Pickup & delivery beyond 7-day timeline may be charged extra
              as per management policy.
            </p>
          </Card>
        </section>

        {/* Customer Responsibility */}
        <section className="space-y-8">
          <h2 className="text-3xl font-serif text-[#1f2a37]">
            Customer Responsibility
          </h2>

          <Card className="bg-purple-50 border-purple-200">
            <p className="text-gray-700 leading-7">
              Customers confirm that measurements submitted are accurate.
              PARINEETA is not responsible for errors made by customers
              while submitting measurements.
            </p>
          </Card>
        </section>

        {/* Discount Policy */}
        <section className="space-y-8">
          <h2 className="text-3xl font-serif text-[#1f2a37]">
            Discounted Items Policy
          </h2>

          <Card className="bg-red-50 border-red-200">
            <p className="text-gray-800">
              <span className="font-semibold">Important:</span> Items stitched
              at discounted cost using coupon/discount code are not refundable
              under any circumstance.
            </p>
          </Card>
        </section>

        {/* Quality Assurance */}
        <section className="space-y-6">
          <h2 className="text-3xl font-serif text-[#1f2a37]">
            Quality Assurance
          </h2>

          <ul className="list-disc pl-6 space-y-3 text-gray-700 leading-7">
            <li>Skill of workers</li>
            <li>Clarity of communication</li>
            <li>Details conveyed digitally</li>
            <li>Accuracy of measurements</li>
            <li>Fabric quality and specifications</li>
          </ul>
        </section>

        {/* Need Assistance */}
        <section>
          <Card className="bg-gray-100 border-gray-200">
            <h2 className="text-2xl font-serif mb-4">
              Need Assistance?
            </h2>

            <p className="text-gray-700 mb-4">
              For any queries regarding replacement and alterations:
            </p>

            <div className="space-y-2 text-gray-800">
              <p><span className="font-semibold">Email:</span> sasmita.sahoo@pareenita.com</p>
              <p><span className="font-semibold">Phone:</span> +91 8249109055</p>
            </div>
          </Card>
        </section>

      </div>
    </div>
  );
}