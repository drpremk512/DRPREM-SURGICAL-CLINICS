import { useEffect } from 'react';

// Instagram/Facebook Pixel tracking utility
export const initMetaPixel = (pixelId) => {
  if (typeof window === 'undefined') return;

  // Facebook Pixel Code
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
};

// Track custom events
export const trackMetaEvent = (eventName, data = {}) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', eventName, data);
  }
};

// Standard event tracking functions
export const metaPixelEvents = {
  // Page view (automatically tracked on init)
  pageView: () => {
    trackMetaEvent('PageView');
  },

  // User started BMI calculation
  startBMICalculation: () => {
    trackMetaEvent('InitiateCheckout', {
      content_name: 'BMI Calculator',
      content_category: 'Health Assessment',
    });
  },

  // User completed BMI calculation
  completeBMICalculation: (bmi, category) => {
    trackMetaEvent('CompleteRegistration', {
      content_name: 'BMI Result',
      value: bmi,
      currency: 'INR',
      status: category,
    });
  },

  // User started full metabolic assessment
  startMetabolicAssessment: () => {
    trackMetaEvent('InitiateCheckout', {
      content_name: 'Metabolic Assessment',
      content_category: 'Full Health Check',
    });
  },

  // User completed metabolic assessment
  completeMetabolicAssessment: (metabolicAge, riskScore) => {
    trackMetaEvent('CompleteRegistration', {
      content_name: 'Metabolic Assessment Complete',
      value: riskScore,
      custom_data: {
        metabolic_age: metabolicAge,
        risk_score: riskScore,
      },
    });
  },

  // User submitted lead form
  submitLead: (leadData) => {
    trackMetaEvent('Lead', {
      content_name: 'Lead Capture',
      content_category: 'Patient Inquiry',
      value: 1000, // Estimated lead value in INR
      currency: 'INR',
      predicted_ltv: 50000, // Estimated lifetime value
    });
  },

  // User clicked WhatsApp button
  clickWhatsApp: (context) => {
    trackMetaEvent('Contact', {
      content_name: 'WhatsApp Contact',
      content_category: context || 'General Inquiry',
    });
  },

  // User viewed treatment information
  viewTreatment: (treatmentType) => {
    trackMetaEvent('ViewContent', {
      content_name: treatmentType,
      content_type: 'Treatment',
      content_category: 'Medical Service',
    });
  },

  // User clicked consultation booking
  clickConsultation: () => {
    trackMetaEvent('Schedule', {
      content_name: 'Consultation Booking',
      content_category: 'Doctor Appointment',
    });
  },

  // User viewed doctor profile
  viewDoctorProfile: () => {
    trackMetaEvent('ViewContent', {
      content_name: 'Dr Prem Kumar Profile',
      content_type: 'Doctor',
      content_category: 'Medical Professional',
    });
  },

  // User viewed comparison table
  viewComparison: () => {
    trackMetaEvent('ViewContent', {
      content_name: 'Treatment Comparison',
      content_type: 'Comparison',
      content_category: 'Decision Support',
    });
  },
};

// Custom hook for Meta Pixel
export const useMetaPixel = (pixelId) => {
  useEffect(() => {
    if (pixelId) {
      initMetaPixel(pixelId);
    }
  }, [pixelId]);

  return metaPixelEvents;
};

// Advanced matching for better attribution
export const setUserData = (userData) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('setUserData', {
      em: userData.email ? hashEmail(userData.email) : undefined,
      ph: userData.phone ? hashPhone(userData.phone) : undefined,
      ct: userData.city ? userData.city.toLowerCase() : undefined,
      country: 'in',
    });
  }
};

// Simple hash function for privacy
const hashEmail = (email) => {
  // In production, use SHA256 hashing
  return email.toLowerCase().trim();
};

const hashPhone = (phone) => {
  // Remove all non-numeric characters
  return phone.replace(/\D/g, '');
};

export default {
  initMetaPixel,
  trackMetaEvent,
  metaPixelEvents,
  useMetaPixel,
  setUserData,
};
