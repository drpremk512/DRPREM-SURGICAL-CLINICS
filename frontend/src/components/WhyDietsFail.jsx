import React from 'react';
import GlassCard from './GlassCard';
import { TrendingDown, Activity, Dna, Brain } from 'lucide-react';

const WhyDietsFail = () => {
  const reasons = [
    {
      icon: TrendingDown,
      title: 'Metabolic Adaptation',
      description: 'Your body naturally slows down metabolism when you diet, making it harder to lose weight over time.',
    },
    {
      icon: Activity,
      title: 'Hormonal Changes',
      description: 'Dieting triggers hunger hormones (ghrelin) and reduces satiety hormones (leptin), increasing appetite.',
    },
    {
      icon: Dna,
      title: 'Genetic Factors',
      description: 'Your genes influence how your body stores fat and responds to dietary changes.',
    },
    {
      icon: Brain,
      title: 'Metabolic Set Point',
      description: 'Your body has a "set point" weight it tries to maintain, making long-term weight loss difficult through diet alone.',
    },
  ];

  return (
    <div className="w-full py-20 px-4 bg-gradient-to-b from-clinical-light to-white" id="why-diets-fail">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-electric-cyan uppercase tracking-widest mb-4">The Science of Weight Loss</p>
          <h2 className="text-4xl md:text-5xl font-bold font-manrope text-deep-blue mb-6">
            Why Diets Often Fail in Obesity
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Obesity is not about willpower — it's about biology. Understanding why traditional diets struggle helps you choose the right treatment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <GlassCard key={index} className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-electric-cyan/20 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-electric-cyan" />
                </div>
                <h3 className="text-lg font-bold text-deep-blue mb-3">{reason.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{reason.description}</p>
              </GlassCard>
            );
          })}
        </div>

        <GlassCard className="p-8 md:p-12 bg-deep-blue/5 border-electric-cyan/30">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-6">
              <div className="inline-block px-6 py-3 rounded-full bg-electric-cyan/20 mb-4">
                <p className="text-electric-cyan font-semibold">The Metabolic Set Point</p>
              </div>
              <p className="text-slate-700 text-lg leading-relaxed mb-4">
                Your body has a biologically defended weight range, called the <span className="font-semibold text-deep-blue">"metabolic set point."</span> When you lose weight through dieting, your body fights back by:
              </p>
              <ul className="text-left max-w-2xl mx-auto space-y-2 mb-6">
                <li className="flex items-start gap-2 text-slate-700">
                  <div className="w-2 h-2 rounded-full bg-electric-cyan mt-2 flex-shrink-0" />
                  Slowing down metabolism by up to 25%
                </li>
                <li className="flex items-start gap-2 text-slate-700">
                  <div className="w-2 h-2 rounded-full bg-electric-cyan mt-2 flex-shrink-0" />
                  Increasing hunger signals and cravings
                </li>
                <li className="flex items-start gap-2 text-slate-700">
                  <div className="w-2 h-2 rounded-full bg-electric-cyan mt-2 flex-shrink-0" />
                  Reducing energy levels and motivation
                </li>
                <li className="flex items-start gap-2 text-slate-700">
                  <div className="w-2 h-2 rounded-full bg-electric-cyan mt-2 flex-shrink-0" />
                  Promoting fat storage when you eat normally again
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-200">
              <p className="text-xl font-semibold text-deep-blue mb-4">
                💡 The Good News
              </p>
              <p className="text-slate-700 text-lg leading-relaxed mb-6">
                Modern treatments like <span className="font-semibold text-electric-cyan">gastric balloon</span> and <span className="font-semibold text-electric-cyan">bariatric surgery</span> help reset your metabolism and lower your set point, making sustainable weight loss achievable.
              </p>
              <p className="text-slate-600 italic">
                "We don't just help you lose weight — we help reset your biology for long-term success."
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default WhyDietsFail;
