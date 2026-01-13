import React from "react";

const Terms = () => (
  <div className="min-h-screen w-full bg-gray-50 p-4">
    <div className="max-w-7xl mx-auto p-8 bg-white rounded-lg shadow-lg">
      <div className="flex items-center mb-8 gap-6">
        <img src="/onlylogo.png" alt="GatiMitra Logo" className="h-28 w-54" />
        <h1 className="text-4xl font-extrabold text-gray-800">
          GatiMitra Rider/Delivery Partner Terms and Conditions
        </h1>
      </div>
      <p className="mb-2 font-semibold text-gray-700">Effective Date: [13-01-2026]</p>
      <p className="mb-6 text-gray-600 leading-relaxed">
        This Rider/Delivery Partner Agreement & Terms and Conditions ("Agreement") is entered into 
        between GatiMitra Technologies Private Limited ("GatiMitra" or the "Platform") and you, 
        the Rider/Delivery Partner ("Rider"). By accessing or using the GatiMitra Platform and 
        Rider Application, you agree to be bound by these terms.
      </p>

      <ol className="list-decimal pl-6 space-y-6">
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Definitions</strong>
          <div className="ml-4 space-y-1">
            <p><b>Active Duty:</b> The period when you are available to accept and perform Service Requests via the GatiMitra Rider App.</p>
            <p><b>Earnings:</b> Total compensation for completed Services, including Service Fees and Incentives.</p>
            <p><b>Service Request:</b> A customer's request for delivery or transport services through the Platform.</p>
          </div>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Eligibility & Onboarding</strong>
          <p className="ml-4">
            You must be at least 18 years old and legally competent. You are required to possess and maintain 
            at your own expense: a valid driving license, vehicle registration, third-party liability insurance, 
            and any other legally required permits. GatiMitra reserves the right to approve or reject your 
            application at its sole discretion.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Independent Contractor Relationship</strong>
          <p className="ml-4">
            You are an independent contractor. No employment, agency, or partnership relationship is created 
            between you and GatiMitra. You have complete control over your work schedule and may work with 
            other platforms. You are solely responsible for your own taxes and statutory compliances.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Scope of Services</strong>
          <p className="ml-4">
            You may provide one or more of the following services via the Platform: Food Delivery, Passenger 
            Ride Services, or Parcel Delivery.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Your Responsibilities</strong>
          <p className="ml-4">
            You agree to perform Services professionally, courteously, and safely. You must comply with all 
            traffic laws, maintain your vehicle at your own cost, and use any provided GatiMitra equipment 
            responsibly. You must personally perform the Services and not subcontract your obligations.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Platform Responsibilities</strong>
          <p className="ml-4">
            GatiMitra will provide access to the Rider Application to connect you with customers and merchants, 
            offer a transparent system to view your earnings and performance, and provide basic app-related support.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Earnings & Payouts</strong>
          <p className="ml-4">
            Your Earnings for each completed Service consist of a Service Fee, calculated based on a methodology 
            (e.g., base fare, distance, time) displayed in the app, which GatiMitra may change with notice. 
            GatiMitra may offer discretionary Incentives, terms for which will be communicated separately. 
            Earnings, net of any permissible deductions, will be settled to your registered bank account as per 
            the disclosed payout cycle (e.g., weekly). The Platform does not operate any internal wallet or 
            stored value system.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Taxes & Compliance</strong>
          <p className="ml-4">
            You are solely responsible for all taxes arising from your earnings. GatiMitra may deduct TDS or 
            other statutory amounts if mandated by law. You must comply with all applicable laws, including 
            the Motor Vehicles Act, 1988.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Cash Handling (if applicable)</strong>
          <p className="ml-4">
            For Cash on Delivery (COD) orders, you must collect the exact cash amount from the customer and 
            deposit it via GatiMitra's prescribed mechanism within the stipulated time. You are liable for any 
            loss or shortage until successful deposit.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Incentives & Promotions</strong>
          <p className="ml-4">
            Incentives or promotional schemes are offered at GatiMitra's sole discretion and may be modified, 
            cancelled, or withdrawn at any time without prior notice.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Service Quality & Ratings</strong>
          <p className="ml-4">
            Customers may rate their experience. Consistent low ratings or negative feedback may impact your 
            access to features or incentives and could lead to remedial training or suspension.
          </p>
        </li>
        
        {/* <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Safety, Insurance & Risk</strong>
          <p className="ml-4">
            You acknowledge that providing Services involves inherent risks (e.g., accidents, injury). You assume 
            all such risks. You are solely responsible for arranging adequate insurance for your vehicle, yourself, 
            and any third-party liabilities. GatiMitra does not provide any insurance coverage for you.
          </p>
        </li> */}
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Vehicle & Equipment</strong>
          <p className="ml-4">
            Your vehicle is owned, controlled, and maintained solely by you at your expense. GatiMitra is not 
            responsible for any breakdown, accident, or violation related to your vehicle.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Prohibited Conduct</strong>
          <p className="ml-4">
            You shall not engage in fraud, manipulate the Platform, consume intoxicants while on duty, harass 
            or discriminate against anyone, tamper with orders, or misuse GatiMitra's intellectual property.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Suspension & Termination</strong>
          <p className="ml-4">
            GatiMitra may suspend your access immediately for suspected fraud, safety violations, serious 
            complaints, or breach of this Agreement. GatiMitra may terminate this Agreement for cause. You may 
            terminate at any time with written notice. Upon termination, all legitimate outstanding earnings 
            will be paid in the next payout cycle, subject to withholdings for any liabilities.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Limitation of Liability</strong>
          <p className="ml-4">
            To the maximum extent permitted by law, GatiMitra shall not be liable for any indirect, incidental, 
            or consequential damages. Its aggregate liability to you for any claim is limited to the Service 
            Fee earned for the specific Service Request in question.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Your Indemnity</strong>
          <p className="ml-4">
            You agree to indemnify and hold harmless GatiMitra from any claims, losses, or expenses arising 
            from your breach of this Agreement, your misconduct, any accident or damage caused by you or your 
            vehicle, or your violation of any law.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Intellectual Property</strong>
          <p className="ml-4">
            All intellectual property rights in the GatiMitra Platform are owned by GatiMitra. You are granted 
            a limited, revocable license to use the Rider App and branding materials strictly for providing 
            Services under this Agreement.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Data & Privacy</strong>
          <p className="ml-4">
            GatiMitra's handling of your personal data is governed by its Privacy Policy. You consent to 
            GatiMitra using your location data during Active Duty to facilitate Services.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Governing Law & Disputes</strong>
          <p className="ml-4">
            This Agreement is governed by the laws of India. Any disputes shall be subject to the exclusive 
            jurisdiction of courts in [City, State], India.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Changes to Terms</strong>
          <p className="ml-4">
            GatiMitra may amend this Agreement. Material changes will be notified via the Rider App or email. 
            Your continued use after notification constitutes acceptance of the revised terms.
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Force Majeure</strong>
          <p className="ml-4">
            Neither party is liable for failure or delay in performance due to causes beyond its reasonable 
            control (e.g., acts of God, war, government actions, pandemics).
          </p>
        </li>
        
        <li className="text-gray-700">
          <strong className="block mb-2 text-lg">Entire Agreement</strong>
          <p className="ml-4">
            This document constitutes the entire agreement between us. If any provision is held invalid, 
            the rest remain in full effect.
          </p>
        </li>
      </ol>
    </div>
  </div>
);

export default Terms;