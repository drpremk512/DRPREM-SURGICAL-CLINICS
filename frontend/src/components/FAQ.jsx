import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import GlassCard from './GlassCard';

const FAQ = () => {
  const faqs = [
    {
      question: 'Is bariatric surgery safe?',
      answer: 'Yes, modern bariatric surgery is very safe with a complication rate lower than many common surgeries like gallbladder removal or hip replacement. We use minimally invasive laparoscopic techniques, which reduce risks and speed recovery. Dr Prem Kumar has performed hundreds of successful procedures with excellent safety records.',
    },
    {
      question: 'Will I regain weight after treatment?',
      answer: 'Weight maintenance depends on lifestyle changes and ongoing support. With bariatric surgery, patients typically maintain 60-70% of their excess weight loss long-term. Our comprehensive metabolic monitoring program helps you sustain your results through continuous tracking and support.',
    },
    {
      question: 'How long is the recovery period?',
      answer: 'For the Allurion Gastric Balloon, recovery is typically 1-2 days with minimal discomfort. For bariatric surgery, most patients return to normal activities within 1-2 weeks. The laparoscopic approach we use results in faster healing and less pain compared to traditional open surgery.',
    },
    {
      question: 'Is the gastric balloon painful?',
      answer: 'The Allurion Gastric Balloon is placed endoscopically without any incisions, so there is no surgical pain. Some patients experience mild nausea or discomfort for the first few days as they adjust to the balloon, but this typically resolves quickly. Our team provides comprehensive support during the adjustment period.',
    },
    {
      question: 'Will my insurance cover the treatment?',
      answer: 'Many insurance companies do cover bariatric surgery and related treatments for patients who meet specific criteria. Our team will assist you in understanding your insurance benefits and help with the approval process. We also offer flexible payment plans and EMI options to make treatment accessible.',
    },
    {
      question: 'Am I a candidate for bariatric surgery?',
      answer: 'Generally, you may be a candidate if your BMI is 35 or higher, or BMI 30+ with obesity-related health conditions like diabetes or hypertension. However, the best way to know is through a comprehensive evaluation. Use our Metabolic Time Machine above to get an initial assessment, and then consult with Dr Prem Kumar for personalized guidance.',
    },
    {
      question: 'What results can I expect from the gastric balloon?',
      answer: 'The Allurion Gastric Balloon typically helps patients lose 10-15% of their total body weight over a 6-month period. Results vary based on individual commitment to lifestyle changes. The balloon serves as a tool to help initiate weight loss and establish healthier eating habits.',
    },
    {
      question: 'Do I need to follow a special diet after treatment?',
      answer: 'Yes, dietary modifications are an important part of successful weight loss. After bariatric surgery, you will progress through different diet stages and eventually adopt a healthy, balanced eating pattern. Our team provides detailed nutritional guidance and ongoing support to help you succeed.',
    },
  ];

  return (
    <div className="w-full py-20 px-4 bg-clinical-light" id="faq">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-electric-cyan uppercase tracking-widest mb-4">Common Questions</p>
          <h2 className="text-4xl md:text-5xl font-bold font-manrope text-deep-blue mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600">
            Get answers to common concerns about weight loss treatments
          </p>
        </div>

        <GlassCard className="p-8 md:p-12">
          <Accordion type="single" collapsible className="w-full" data-testid="faq-accordion">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-semibold text-deep-blue hover:text-electric-cyan">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </GlassCard>
      </div>
    </div>
  );
};

export default FAQ;
