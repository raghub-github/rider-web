'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function PrivacyPage() {
  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </div>
      <div className="min-h-screen w-full bg-gray-50 pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto p-6 md:p-8 bg-white rounded-lg shadow-lg">
          <div className="flex items-center mb-8 gap-6">
            <img src="/onlylogo.png" alt="GatiMitra Logo" className="h-20 w-auto" />
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800">
              Privacy Policy
            </h1>
          </div>
          <p className="mb-2 font-semibold text-gray-700">Effective Date: 13-02-2026</p>
          <p className="mb-6 text-gray-600 leading-relaxed">
            GatiMitra On-Demand Services Pvt. Ltd. (&quot;GatiMitra&quot;, &quot;we&quot;, &quot;us&quot;) is committed to protecting your privacy. This policy describes how we collect, use, store, and share your information when you use our website, apps, and services.
          </p>

          <ol className="list-decimal pl-6 space-y-6 text-gray-700">
            <li>
              <strong className="block mb-2 text-lg">Information we collect</strong>
              <p className="ml-4">
                We may collect: (a) information you provide (name, email, phone, address, payment details when you register or use our services); (b) device and usage data (IP address, browser type, pages visited); (c) location data when you use our apps or services; (d) communications and support history.
              </p>
            </li>
            <li>
              <strong className="block mb-2 text-lg">How we use your information</strong>
              <p className="ml-4">
                We use your information to provide, maintain, and improve our services; process orders and payments; send updates and offers (with your consent where required); ensure safety and security; comply with legal obligations; and for analytics and product development.
              </p>
            </li>
            <li>
              <strong className="block mb-2 text-lg">Sharing of information</strong>
              <p className="ml-4">
                We may share information with delivery partners, payment processors, and service providers necessary to operate our platform. We do not sell your personal data. We may disclose information if required by law or to protect our rights and safety.
              </p>
            </li>
            <li>
              <strong className="block mb-2 text-lg">Data security</strong>
              <p className="ml-4">
                We use industry-standard measures to protect your data, including encryption and secure storage. No method of transmission over the internet is 100% secure; we encourage you to use strong passwords and keep your account details confidential.
              </p>
            </li>
            <li>
              <strong className="block mb-2 text-lg">Your rights</strong>
              <p className="ml-4">
                Depending on applicable law, you may have the right to access, correct, delete, or port your data, and to withdraw consent or object to certain processing. Contact us at partnerhelp@gatimitra.com for requests. You may also manage cookie preferences as described in our Cookie Policy.
              </p>
            </li>
            <li>
              <strong className="block mb-2 text-lg">Updates</strong>
              <p className="ml-4">
                We may update this Privacy Policy from time to time. The &quot;Effective Date&quot; at the top will reflect the latest version. We will notify you of material changes via email or a notice on our services. Continued use after changes means you accept the updated policy.
              </p>
            </li>
          </ol>

          <p className="mt-8 text-gray-600">
            For more information, see our <Link href="/terms" className="text-orange-600 hover:underline font-medium">Terms and Conditions</Link>, <Link href="/cookies" className="text-orange-600 hover:underline font-medium">Cookie Policy</Link>, and <a href="/#contact" className="text-orange-600 hover:underline font-medium">Contact</a> section.
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}
