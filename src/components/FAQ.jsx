import React, { useState } from 'react';

const faqs = [
  {
    q: "How do I book a service?",
    a: "1. Browse services or search what you need 2. Click on service to see details & providers 3. Choose provider & time slot 4. Fill address & confirm booking. Done!"
  },
  {
    q: "Are providers verified?",
    a: "Yes! All providers undergo background checks, skill tests, and regular quality audits. 100% verified with 7-day service guarantee."
  },
  {
    q: "What payment methods are available?",
    a: "Cash on delivery, bKash, Nagad, Rocket, and all Visa/Mastercard. No advance payment required. Pay after satisfaction."
  },
  {
    q: "Is there a cancellation policy?",
    a: "Free cancellation up to 4 hours before appointment. After that, 50% charge applies. No show = full charge."
  },
  {
    q: "What if I'm not satisfied with the service?",
    a: "100% refund guarantee. Contact us within 24 hours and we'll send another provider or refund instantly."
  },
  {
    q: "Do I need to be home during service?",
    a: "Yes, for safety and security. Providers need access and your supervision. You can leave after initial inspection."
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-dark-100 font-display mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600">Have a question? We're here to help.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200">
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-white transition-colors"
              >
                <div>
                  <h3 className="font-semibold text-lg text-gray-900">{faq.q}</h3>
                </div>
                <div className={`transform transition-transform ${openIndex === index ? 'rotate-180' : ''}`}>
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 text-gray-700 leading-relaxed">
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">Still have questions? We're happy to help.</p>
          <a href="/contact" className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-lg">
            Contact Us
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

