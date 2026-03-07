import React, { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import GlassCard from './GlassCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart } from 'recharts';
import axios from 'axios';
import { Loader2 } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const MetabolicTimeMachine = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  
  const [formData, setFormData] = useState({
    age: 35,
    height: 170,
    weight: 85,
    has_diabetes: false,
    has_fatty_liver: false,
    has_sleep_apnea: false,
    has_knee_pain: false,
    has_hypertension: false,
  });
  
  const [leadData, setLeadData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
  });

  const handleCalculate = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API}/assessment/calculate`, formData);
      setResult(response.data);
      setStep(3);
    } catch (error) {
      console.error('Assessment error:', error);
      alert('Failed to calculate assessment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCaptureLead = async () => {
    if (!leadData.name || !leadData.phone || !leadData.city) {
      alert('Please fill in all required fields');
      return;
    }
    
    setLoading(true);
    try {
      await axios.post(`${API}/leads/capture`, {
        ...leadData,
        assessment_data: formData,
        assessment_result: result,
      });
      setStep(4);
    } catch (error) {
      console.error('Lead capture error:', error);
      alert('Failed to save your information. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const chartData = result ? result.current_trajectory.map((curr, idx) => ({
    year: curr.year,
    age: curr.age,
    'Current Path': 100 - curr.health_score,
    'Treatment Path': 100 - result.treatment_trajectory[idx].health_score,
  })) : [];

  return (
    <div className="w-full max-w-4xl mx-auto py-16 px-4" id="assessment">
      <div className="text-center mb-12">
        <p className="text-sm font-mono text-electric-cyan uppercase tracking-widest mb-4">Metabolic Time Machine</p>
        <h2 className="text-4xl md:text-5xl font-bold font-manrope text-deep-blue mb-4">
          See Your Future Health
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Our AI-powered assessment reveals your metabolic age and projects your health journey.
        </p>
      </div>

      <GlassCard className="p-8 md:p-12 bg-deep-blue/95 backdrop-blur-2xl border-electric-cyan/20">
        {step === 1 && (
          <div className="space-y-8 animate-slide-up">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-semibold text-white mb-2">Step 1: Basic Information</h3>
              <p className="text-slate-300">Help us understand your current health status</p>
            </div>

            <div className="space-y-6">
              <div>
                <Label className="text-white text-lg mb-3 block">Age: {formData.age} years</Label>
                <Slider
                  value={[formData.age]}
                  onValueChange={(val) => setFormData({ ...formData, age: val[0] })}
                  min={18}
                  max={80}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <Label className="text-white text-lg mb-3 block">Height: {formData.height} cm</Label>
                <Slider
                  value={[formData.height]}
                  onValueChange={(val) => setFormData({ ...formData, height: val[0] })}
                  min={120}
                  max={220}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <Label className="text-white text-lg mb-3 block">Weight: {formData.weight} kg</Label>
                <Slider
                  value={[formData.weight]}
                  onValueChange={(val) => setFormData({ ...formData, weight: val[0] })}
                  min={40}
                  max={200}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>

            <Button
              onClick={() => setStep(2)}
              className="w-full bg-electric-cyan text-deep-blue hover:bg-electric-cyan/90 text-lg py-6 font-semibold"
              data-testid="step-1-next-button"
            >
              Continue to Health Assessment
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-slide-up">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-semibold text-white mb-2">Step 2: Health Conditions</h3>
              <p className="text-slate-300">Select any conditions you currently have</p>
            </div>

            <div className="space-y-4">
              {[
                { key: 'has_diabetes', label: 'Type 2 Diabetes' },
                { key: 'has_fatty_liver', label: 'Fatty Liver Disease' },
                { key: 'has_sleep_apnea', label: 'Sleep Apnea' },
                { key: 'has_knee_pain', label: 'Chronic Knee Pain' },
                { key: 'has_hypertension', label: 'Hypertension (High Blood Pressure)' },
              ].map((condition) => (
                <div key={condition.key} className="flex items-center space-x-3 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                  <Checkbox
                    id={condition.key}
                    checked={formData[condition.key]}
                    onCheckedChange={(checked) => setFormData({ ...formData, [condition.key]: checked })}
                    className="border-white/40 data-[state=checked]:bg-electric-cyan data-[state=checked]:border-electric-cyan"
                    data-testid={`condition-${condition.key}`}
                  />
                  <Label htmlFor={condition.key} className="text-white text-lg cursor-pointer">
                    {condition.label}
                  </Label>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="flex-1 bg-white/10 text-white border-white/20 hover:bg-white/20"
                data-testid="step-2-back-button"
              >
                Back
              </Button>
              <Button
                onClick={handleCalculate}
                disabled={loading}
                className="flex-1 bg-electric-cyan text-deep-blue hover:bg-electric-cyan/90 text-lg py-6 font-semibold"
                data-testid="calculate-metabolic-age-button"
              >
                {loading ? (
                  <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing...</>
                ) : (
                  'Calculate My Metabolic Age'
                )}
              </Button>
            </div>
          </div>
        )}

        {step === 3 && result && (
          <div className="space-y-8 animate-slide-up">
            <div className="text-center mb-8">
              <div className="inline-block px-4 py-1 rounded-full bg-electric-cyan/20 border border-electric-cyan mb-4">
                <p className="text-electric-cyan text-sm font-mono uppercase tracking-wider">AI Analysis Complete</p>
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Your Health Projection</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center">
                <p className="text-slate-300 mb-2">Chronological Age</p>
                <p className="text-5xl font-bold text-white" data-testid="chronological-age">{result.chronological_age}</p>
              </div>
              <div className="p-6 rounded-xl bg-electric-cyan/20 border border-electric-cyan text-center">
                <p className="text-slate-200 mb-2">Metabolic Age</p>
                <p className="text-5xl font-bold text-electric-cyan" data-testid="metabolic-age">{result.metabolic_age}</p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
              <p className="text-slate-300 mb-2 text-center">Obesity Risk Score</p>
              <div className="flex items-center justify-center gap-4">
                <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-electric-cyan to-red-500 transition-all duration-1000"
                    style={{ width: `${result.obesity_risk_score}%` }}
                  />
                </div>
                <p className="text-3xl font-bold text-white" data-testid="obesity-risk-score">{result.obesity_risk_score}/100</p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white/5 border border-white/10">
              <h4 className="text-xl font-semibold text-white mb-4">10-Year Health Trajectory</h4>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="year" stroke="#fff" label={{ value: 'Years from now', position: 'insideBottom', offset: -5, fill: '#fff' }} />
                  <YAxis stroke="#fff" label={{ value: 'Health Score', angle: -90, position: 'insideLeft', fill: '#fff' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0A192F', border: '1px solid #00F2FF', borderRadius: '8px' }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Legend />
                  <Area type="monotone" dataKey="Current Path" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} />
                  <Area type="monotone" dataKey="Treatment Path" stroke="#00F2FF" fill="#00F2FF" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
              <p className="text-slate-300 text-sm mt-4 text-center">
                The red line shows your health trajectory without intervention. The cyan line shows potential improvement with treatment.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-electric-cyan/10 border border-electric-cyan">
              <p className="text-white text-lg leading-relaxed">
                <span className="font-semibold">Our Recommendation:</span> {result.recommendations}
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-white text-center">Get Your Full Health Report</h4>
              <p className="text-slate-300 text-center">Enter your details to receive personalized guidance</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-white mb-2 block">Name *</Label>
                  <Input
                    value={leadData.name}
                    onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
                    placeholder="Your name"
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    data-testid="lead-name-input"
                  />
                </div>
                <div>
                  <Label className="text-white mb-2 block">Phone *</Label>
                  <Input
                    value={leadData.phone}
                    onChange={(e) => setLeadData({ ...leadData, phone: e.target.value })}
                    placeholder="Your phone number"
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    data-testid="lead-phone-input"
                  />
                </div>
                <div>
                  <Label className="text-white mb-2 block">Email</Label>
                  <Input
                    value={leadData.email}
                    onChange={(e) => setLeadData({ ...leadData, email: e.target.value })}
                    placeholder="your.email@example.com"
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    data-testid="lead-email-input"
                  />
                </div>
                <div>
                  <Label className="text-white mb-2 block">City *</Label>
                  <Input
                    value={leadData.city}
                    onChange={(e) => setLeadData({ ...leadData, city: e.target.value })}
                    placeholder="Your city"
                    className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    data-testid="lead-city-input"
                  />
                </div>
              </div>

              <Button
                onClick={handleCaptureLead}
                disabled={loading}
                className="w-full bg-electric-cyan text-deep-blue hover:bg-electric-cyan/90 text-lg py-6 font-semibold mt-4"
                data-testid="submit-lead-button"
              >
                {loading ? (
                  <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Submitting...</>
                ) : (
                  'Get My Full Health Report'
                )}
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center space-y-6 animate-slide-up py-12">
            <div className="w-20 h-20 bg-electric-cyan/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-electric-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-white">Thank You!</h3>
            <p className="text-slate-300 text-lg max-w-md mx-auto">
              Your health assessment has been saved. Our medical coordinator will contact you shortly to discuss your personalized treatment plan.
            </p>
            <div className="pt-8">
              <Button
                onClick={() => {
                  setStep(1);
                  setResult(null);
                  setFormData({
                    age: 35,
                    height: 170,
                    weight: 85,
                    has_diabetes: false,
                    has_fatty_liver: false,
                    has_sleep_apnea: false,
                    has_knee_pain: false,
                    has_hypertension: false,
                  });
                  setLeadData({ name: '', phone: '', email: '', city: '' });
                }}
                className="bg-electric-cyan text-deep-blue hover:bg-electric-cyan/90 px-8 py-3"
                data-testid="start-new-assessment-button"
              >
                Start New Assessment
              </Button>
            </div>
          </div>
        )}
      </GlassCard>

      {step < 3 && (
        <div className="mt-6 text-center">
          <p className="text-slate-500 text-sm">🔒 No pressure. No judgment. Just science-backed guidance.</p>
        </div>
      )}
    </div>
  );
};

export default MetabolicTimeMachine;