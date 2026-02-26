export default function RefundPolicyPage() {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Header */}
      <section className="bg-[#e9e4db] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-4xl tracking-[0.3em] font-serif text-center">
            REFUNDS & CANCELLATION POLICY
          </h1>
          <p className="text-center mt-4 text-gray-600">
            Applicable for all interfaces of PARINEETA
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-16 space-y-14">
        {/* About Custom Products */}
        <section>
          <h2 className="text-2xl font-serif font-semibold mb-4">
            About Custom-Made Products
          </h2>
          <p className="mb-4">
            PARINEETA specializes in custom-made, hand-designed, hand-crafted
            fashion items. Details of products and specifications are
            approximate values as they are custom fit measurements and may
            differ based on fabric quality and specifications.
          </p>
          <p>
            The outcome of each dress and garment is dependent on various
            factors including the skill of workers, clarity of communication,
            accuracy of measurements provided, and fabric quality
            specifications.
          </p>
        </section>

        {/* Refund Policy */}
        <section>
          <h2 className="text-2xl font-serif font-semibold mb-6">
            Refund Policy on Products & Services
          </h2>

          {/* No Refunds */}
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-md mb-6">
            <h3 className="font-semibold text-lg mb-2">
              No Refunds on Custom Orders
            </h3>
            <p>
              Since each garment ordered with PARINEETA is completely customized
              to measurement, style preferences, look and finish as opted by the
              customer, <strong>refunds will not be permitted on orders once placed.</strong> 
              Garments are made to stitched fit as per the desire and need of
              the customer, to the extent possible by PARINEETA.
            </p>
          </div>

          {/* Refunds Due to Issues */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-md mb-6">
            <h3 className="font-semibold text-lg mb-2">
              Refunds Due to PARINEETA Issues
            </h3>
            <p className="mb-3">
              Refunds, if any and due to issues found attributable to PARINEETA
              team after due clearance through our grievance redressal process,
              will ONLY be in the form of <strong>Gift Vouchers</strong>.
            </p>
            <ul className="list-disc ml-6 space-y-2">
              <li>Gift Vouchers issuance takes 7–10 working days from management approval</li>
              <li>Value limited to ₹2,500 OR actual cost of items (whichever is lower)</li>
              <li>Limit applies regardless of order value or material costs</li>
            </ul>
          </div>

          {/* No Cash Refund */}
          <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-md">
            <h3 className="font-semibold text-lg mb-2">
              No Cash or Online Refunds
            </h3>
            <p>
              <strong>No cash or online refunds will be issued at any time.</strong> 
              Only Gift Vouchers are provided for PARINEETA-attributable issues.
            </p>
          </div>
        </section>

        {/* Cancellation Policy */}
        <section>
          <h2 className="text-2xl font-serif font-semibold mb-4">
            Order Cancellation Policy
          </h2>
          <p className="mb-4">
            All orders placed by the customer can be cancelled EXCEPT for the
            following scenarios:
          </p>

          <div className="bg-gray-100 border rounded-md p-6">
            <h3 className="font-semibold text-lg mb-3 text-red-600">
              ❌ Cannot Cancel If:
            </h3>
            <ul className="list-disc ml-6 space-y-2">
              <li>Order has been placed with the fulfillment center for processing</li>
              <li>Fabric has been washed, ironed, cut, or stitched</li>
              <li>Work has already begun (stitching, cutting, designer work, etc.)</li>
              <li>In cases of ambiguity, PARINEETA reserves the right to decide on case-to-case basis</li>
            </ul>
          </div>
        </section>

        {/* Cancellation Refund Terms */}
        <section>
          <h2 className="text-2xl font-serif font-semibold mb-4">
            Cancellation Refund Terms
          </h2>
          <div className="bg-yellow-50 border border-yellow-300 rounded-md p-6">
            <p className="mb-4">
              For cancellations permitted as per the policy above, PARINEETA
              reserves the right to reimburse amounts pertaining to the advance
              amount collected till such time, EXCEPT for:
            </p>
            <ul className="list-disc ml-6 space-y-2">
              <li>Cost paid for fabrics</li>
              <li>Transport charges</li>
              <li>Logistics charges</li>
              <li>Other incidental charges expended to service the order</li>
            </ul>
          </div>
        </section>

        {/* Fabric Supplier Policy */}
        <section>
          <h2 className="text-2xl font-serif font-semibold mb-4">
            Fabric Supplier Return Policy
          </h2>
          <div className="bg-purple-50 border border-purple-200 rounded-md p-6">
            <p>
              PARINEETA will consider a refund only if the fabric supplier(s) on
              PARINEETA's platform has a fabric return policy AND the supplier
              accepts the return/refund as per their own policies.
            </p>
            <p className="mt-4 font-semibold">
              Important: If the fabric provider doesn't accept return or
              replacement, PARINEETA will not be able to make any refund or
              replacement at its own behest at any point in time.
            </p>
          </div>
        </section>

        {/* Grievance Process */}
        <section>
          <h2 className="text-2xl font-serif font-semibold mb-4">
            Grievance Redressal Process
          </h2>
          <div className="bg-gray-100 border rounded-md p-6">
            <p className="mb-4">
              For any queries related to your orders, our customer support team
              will:
            </p>
            <ol className="list-decimal ml-6 space-y-2">
              <li>Receive your grievance</li>
              <li>Conduct a process audit</li>
              <li>Have the audit team decide on the outcome</li>
              <li>Notify you of the decision</li>
            </ol>
          </div>
        </section>

        {/* Discounted Items */}
        <section>
          <h2 className="text-2xl font-serif font-semibold mb-4">
            Discounted Items – Non-Refundable
          </h2>
          <div className="bg-red-50 border border-red-200 rounded-md p-6">
            <p>
              <strong>Important:</strong> Any items or orders stitched at a
              discounted cost while applying a coupon code or discount code are
              <strong> NOT refundable under any circumstance.</strong>
            </p>
          </div>
        </section>

        {/* Product Variation */}
        <section>
          <h2 className="text-2xl font-serif font-semibold mb-4">
            Product Variation Notice
          </h2>
          <div className="bg-blue-50 border border-blue-200 rounded-md p-6">
            <p className="mb-4">
              Due to the online nature of custom-designed and custom-fit
              workflow, there may be variations in:
            </p>
            <ul className="list-disc ml-6 space-y-2">
              <li>Colors of fabrics and dyes</li>
              <li>Designs, prints, or embroideries</li>
              <li>Fabric texture and cloth stretch</li>
              <li>Shape or nature of fabric</li>
              <li>Thread and accessory variations</li>
            </ul>
            <p className="mt-4 italic text-gray-600">
              These variations occur due to fabric dyes, inherent fabric
              specifications, manual stitching differences, and digital
              photography/color settings. Customers agree to these natural
              variations.
            </p>
          </div>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-2xl font-serif font-semibold mb-4">
            Have Questions?
          </h2>
          <div className="bg-gray-100 rounded-md p-6">
            <p className="mb-4">
              For any queries regarding refunds, cancellations, or grievances:
            </p>
            <p><strong>Email:</strong> sasmita.sahoo@pareenita.com</p>
            <p><strong>Phone:</strong> +91 8249109055</p>
          </div>
        </section>
      </div>
    </div>
  );
}