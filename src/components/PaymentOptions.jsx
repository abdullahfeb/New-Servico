import React, { useState } from 'react';

const PaymentOptions = ({ onSelect }) => {
  const [selected, setSelected] = useState('cash');

  const options = [
    { id: 'cash', title: 'Cash on Delivery', icon: '💰', desc: 'Pay service provider directly' },
    { id: 'bkash', title: 'bKash', icon: '💳', desc: '019XXXXXXXX | Servico Limited' },
    { id: 'rocket', title: 'Rocket', icon: '🚀', desc: '017XXXXXXXX | Servico Limited' },
    { id: 'nagad', title: 'Nagad', icon: '📱', desc: '019XXXXXXXX | Servico Limited' },
    { id: 'card', title: 'Bank Card', icon: '🏦', desc: 'Visa, Master, Local Cards' }
  ];

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-4">
        Payment Method
      </label>
      <div className="space-y-3">
        {options.map((option) => (
          <label key={option.id} className="flex items-center p-4 border border-gray-200 rounded-xl hover:border-emerald-300 cursor-pointer transition-all group">
            <input
              type="radio"
              name="payment"
              value={option.id}
              checked={selected === option.id}
              onChange={() => {
                setSelected(option.id);
                onSelect(option.id);
              }}
              className="sr-only"
            />
            <div className="flex items-center gap-3 flex-1">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold ${selected === option.id ? 'bg-emerald-500 text-white shadow-md' : 'bg-gray-100 group-hover:bg-gray-200'}`}>
                {option.icon}
              </div>
              <div>
                <div className="font-semibold text-gray-900">{option.title}</div>
                <div className="text-sm text-gray-500">{option.desc}</div>
              </div>
            </div>
            {selected === option.id && (
              <div className="ml-auto text-emerald-600 font-semibold">✓</div>
            )}
          </label>
        ))}
      </div>
    </div>
  );
};

export default PaymentOptions;
