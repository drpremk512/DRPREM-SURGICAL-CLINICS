import React from 'react';
import GlassCard from './GlassCard';
import { Quote } from 'lucide-react';

const DoctorProfile = () => {
  return (
    <div className="w-full py-20 px-4 bg-deep-blue" id="doctor">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-electric-cyan uppercase tracking-widest mb-4">Meet Your Expert</p>
          <h2 className="text-4xl md:text-5xl font-bold font-manrope text-white mb-6">
            Dr Prem Kumar
          </h2>
          <p className="text-lg text-slate-300">
            MS, FMAS, FACS, FRCS (Glasg), PhD (Minimal Access Surgery)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.pexels.com/photos/31842729/pexels-photo-31842729.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="Dr Prem Kumar"
              className="w-full rounded-2xl shadow-2xl"
              data-testid="doctor-image"
            />
          </div>

          <div className="space-y-6">
            <GlassCard className="p-8 bg-white/5 border-white/10">
              <h3 className="text-2xl font-bold text-white mb-4">Senior Consultant in Bariatric, Metabolic and Minimal Access Surgery</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Dr Prem Kumar is a highly experienced bariatric and metabolic surgeon practicing across leading hospitals in Bangalore and directing advanced obesity treatment programs.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                Fellowship trained in Bariatric Surgery with extensive experience in advanced weight loss procedures including gastric balloon programs and bariatric surgery.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Dr Prem Kumar has performed hundreds of successful weight loss procedures and is recognized for his expertise in comprehensive metabolic weight management.
              </p>
            </GlassCard>

            <GlassCard className="p-6 bg-electric-cyan/10 border-electric-cyan/30">
              <Quote className="w-8 h-8 text-electric-cyan mb-4" />
              <p className="text-white text-lg italic leading-relaxed">
                "We don't just change your weight. We help reset your biology and reclaim your future."
              </p>
              <p className="text-slate-300 mt-4">— Dr Prem Kumar</p>
            </GlassCard>

            <div className="grid grid-cols-2 gap-4">
              <GlassCard className="p-6 bg-white/5 border-white/10 text-center" hover={false}>
                <p className="text-3xl font-bold text-electric-cyan mb-2">500+</p>
                <p className="text-slate-300 text-sm">Successful Procedures</p>
              </GlassCard>
              <GlassCard className="p-6 bg-white/5 border-white/10 text-center" hover={false}>
                <p className="text-3xl font-bold text-electric-cyan mb-2">15+</p>
                <p className="text-slate-300 text-sm">Years Experience</p>
              </GlassCard>
            </div>

            <div className="space-y-3 pt-4">
              <h4 className="text-lg font-semibold text-white">Expertise In:</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'Minimally Invasive Surgery',
                  'Bariatric Procedures',
                  'Metabolic Disease Treatment',
                  'Patient-Centered Care',
                  'Long-term Weight Management',
                  'Gastric Balloon Programs',
                ].map((expertise) => (
                  <span
                    key={expertise}
                    className="px-3 py-1 rounded-full bg-white/10 text-slate-300 text-sm border border-white/20"
                  >
                    {expertise}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
