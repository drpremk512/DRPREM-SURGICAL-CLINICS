import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 3 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 5000);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/919876543210?text=Hi,%20I%20want%20to%20learn%20more%20about%20your%20weight%20loss%20treatments', '_blank');
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Sticky WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50" data-testid="whatsapp-button">
        <button
          onClick={handleWhatsAppClick}
          className="w-16 h-16 md:w-18 md:h-18 bg-[#25D366] hover:bg-[#20BA5A] rounded-full shadow-2xl flex items-center justify-center group transition-all duration-300 hover:scale-110 animate-pulse-glow"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-8 h-8 md:w-9 md:h-9 text-white" />
        </button>

        {/* Tooltip */}
        {showTooltip && (
          <div className="absolute bottom-20 right-0 bg-deep-blue text-white px-4 py-3 rounded-lg text-sm font-medium whitespace-nowrap shadow-xl animate-slide-up">
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-slate-700 rounded-full flex items-center justify-center hover:bg-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="font-bold mb-1">💬 Chat with Dr. Prem's Team</p>
            <p className="text-xs text-slate-300">Get instant answers on WhatsApp</p>
            <div className="absolute bottom-0 right-6 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-deep-blue transform translate-y-full" />
          </div>
        )}
      </div>

      {/* Mobile sticky bar (alternative for mobile) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#25D366] px-4 py-3 shadow-2xl">
        <button
          onClick={handleWhatsAppClick}
          className="w-full flex items-center justify-center gap-3 text-white font-bold text-lg"
        >
          <MessageCircle className="w-6 h-6" />
          Chat with Dr. Prem's Team
        </button>
      </div>
    </>
  );
};

export default WhatsAppButton;
