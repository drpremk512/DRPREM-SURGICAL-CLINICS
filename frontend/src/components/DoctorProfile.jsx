import React from 'react';
import GlassCard from './GlassCard';
import { Quote, Award, Users, TrendingUp, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
          <p className="text-xl text-electric-cyan font-semibold mt-2">
            Senior Consultant in Bariatric, Metabolic and Minimal Access Surgery
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://customer-assets.emergentagent.com/job_future-weight/artifacts/ch9ut4du_IMG_7681.jpg"
              alt="Dr Prem Kumar"
              className="w-full rounded-2xl shadow-2xl"
              data-testid="doctor-image"
            />
          </div>

          <div className="space-y-6">
            <GlassCard className="p-8 bg-white/5 border-white/10">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Award className="w-6 h-6 text-electric-cyan" />
                Credentials & Training
              </h3>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-electric-cyan mt-2 flex-shrink-0" />
                  Fellowship trained in Advanced Bariatric Surgery
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-electric-cyan mt-2 flex-shrink-0" />
                  Extensive experience in minimally invasive surgical techniques
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-electric-cyan mt-2 flex-shrink-0" />
                  Expertise in Allurion Gastric Balloon procedures
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-electric-cyan mt-2 flex-shrink-0" />
                  Specialist in metabolic disease treatment and long-term weight management
                </li>
              </ul>
            </GlassCard>

            <GlassCard className="p-8 bg-white/5 border-white/10">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Users className="w-6 h-6 text-electric-cyan" />
                Professional Excellence
              </h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Dr Prem Kumar is a highly experienced bariatric and metabolic surgeon practicing across leading hospitals in Bangalore and directing advanced obesity treatment programs.
              </p>
              <p className="text-slate-300 leading-relaxed">
                He has performed hundreds of successful weight loss procedures and is recognized for his expertise in comprehensive metabolic weight management and patient-centered care.
              </p>
            </GlassCard>

            <GlassCard className="p-6 bg-electric-cyan/10 border-electric-cyan/30">
              <Quote className="w-8 h-8 text-electric-cyan mb-4" />
              <p className="text-white text-lg italic leading-relaxed">
                "We don't just change your weight. We help reset your biology and reclaim your future."
              </p>
              <p className="text-slate-300 mt-4">— Dr Prem Kumar</p>
            </GlassCard>

            <div className="grid grid-cols-3 gap-4">
              <GlassCard className="p-6 bg-white/5 border-white/10 text-center" hover={false}>
                <p className="text-3xl font-bold text-electric-cyan mb-2">500+</p>
                <p className="text-slate-300 text-sm">Successful Procedures</p>
              </GlassCard>
              <GlassCard className="p-6 bg-white/5 border-white/10 text-center" hover={false}>
                <p className="text-3xl font-bold text-electric-cyan mb-2">15+</p>
                <p className="text-slate-300 text-sm">Years Experience</p>
              </GlassCard>
              <GlassCard className="p-6 bg-white/5 border-white/10 text-center" hover={false}>
                <p className="text-3xl font-bold text-electric-cyan mb-2">95%</p>
                <p className="text-slate-300 text-sm">Patient Satisfaction</p>
              </GlassCard>
            </div>

            <Button
              onClick={() => window.open('https://wa.me/919876543210?text=I%20want%20to%20schedule%20a%20consultation%20with%20Dr%20Prem%20Kumar', '_blank')}
              className="w-full bg-electric-cyan text-deep-blue hover:bg-electric-cyan/90 text-lg py-6 font-bold flex items-center justify-center gap-2"
              data-testid="consult-doctor-button"
            >
              <MessageCircle className="w-5 h-5" />
              Schedule Consultation with Dr Prem Kumar
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
