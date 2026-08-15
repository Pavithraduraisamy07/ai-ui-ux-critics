import React, { useEffect, useState } from 'react';
import { Sparkles, CheckCircle2, Loader2, ShieldCheck, Eye, Palette, Layout } from 'lucide-react';

interface LoadingPageProps {
  previewUrl?: string | null;
}

export const AnalysisLoadingPage: React.FC<LoadingPageProps> = ({ previewUrl }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);

  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStep(2), 1200);
    const timer2 = setTimeout(() => setCurrentStep(3), 2500);
    const timer3 = setTimeout(() => setCurrentStep(4), 3800);
    const timer4 = setTimeout(() => setCurrentStep(5), 5000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  const steps = [
    { id: 1, label: 'Image uploaded & preprocessed', icon: ShieldCheck },
    { id: 2, label: 'Inspecting visual design & visual weight', icon: Palette },
    { id: 3, label: 'Evaluating usability & navigation flow', icon: Eye },
    { id: 4, label: 'Checking accessibility & contrast ratios', icon: Layout },
    { id: 5, label: 'Generating actionable AI recommendations', icon: Sparkles },
  ];

  return (
    <div className="min-h-[75vh] flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-3xl border border-gray-200/80 p-8 shadow-xl space-y-8 text-center">
        <div className="relative mx-auto h-20 w-20 flex items-center justify-center rounded-3xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-300">
          <Sparkles className="h-10 w-10 animate-pulse" />
          <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center">
            <Loader2 className="h-3.5 w-3.5 text-white animate-spin" />
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-gray-900">
            AI is analyzing your interface...
          </h2>
          <p className="text-xs text-gray-500">
            Groq Vision AI is evaluating your design across 12 core UX heuristics.
          </p>
        </div>

        {/* Progress Checklist */}
        <div className="space-y-3 text-left border border-purple-50 bg-purple-50/30 p-5 rounded-2xl">
          {steps.map((step) => {
            const isDone = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            const Icon = step.icon;

            return (
              <div key={step.id} className="flex items-center gap-3">
                {isDone ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                ) : isCurrent ? (
                  <Loader2 className="h-5 w-5 text-purple-600 animate-spin flex-shrink-0" />
                ) : (
                  <div className="h-5 w-5 rounded-full border border-gray-300 flex-shrink-0" />
                )}

                <span
                  className={`text-xs font-medium ${
                    isDone
                      ? 'text-gray-900 font-semibold'
                      : isCurrent
                      ? 'text-purple-700 font-bold'
                      : 'text-gray-400'
                  }`}
                >
                  {isDone ? '✓ ' : ''}{step.label}
                </span>
              </div>
            );
          })}
        </div>

        {previewUrl && (
          <div className="pt-2">
            <div className="h-28 w-full max-w-xs mx-auto rounded-xl border border-gray-200 overflow-hidden bg-gray-50 relative opacity-70">
              <img src={previewUrl} alt="Analyzing UI Preview" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 via-transparent to-transparent flex items-end justify-center p-2">
                <span className="text-[10px] font-mono text-white bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm">
                  Scanning viewport elements...
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
