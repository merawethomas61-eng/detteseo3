import React from 'react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const plans = [
    { name: 'Basic', price: '299', features: ['5 Søkeord', 'Ukentlig rapport', 'E-post support'] },
    { name: 'Pro', price: '799', features: ['20 Søkeord', 'Daglig rapport', 'AI SEO Analyse', 'Chat support'] },
    { name: 'Elite', price: '1499', features: ['Ubegrenset', 'Sanntidsdata', 'Personlig rådgiver', '24/7 support'] }
  ];

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">Velg din SEO-plan</h1>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div key={plan.name} className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <h2 className="text-2xl font-bold mb-4">{plan.name}</h2>
              <p className="text-4xl font-extrabold mb-6">{plan.price},- <span className="text-lg font-normal text-gray-500">/mnd</span></p>
              <ul className="mb-8 space-y-4">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center"><Check className="w-5 h-5 text-green-500 mr-2" /> {f}</li>
                ))}
              </ul>
              <Link to="/dashboard" className="block text-center bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
                Velg {plan.name}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;