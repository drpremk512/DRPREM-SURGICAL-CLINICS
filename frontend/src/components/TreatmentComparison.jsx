import React from 'react';
import GlassCard from './GlassCard';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TreatmentComparison = () => {
  return (
    <div className="w-full py-20 px-4 bg-gradient-to-b from-clinical-light to-white" id="treatments">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-electric-cyan uppercase tracking-widest mb-4">Treatment Options</p>
          <h2 className="text-4xl md:text-5xl font-bold font-manrope text-deep-blue mb-6">
            Your Path to Metabolic Health
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            We offer a comprehensive three-tier approach to weight loss and metabolic health, tailored to your unique needs.
          </p>
        </div>

        {/* Three-Tier Ladder */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Level 1 */}
          <GlassCard className="p-8" data-testid="metabolic-coaching-card">
            <div className="inline-block px-3 py-1 rounded-full bg-accent-teal/20 text-accent-teal text-xs font-semibold mb-4">
              LEVEL 1
            </div>
            <h3 className="text-2xl font-bold text-deep-blue mb-4">Metabolic Coaching</h3>
            <p className="text-slate-600 mb-6">
              Lifestyle optimization program for sustainable weight management.
            </p>
            <ul className="space-y-3 mb-8">
              {['Wearable integration', 'Metabolic tracking', 'Personalized diet guidance', 'AI health monitoring'].map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-accent-teal flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="outline"
              className="w-full border-accent-teal text-accent-teal hover:bg-accent-teal hover:text-white"
              onClick={() => document.getElementById('assessment')?.scrollIntoView({ behavior: 'smooth' })}
              data-testid="learn-coaching-button"
            >
              Learn More
            </Button>
          </GlassCard>

          {/* Level 2 - Featured */}
          <GlassCard className="p-8 border-2 border-electric-cyan relative" data-testid="gastric-balloon-card">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full bg-electric-cyan text-deep-blue text-xs font-bold">
              MOST POPULAR
            </div>
            <div className="inline-block px-3 py-1 rounded-full bg-electric-cyan/20 text-electric-cyan text-xs font-semibold mb-4">
              LEVEL 2
            </div>
            <h3 className="text-2xl font-bold text-deep-blue mb-2">Allurion Gastric Balloon</h3>
            <p className="text-sm text-electric-cyan font-semibold mb-4">The Non-Surgical Reset</p>
            <p className="text-slate-600 mb-6">
              A revolutionary endoscopic procedure perfect for patients hesitant about surgery.
            </p>
            <ul className="space-y-3 mb-8">
              {['Placed endoscopically', 'No incisions required', 'Short recovery time', 'Initiates significant weight loss', 'Reversible procedure'].map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-electric-cyan flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>
            <Button
              className="w-full bg-electric-cyan text-deep-blue hover:bg-electric-cyan/90 font-semibold"
              onClick={() => window.open('https://wa.me/919876543210?text=I%20want%20to%20learn%20more%20about%20Gastric%20Balloon%20treatment', '_blank')}
              data-testid="learn-balloon-button"
            >
              Learn About Balloon Treatment
            </Button>
          </GlassCard>

          {/* Level 3 */}
          <GlassCard className="p-8" data-testid="bariatric-surgery-card">
            <div className="inline-block px-3 py-1 rounded-full bg-accent-blue/20 text-accent-blue text-xs font-semibold mb-4">
              LEVEL 3
            </div>
            <h3 className="text-2xl font-bold text-deep-blue mb-2">Bariatric Surgery</h3>
            <p className="text-sm text-accent-blue font-semibold mb-4">The Gold Standard</p>
            <p className="text-slate-600 mb-6">
              Proven surgical solution for severe obesity and long-term metabolic health.
            </p>
            <ul className="space-y-3 mb-8">
              {['Long-term weight loss', 'Diabetes remission', 'Significant metabolic improvement', 'Laparoscopic technique', 'Life-changing results'].map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-accent-blue flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="outline"
              className="w-full border-accent-blue text-accent-blue hover:bg-accent-blue hover:text-white"
              onClick={() => window.open('https://wa.me/919876543210?text=I%20want%20to%20learn%20more%20about%20Bariatric%20Surgery', '_blank')}
              data-testid="learn-surgery-button"
            >
              See If Surgery May Help You
            </Button>
          </GlassCard>
        </div>

        {/* Comparison Table */}
        <GlassCard className="p-6 md:p-12">
          <h3 className="text-2xl font-bold text-deep-blue mb-8 text-center">Detailed Treatment Comparison</h3>
          
          {/* Mobile-friendly responsive table */}
          <div className="overflow-x-auto -mx-4 md:mx-0">
            <div className="inline-block min-w-full align-middle">
              <table className="w-full min-w-[600px]" data-testid="treatment-comparison-table">
                <thead>
                  <tr className="border-b-2 border-slate-200">
                    <th className="text-left py-4 px-3 md:px-4 font-semibold text-deep-blue text-sm md:text-base">Feature</th>
                    <th className="text-center py-4 px-3 md:px-4 font-semibold text-deep-blue text-sm md:text-base">Gastric Balloon</th>
                    <th className="text-center py-4 px-3 md:px-4 font-semibold text-deep-blue text-sm md:text-base">Bariatric Surgery</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  {[
                    { feature: 'Procedure Type', balloon: 'Endoscopic', surgery: 'Laparoscopic' },
                    { feature: 'Incisions', balloon: 'None', surgery: 'Small keyhole' },
                    { feature: 'Recovery Time', balloon: '1-2 days', surgery: '1-2 weeks' },
                    { feature: 'Weight Loss', balloon: '10-15%', surgery: '25-35%' },
                    { feature: 'Duration', balloon: '6 months', surgery: 'Permanent' },
                    { feature: 'Best For', balloon: 'BMI 27-35', surgery: 'BMI >35' },
                    { feature: 'Hospital Stay', balloon: 'Same day', surgery: '1-2 days' },
                    { feature: 'Cost Range', balloon: 'Moderate', surgery: 'Higher' },
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/50">
                      <td className="py-4 px-3 md:px-4 font-medium text-sm md:text-base">{row.feature}</td>
                      <td className="py-4 px-3 md:px-4 text-center text-sm md:text-base">{row.balloon}</td>
                      <td className="py-4 px-3 md:px-4 text-center text-sm md:text-base">{row.surgery}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-slate-600 mb-4">Need help choosing the right treatment?</p>
            <Button
              onClick={() => window.open('https://wa.me/919876543210?text=I%20need%20help%20choosing%20between%20Gastric%20Balloon%20and%20Bariatric%20Surgery', '_blank')}
              className="bg-electric-cyan text-deep-blue hover:bg-electric-cyan/90 font-semibold px-8 py-3"
            >
              Chat with Our Treatment Coordinator
            </Button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default TreatmentComparison;
