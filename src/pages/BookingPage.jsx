// src/pages/BookingPage.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { services } from "../data/services";

const timeSlots = {
  Morning: ["08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM"],
  Afternoon: ["12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"],
  Evening: ["05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM"],
};

const STEPS = [
  { id: 1, label: "Service Details", icon: "🏠" },
  { id: 2, label: "Schedule", icon: "📅" },
  { id: 3, label: "Payment", icon: "💳" },
  { id: 4, label: "Confirmation", icon: "✅" },
];

export default function BookingPage() {
  const { id: serviceId } = useParams();
  const navigate = useNavigate();
  const { user, createBooking } = useAuth();
  const [service, setService] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [bookingRef, setBookingRef] = useState(null);

  const [formData, setFormData] = useState({
    address: "",
    phone: "",
    notes: "",
    selectedDate: "",
    selectedTimeSlot: "",
    isUrgent: false,
    repeatWeekly: false,
  });

  useEffect(() => {
    const srv = services.find((s) => s.id === parseInt(serviceId));
    setService(srv);
    if (user?.phone) setFormData((prev) => ({ ...prev, phone: user.phone }));
  }, [serviceId, user]);

  const visitingCharge = 150;
  const subtotal = (service?.price || 0) + visitingCharge;
  const vat = subtotal * 0.05;
  const total = subtotal + vat;

  const handleInput = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const getMinDate = () => new Date().toISOString().split("T")[0];

  const canAdvance = () => {
    if (currentStep === 1) return formData.address.trim() && formData.phone.trim();
    if (currentStep === 2) return formData.selectedDate;
    if (currentStep === 3) return paymentMethod !== "";
    return true;
  };

  const handleNext = () => {
    if (!canAdvance()) {
      if (currentStep === 1) alert("Please fill in address and phone number.");
      else if (currentStep === 2) alert("Please select a date.");
      else if (currentStep === 3) alert("Please select a payment method.");
      return;
    }
    if (currentStep === 3) {
      // Confirm booking on step 3 → show step 4
      const newBooking = createBooking({
        serviceId: service.id,
        serviceName: service.title,
        servicePrice: service.price,
        date: formData.selectedDate,
        time: formData.selectedTimeSlot || "Flexible",
        address: formData.address,
        phone: formData.phone,
        notes: formData.notes,
        isUrgent: formData.isUrgent,
        repeatWeekly: formData.repeatWeekly,
        totalAmount: total,
        paymentMethod,
      });
      setBookingRef(newBooking);
    }
    setCurrentStep((s) => s + 1);
  };

  const handleBack = () => setCurrentStep((s) => s - 1);

  // ─── Step 1: Service + Contact ──────────────────────────────────────────────
  const Step1 = () => (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-5">
        {service && (
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-4">Selected Service</h3>
            <div className="flex gap-4">
              <div className="w-24 h-20 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                {service.image ? (
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl">{service.icon}</div>
                )}
              </div>
              <div>
                <h4 className="font-bold text-gray-900">{service.title}</h4>
                <p className="text-gray-500 text-sm">{service.subtitle}</p>
                <p className="text-primary-500 font-bold mt-1">৳ {service.price}</p>
              </div>
            </div>
          </div>
        )}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4">Contact Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                📍 Service Address *
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleInput("address", e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                placeholder="Enter your full address (Flat, Road, Area, Dhaka)"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                📞 Phone Number *
              </label>
              <div className="flex">
                <span className="flex items-center bg-gray-50 border border-r-0 border-gray-200 rounded-l-xl px-3 text-sm text-gray-600">+880</span>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInput("phone", e.target.value)}
                  className="flex-1 border border-gray-200 rounded-r-xl px-4 py-3 text-sm outline-none focus:border-primary-400 transition-all"
                  placeholder="17XX XXX XXX"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                📝 Additional Notes (optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => handleInput("notes", e.target.value)}
                rows={3}
                placeholder="Any special instructions or requirements..."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary-400 transition-all resize-none"
              />
            </div>
          </div>
        </div>
      </div>
      <OrderSummary service={service} visitingCharge={visitingCharge} vat={vat} total={total} />
    </div>
  );

  // ─── Step 2: Schedule ────────────────────────────────────────────────────────
  const Step2 = () => (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-5">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4">📅 Select Date *</h3>
          <input
            type="date"
            min={getMinDate()}
            value={formData.selectedDate}
            onChange={(e) => handleInput("selectedDate", e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-primary-400 transition-all"
          />
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-4">🕐 Select Time Slot</h3>
          {Object.entries(timeSlots).map(([period, times]) => (
            <div key={period} className="mb-5">
              <p className="text-xs font-semibold text-gray-400 uppercase mb-3">{period}</p>
              <div className="flex flex-wrap gap-2">
                {times.map((time) => (
                  <button
                    key={time}
                    onClick={() => handleInput("selectedTimeSlot", time)}
                    className={`px-4 py-2 rounded-xl border-2 text-sm transition-all ${
                      formData.selectedTimeSlot === time
                        ? "border-primary-500 bg-primary-50 text-primary-700 font-semibold"
                        : "border-gray-200 text-gray-600 hover:border-primary-300"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="space-y-4">
            <ToggleRow
              icon="⚡"
              iconBg="bg-amber-100"
              title="Urgent Service"
              desc="Get service within 2 hours (extra charge may apply)"
              value={formData.isUrgent}
              onChange={(v) => handleInput("isUrgent", v)}
            />
            <ToggleRow
              icon="🔁"
              iconBg="bg-blue-100"
              title="Repeat Weekly"
              desc="Schedule same time every week (10% discount)"
              value={formData.repeatWeekly}
              onChange={(v) => handleInput("repeatWeekly", v)}
            />
          </div>
        </div>
      </div>
      <OrderSummary service={service} visitingCharge={visitingCharge} vat={vat} total={total} date={formData.selectedDate} time={formData.selectedTimeSlot} />
    </div>
  );

  // ─── Step 3: Payment ─────────────────────────────────────────────────────────
  const Step3 = () => {
    const methods = [
      { id: "cash", label: "Cash on Delivery", icon: "💰" },
      { id: "bkash", label: "bKash", icon: "💳" },
      { id: "nagad", label: "Nagad", icon: "📱" },
      { id: "rocket", label: "Rocket", icon: "🚀" },
      { id: "card", label: "Debit / Credit Card", icon: "🏦" },
    ];
    return (
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-4">💳 Select Payment Method *</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {methods.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setPaymentMethod(m.id)}
                  className={`flex items-center gap-2.5 p-3.5 rounded-xl border-2 transition-all text-left ${
                    paymentMethod === m.id
                      ? "border-primary-500 bg-primary-50"
                      : "border-gray-200 hover:border-primary-300"
                  }`}
                >
                  <span className="text-xl">{m.icon}</span>
                  <span className={`text-sm font-medium ${paymentMethod === m.id ? "text-primary-700" : "text-gray-700"}`}>
                    {m.label}
                  </span>
                </button>
              ))}
            </div>
            {!paymentMethod && (
              <p className="text-xs text-amber-600 mt-3 flex items-center gap-1">
                <span>⚠️</span> Please select a payment method to continue
              </p>
            )}
          </div>
          {/* Booking summary */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-4">Booking Summary</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex gap-3">
                <span className="text-gray-400 w-24">Service:</span>
                <span className="font-medium text-dark-100">{service?.title}</span>
              </div>
              <div className="flex gap-3">
                <span className="text-gray-400 w-24">Date:</span>
                <span className="font-medium text-dark-100">{formData.selectedDate ? new Date(formData.selectedDate + "T00:00").toLocaleDateString("en-BD", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "—"}</span>
              </div>
              <div className="flex gap-3">
                <span className="text-gray-400 w-24">Time:</span>
                <span className="font-medium text-dark-100">{formData.selectedTimeSlot || "Flexible"}</span>
              </div>
              <div className="flex gap-3">
                <span className="text-gray-400 w-24">Address:</span>
                <span className="font-medium text-dark-100">{formData.address}</span>
              </div>
              <div className="flex gap-3">
                <span className="text-gray-400 w-24">Phone:</span>
                <span className="font-medium text-dark-100">{formData.phone}</span>
              </div>
            </div>
          </div>
        </div>
        <OrderSummary service={service} visitingCharge={visitingCharge} vat={vat} total={total} isConfirm />
      </div>
    );
  };

  // ─── Step 4: Confirmation ────────────────────────────────────────────────────
  const Step4 = () => (
    <div className="max-w-lg mx-auto text-center">
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-5">
          ✅
        </div>
        <h2 className="text-2xl font-bold text-dark-100 font-display mb-2">Booking Confirmed!</h2>
        <p className="text-gray-500 mb-6">
          Payment successful. Your service provider will contact you shortly.
        </p>
        {bookingRef && (
          <div className="bg-gray-50 rounded-xl p-5 text-left space-y-2.5 mb-6 text-sm">
            <p className="font-semibold text-gray-700 mb-3">Booking Details</p>
            <div className="flex justify-between"><span className="text-gray-500">Booking ID:</span><span className="font-semibold text-dark-100">{bookingRef.id}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Service:</span><span className="font-semibold text-dark-100">{service?.title}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Date:</span><span className="font-semibold text-dark-100">{formData.selectedDate}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Time:</span><span className="font-semibold text-dark-100">{formData.selectedTimeSlot || "Flexible"}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Total:</span><span className="font-bold text-primary-500 text-base">৳ {total.toFixed(2)}</span></div>
          </div>
        )}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("/dashboard/my-bookings")}
            className="w-full btn-primary py-3.5 text-base rounded-xl"
          >
            Track Booking →
          </button>
          <Link to="/services" className="w-full text-center text-sm text-gray-500 hover:text-gray-700 py-2">
            Book Another Service
          </Link>
        </div>
      </div>
    </div>
  );

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">😕</div>
          <h2 className="text-xl font-bold text-dark-100 mb-2">Service Not Found</h2>
          <Link to="/services" className="btn-primary mt-3 inline-block">Browse Services</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">S</div>
            <span className="font-display font-bold text-lg text-dark-100">Servico<span className="text-primary-500">.xyz</span></span>
          </Link>
          <p className="text-gray-500 text-sm">Book your home service in minutes</p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-8 overflow-x-auto">
          <div className="flex items-center gap-0">
            {STEPS.map((step, idx) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all text-sm font-medium ${
                  currentStep >= step.id ? "bg-primary-500 text-white" : "bg-gray-100 text-gray-400"
                }`}>
                  <span>{step.icon}</span>
                  <span className="hidden sm:block">{step.label}</span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className={`w-8 sm:w-12 h-0.5 mx-1 ${currentStep > step.id ? "bg-primary-500" : "bg-gray-200"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="min-h-[400px]">
          {currentStep === 1 && <Step1 />}
          {currentStep === 2 && <Step2 />}
          {currentStep === 3 && <Step3 />}
          {currentStep === 4 && <Step4 />}
        </div>

        {/* Navigation Buttons */}
        {currentStep < 4 && (
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                currentStep === 1 ? "text-gray-300 cursor-not-allowed" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              ← Back
            </button>
            <button
              onClick={handleNext}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all shadow-md ${
                canAdvance()
                  ? "bg-primary-500 hover:bg-primary-600 text-white shadow-primary-200"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {currentStep === 3 ? "Confirm & Pay" : "Continue"} →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Shared sub-components ────────────────────────────────────────────────────
function OrderSummary({ service, visitingCharge, vat, total, date, time, isConfirm }) {
  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 sticky top-28">
        <h3 className="font-semibold text-gray-800 mb-4">Order Summary</h3>
        {date && (
          <div className="bg-primary-50 rounded-xl p-3 mb-4 text-sm">
            <p className="font-medium text-primary-700">📅 {new Date(date + "T00:00").toLocaleDateString("en-BD", { weekday: "short", day: "numeric", month: "short" })}</p>
            {time && <p className="text-primary-600 mt-0.5">🕐 {time}</p>}
          </div>
        )}
        <div className="space-y-2.5 pb-3 border-b border-gray-100 text-sm">
          <div className="flex justify-between text-gray-600">
            <span>Service Charge</span>
            <span className="font-medium">৳ {service?.price || 0}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Visiting Charge</span>
            <span className="font-medium">৳ {visitingCharge}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>VAT (5%)</span>
            <span className="font-medium">৳ {vat.toFixed(2)}</span>
          </div>
        </div>
        <div className="flex justify-between pt-3">
          <span className="font-semibold text-gray-900">Total</span>
          <span className="text-xl font-bold text-primary-500">৳ {total.toFixed(2)}</span>
        </div>
        {isConfirm && (
          <p className="text-xs text-gray-400 mt-3 text-center">
            By confirming, you agree to our Terms of Service and Refund Policy.
          </p>
        )}
      </div>
    </div>
  );
}

function ToggleRow({ icon, iconBg, title, desc, value, onChange }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 ${iconBg} rounded-full flex items-center justify-center text-lg`}>{icon}</div>
        <div>
          <p className="font-medium text-gray-900 text-sm">{title}</p>
          <p className="text-xs text-gray-500">{desc}</p>
        </div>
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`w-12 h-6 rounded-full transition-colors ${value ? "bg-primary-500" : "bg-gray-200"}`}
      >
        <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform mt-0.5 ${value ? "translate-x-6 ml-0.5" : "translate-x-0.5"}`} />
      </button>
    </div>
  );
}
