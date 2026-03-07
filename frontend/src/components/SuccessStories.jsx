import React from 'react';
import GlassCard from './GlassCard';
import { TrendingDown, Heart, Activity } from 'lucide-react';

const SuccessStories = () => {
  const stories = [
    {
      name: 'Priya S.',
      age: 42,
      city: 'Bangalore',
      weightLoss: '28 kg',
      treatment: 'Bariatric Surgery',
      story: 'After struggling with obesity for 15 years and developing diabetes, I decided to take control of my health. Dr Prem Kumar guided me through the entire journey with compassion and expertise. Six months post-surgery, I have lost 28 kg and my diabetes is in remission!',
      improvements: ['Diabetes in remission', 'Blood pressure normalized', 'Increased mobility'],
      icon: TrendingDown,
    },
    {
      name: 'Rajesh M.',
      age: 38,
      city: 'Bangalore',
      weightLoss: '15 kg',
      treatment: 'Gastric Balloon',
      story: 'I was hesitant about surgery, so Dr Prem Kumar recommended the Allurion Gastric Balloon. It was the perfect choice for me. The non-surgical approach gave me the confidence to start my weight loss journey, and I lost 15 kg in 6 months. My sleep apnea has improved significantly.',
      improvements: ['Sleep apnea improved', 'Energy levels increased', 'Snoring reduced'],
      icon: Heart,
    },
    {
      name: 'Anjali K.',
      age: 35,
      city: 'Bangalore',
      weightLoss: '32 kg',
      treatment: 'Bariatric Surgery',
      story: 'My metabolic age was 50 at just 35 years old. That assessment shocked me into action. Dr Prem Kumar performed my surgery with such precision and care. Today, one year later, I have lost 32 kg, my knee pain is gone, and I can play with my children without getting tired.',
      improvements: ['Knee pain eliminated', 'Fatty liver reversed', 'Life quality transformed'],
      icon: Activity,
    },
  ];

  return (
    <div className="w-full py-20 px-4 bg-white" id="success-stories">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-electric-cyan uppercase tracking-widest mb-4">Patient Success Stories</p>
          <h2 className="text-4xl md:text-5xl font-bold font-manrope text-deep-blue mb-6">
            Real People, Real Results
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Discover how our patients transformed their health and reclaimed their lives through evidence-based weight loss treatment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, index) => {
            const Icon = story.icon;
            return (
              <GlassCard key={index} className="p-8" data-testid={`success-story-${index}`}>
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-deep-blue">{story.name}</h3>
                    <p className="text-sm text-slate-500">{story.age} years • {story.city}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-electric-cyan/20 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-electric-cyan" />
                  </div>
                </div>

                <div className="mb-6">
                  <div className="inline-block px-4 py-2 rounded-full bg-deep-blue text-white text-sm font-semibold mb-2">
                    {story.weightLoss} Lost
                  </div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">{story.treatment}</p>
                </div>

                <p className="text-slate-600 leading-relaxed mb-6 italic">
                  "{story.story}"
                </p>

                <div className="space-y-2">
                  <p className="text-sm font-semibold text-deep-blue mb-2">Health Improvements:</p>
                  <ul className="space-y-1">
                    {story.improvements.map((improvement, idx) => (
                      <li key={idx} className="text-sm text-slate-600 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-electric-cyan" />
                        {improvement}
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm">
            *Individual results may vary. These testimonials reflect real patient experiences and outcomes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SuccessStories;
