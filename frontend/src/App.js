import React from 'react';
import './App.css';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import GlassCard from '@/components/GlassCard';
import MetabolicTimeMachine from '@/components/MetabolicTimeMachine';
import TreatmentComparison from '@/components/TreatmentComparison';
import DoctorProfile from '@/components/DoctorProfile';
import SuccessStories from '@/components/SuccessStories';
import FAQ from '@/components/FAQ';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Activity, Shield, TrendingUp, Users, CreditCard, Heart, Stethoscope, Target } from 'lucide-react';
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [finalFormData, setFinalFormData] = useState({
    name: '',
    phone: '',
    weight: '',
    height: '',
    city: '',
  });
  const [loading, setLoading] = useState(false);

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    if (!finalFormData.name || !finalFormData.phone || !finalFormData.city) {
      toast.error('Please fill in all required fields');
      return;
    }

    toast.success('Thank you! Our team will contact you shortly.');
    setFinalFormData({ name: '', phone: '', weight: '', height: '', city: '' });
  };

  return (
    <div className="App bg-clinical-light min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" id="home">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-clinical-light via-white to-electric-cyan/10" />
          <img
            src="https://images.pexels.com/photos/35967917/pexels-photo-35967917.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Medical Technology"
            className="w-full h-full object-cover opacity-30 animate-float"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="animate-slide-up">
            <p className="text-sm font-mono text-electric-cyan uppercase tracking-widest mb-6" data-testid="hero-caption">
              Science-Driven Weight Loss
            </p>
            <h1 className="text-5xl md:text-7xl font-bold font-manrope text-deep-blue mb-6 leading-tight" data-testid="hero-headline">
              The Biology of Change:<br />Reclaim Your Future.
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed" data-testid="hero-subheadline">
              Obesity is a medical condition — not a failure of willpower.<br />
              Our AI-driven metabolic assessment shows how your health may change in the future.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button
                onClick={() => document.getElementById('assessment')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-electric-cyan text-deep-blue hover:bg-electric-cyan/90 text-lg px-8 py-6 font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-glow"
                data-testid="hero-primary-cta"
              >
                Calculate My Metabolic Age
              </Button>
              <Button
                onClick={() => document.getElementById('treatments')?.scrollIntoView({ behavior: 'smooth' })}
                variant="outline"
                className="border-2 border-deep-blue text-deep-blue hover:bg-deep-blue hover:text-white text-lg px-8 py-6 font-semibold rounded-full"
                data-testid="hero-secondary-cta"
              >
                Explore Non-Surgical Balloon Treatment
              </Button>
            </div>

            <p className="text-slate-500 text-sm" data-testid="hero-reassurance">
              🔒 No pressure. No judgment. Just science-backed guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Metabolic Time Machine */}
      <MetabolicTimeMachine />

      {/* Treatment Options */}
      <TreatmentComparison />

      {/* Long-term Health Monitoring */}
      <section className="w-full py-20 px-4 bg-white" id="monitoring">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-mono text-electric-cyan uppercase tracking-widest mb-4">Continuous Support</p>
            <h2 className="text-4xl md:text-5xl font-bold font-manrope text-deep-blue mb-6">
              Your Health Partner for Life
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our digital metabolic monitoring program keeps you on track long after your treatment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <GlassCard className="p-8">
              <div className="w-12 h-12 rounded-full bg-electric-cyan/20 flex items-center justify-center mb-4">
                <Activity className="w-6 h-6 text-electric-cyan" />
              </div>
              <h3 className="text-xl font-bold text-deep-blue mb-3">Wearable Device Integration</h3>
              <p className="text-slate-600">
                Connect your fitness trackers and smartwatches to monitor activity levels, heart rate, and sleep patterns in real-time.
              </p>
            </GlassCard>

            <GlassCard className="p-8">
              <div className="w-12 h-12 rounded-full bg-electric-cyan/20 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-electric-cyan" />
              </div>
              <h3 className="text-xl font-bold text-deep-blue mb-3">Weight Tracking Dashboard</h3>
              <p className="text-slate-600">
                Visualize your progress with interactive charts and graphs that show your weight loss journey and metabolic improvements.
              </p>
            </GlassCard>

            <GlassCard className="p-8">
              <div className="w-12 h-12 rounded-full bg-electric-cyan/20 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-electric-cyan" />
              </div>
              <h3 className="text-xl font-bold text-deep-blue mb-3">Metabolic Health Score</h3>
              <p className="text-slate-600">
                Get a comprehensive health score based on multiple biomarkers to understand your overall metabolic wellness.
              </p>
            </GlassCard>

            <GlassCard className="p-8">
              <div className="w-12 h-12 rounded-full bg-electric-cyan/20 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-electric-cyan" />
              </div>
              <h3 className="text-xl font-bold text-deep-blue mb-3">AI Health Risk Alerts</h3>
              <p className="text-slate-600">
                Receive intelligent alerts if your health metrics indicate potential concerns, allowing for early intervention.
              </p>
            </GlassCard>
          </div>

          <div className="text-center">
            <Button
              onClick={() => window.open('https://wa.me/919876543210?text=I%20want%20to%20join%20the%20Metabolic%20Health%20Program', '_blank')}
              className="bg-deep-blue text-white hover:bg-deep-blue/90 text-lg px-8 py-6 font-semibold rounded-full"
              data-testid="join-monitoring-program-button"
            >
              Join the Metabolic Health Program
            </Button>
          </div>
        </div>
      </section>

      {/* Financial Access */}
      <section className="w-full py-20 px-4 bg-gradient-to-b from-white to-clinical-light" id="financial">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-mono text-electric-cyan uppercase tracking-widest mb-4">Affordable Care</p>
            <h2 className="text-4xl md:text-5xl font-bold font-manrope text-deep-blue mb-6">
              Making Treatment Accessible
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We believe everyone deserves access to life-changing weight loss treatment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <GlassCard className="p-6 text-center" hover={false}>
              <div className="w-16 h-16 rounded-full bg-electric-cyan/20 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-electric-cyan" />
              </div>
              <h3 className="text-lg font-bold text-deep-blue mb-2">Insurance Support</h3>
              <p className="text-slate-600 text-sm">
                Assistance with insurance approvals and claims
              </p>
            </GlassCard>

            <GlassCard className="p-6 text-center" hover={false}>
              <div className="w-16 h-16 rounded-full bg-electric-cyan/20 flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-electric-cyan" />
              </div>
              <h3 className="text-lg font-bold text-deep-blue mb-2">EMI Options</h3>
              <p className="text-slate-600 text-sm">
                Flexible payment plans to fit your budget
              </p>
            </GlassCard>

            <GlassCard className="p-6 text-center" hover={false}>
              <div className="w-16 h-16 rounded-full bg-electric-cyan/20 flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="w-8 h-8 text-electric-cyan" />
              </div>
              <h3 className="text-lg font-bold text-deep-blue mb-2">Transparent Costs</h3>
              <p className="text-slate-600 text-sm">
                Clear pricing with no hidden fees
              </p>
            </GlassCard>

            <GlassCard className="p-6 text-center" hover={false}>
              <div className="w-16 h-16 rounded-full bg-electric-cyan/20 flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-electric-cyan" />
              </div>
              <h3 className="text-lg font-bold text-deep-blue mb-2">Treatment Packages</h3>
              <p className="text-slate-600 text-sm">
                Comprehensive packages for all budgets
              </p>
            </GlassCard>
          </div>

          <div className="text-center">
            <GlassCard className="p-8 max-w-2xl mx-auto bg-electric-cyan/10 border-electric-cyan">
              <p className="text-deep-blue text-lg leading-relaxed mb-6">
                Our team assists with insurance approvals and flexible payment plans so that treatment remains accessible to everyone who needs it.
              </p>
              <Button
                onClick={() => window.open('https://wa.me/919876543210?text=I%20want%20to%20check%20treatment%20eligibility%20and%20financing%20options', '_blank')}
                className="bg-deep-blue text-white hover:bg-deep-blue/90 px-8 py-3 font-semibold"
                data-testid="check-eligibility-button"
              >
                Check Treatment Eligibility
              </Button>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Doctor Profile */}
      <DoctorProfile />

      {/* Success Stories */}
      <SuccessStories />

      {/* FAQ */}
      <FAQ />

      {/* Final CTA */}
      <section className="w-full py-20 px-4 bg-deep-blue" id="contact">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold font-manrope text-white mb-6" data-testid="final-cta-headline">
            Your Future Health Starts Today.
          </h2>
          <p className="text-xl text-slate-300 mb-12">
            Take the first step toward a healthier, happier life. Our team is ready to guide you.
          </p>

          <GlassCard className="p-8 md:p-12 bg-white/10 border-white/20">
            <form onSubmit={handleFinalSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="text-left">
                  <Label className="text-white mb-2 block">Name *</Label>
                  <Input
                    value={finalFormData.name}
                    onChange={(e) => setFinalFormData({ ...finalFormData, name: e.target.value })}
                    placeholder="Your name"
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    required
                    data-testid="final-form-name"
                  />
                </div>
                <div className="text-left">
                  <Label className="text-white mb-2 block">Phone *</Label>
                  <Input
                    value={finalFormData.phone}
                    onChange={(e) => setFinalFormData({ ...finalFormData, phone: e.target.value })}
                    placeholder="Your phone number"
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    required
                    data-testid="final-form-phone"
                  />
                </div>
                <div className="text-left">
                  <Label className="text-white mb-2 block">Weight (kg)</Label>
                  <Input
                    value={finalFormData.weight}
                    onChange={(e) => setFinalFormData({ ...finalFormData, weight: e.target.value })}
                    placeholder="Your weight"
                    type="number"
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    data-testid="final-form-weight"
                  />
                </div>
                <div className="text-left">
                  <Label className="text-white mb-2 block">Height (cm)</Label>
                  <Input
                    value={finalFormData.height}
                    onChange={(e) => setFinalFormData({ ...finalFormData, height: e.target.value })}
                    placeholder="Your height"
                    type="number"
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    data-testid="final-form-height"
                  />
                </div>
              </div>
              <div className="text-left">
                <Label className="text-white mb-2 block">City *</Label>
                <Input
                  value={finalFormData.city}
                  onChange={(e) => setFinalFormData({ ...finalFormData, city: e.target.value })}
                  placeholder="Your city"
                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                  required
                  data-testid="final-form-city"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-electric-cyan text-deep-blue hover:bg-electric-cyan/90 text-lg py-6 font-bold"
                data-testid="final-form-submit"
              >
                Start My Weight Loss Journey
              </Button>
            </form>
          </GlassCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-deep-blue/95 py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-300 mb-4">
            © 2024 Metabolic Future Clinic. All rights reserved.
          </p>
          <p className="text-slate-400 text-sm">
            Dr Prem Kumar • Senior Consultant in Bariatric, Metabolic and Minimal Access Surgery
          </p>
          <p className="text-slate-400 text-sm mt-2">
            Bangalore, India
          </p>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </div>
  );
}

export default App;
