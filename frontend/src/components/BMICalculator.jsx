import React, { useState } from 'react';
import GlassCard from './GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calculator } from 'lucide-react';
import { metaPixelEvents } from '@/utils/metaPixel';

const BMICalculator = ({ onComplete }) => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState(null);

  const calculateBMI = () => {
    if (!height || !weight) return;
    
    metaPixelEvents.startBMICalculation();
    
    const heightInM = parseFloat(height) / 100;
    const weightInKg = parseFloat(weight);
    const bmi = (weightInKg / (heightInM * heightInM)).toFixed(1);
    
    let category = '';
    let categoryColor = '';
    let recommendation = '';
    
    if (bmi < 18.5) {
      category = 'Underweight';
      categoryColor = 'text-blue-500';
      recommendation = 'Consult with a nutritionist for healthy weight gain strategies.';
    } else if (bmi < 25) {
      category = 'Normal Weight';
      categoryColor = 'text-green-500';
      recommendation = 'Maintain your healthy lifestyle with balanced diet and regular exercise.';
    } else if (bmi < 30) {
      category = 'Overweight';
      categoryColor = 'text-yellow-500';
      recommendation = 'Consider metabolic coaching and lifestyle optimization to prevent progression.';
    } else if (bmi < 35) {
      category = 'Class I Obesity';
      categoryColor = 'text-orange-500';
      recommendation = 'The Allurion Gastric Balloon may be an excellent non-surgical option for you.';
    } else if (bmi < 40) {
      category = 'Class II Obesity';
      categoryColor = 'text-red-500';
      recommendation = 'You may benefit from bariatric surgery for significant long-term weight loss.';
    } else {
      category = 'Class III Obesity';
      categoryColor = 'text-red-700';
      recommendation = 'Bariatric surgery can provide life-changing metabolic improvements and weight loss.';
    }
    
    setResult({ bmi, category, categoryColor, recommendation });
    
    // Track BMI completion
    metaPixelEvents.completeBMICalculation(parseFloat(bmi), category);
  };

  return (
    <GlassCard className="p-8 max-w-2xl mx-auto mb-12" data-testid="bmi-calculator">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-electric-cyan/20 flex items-center justify-center">
          <Calculator className="w-6 h-6 text-electric-cyan" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-deep-blue">Quick BMI Check</h3>
          <p className="text-slate-600 text-sm">Calculate your Body Mass Index in seconds</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <Label className="text-deep-blue mb-2 block">Height (cm)</Label>
          <Input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="170"
            className="text-lg"
            data-testid="bmi-height-input"
          />
        </div>
        <div>
          <Label className="text-deep-blue mb-2 block">Weight (kg)</Label>
          <Input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="75"
            className="text-lg"
            data-testid="bmi-weight-input"
          />
        </div>
      </div>

      {!result ? (
        <Button
          onClick={calculateBMI}
          disabled={!height || !weight}
          className="w-full bg-electric-cyan text-deep-blue hover:bg-electric-cyan/90 text-lg py-6 font-semibold"
          data-testid="calculate-bmi-button"
        >
          Calculate BMI
        </Button>
      ) : (
        <div className="space-y-6 animate-slide-up">
          <div className="text-center p-6 rounded-xl bg-gradient-to-br from-electric-cyan/10 to-electric-cyan/5 border-2 border-electric-cyan">
            <p className="text-slate-600 mb-2">Your BMI</p>
            <p className="text-6xl font-bold text-deep-blue mb-2" data-testid="bmi-result">{result.bmi}</p>
            <p className={`text-xl font-semibold ${result.categoryColor}`}>{result.category}</p>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <p className="text-slate-700 leading-relaxed">
              <span className="font-semibold">Recommendation:</span> {result.recommendation}
            </p>
          </div>

          <div className="text-center pt-4 border-t border-slate-200">
            <p className="text-deep-blue font-semibold mb-4 text-lg">
              ⚡ Want to see how your weight may affect your future health?
            </p>
            <Button
              onClick={() => {
                metaPixelEvents.startMetabolicAssessment();
                setHeight('');
                setWeight('');
                setResult(null);
                if (onComplete) onComplete({ height: parseFloat(height), weight: parseFloat(weight), bmi: parseFloat(result.bmi), category: result.category });
              }}
              className="bg-deep-blue text-white hover:bg-deep-blue/90 px-8 py-6 text-lg font-semibold"
              data-testid="proceed-to-full-assessment"
            >
              Get My Complete Metabolic Health Report
            </Button>
          </div>
        </div>
      )}
    </GlassCard>
  );
};

export default BMICalculator;
