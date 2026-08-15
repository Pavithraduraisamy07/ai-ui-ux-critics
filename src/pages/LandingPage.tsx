import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import {
  Sparkles,
  ArrowRight,
  Eye,
  CheckCircle2,
  Zap,
  ShieldCheck,
  BarChart3,
  Search,
  Layout,
  Palette,
  Type,
  MousePointerClick,
  Check,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LandingPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] font-sans flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 lg:pt-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-widest text-violet-800 border border-violet-200">
              <Sparkles className="h-3.5 w-3.5 text-violet-600" />
              <span>Next-Gen Multimodal Vision AI</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.12]">
              Critique Your UI with <span className="text-violet-600">AI Precision</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
              Upload your interface screenshot and receive instant, professional UI/UX critique powered by multimodal vision AI.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                to={isAuthenticated ? "/analysis" : "/register"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-8 py-3.5 text-xs font-bold text-white shadow-lg shadow-violet-500/25 transition-all hover:bg-violet-700"
                id="btn-hero-start"
              >
                Start Free Analysis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#demo-preview"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-8 py-3.5 text-xs font-bold text-slate-700 shadow-sm transition-all hover:bg-slate-50"
                id="btn-hero-demo"
              >
                View Demo Report
              </a>
            </div>

            <p className="text-[11px] font-medium text-slate-400">
              No credit card required • Instant evaluation in under 10 seconds
            </p>
          </div>

          {/* Hero Visual Mockup */}
          <div id="demo-preview" className="mt-12 sm:mt-16 relative mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-3 sm:p-5 shadow-xl">
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:p-6 space-y-6">
              {/* Fake Dashboard Header */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-amber-400" />
                  <div className="h-3 w-3 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-xs font-mono text-slate-400">report_landing_page_review.pdf</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-emerald-100 border border-emerald-200 px-3 py-0.5 text-xs font-black text-emerald-800">
                    88 / 100 • Very Good
                  </span>
                </div>
              </div>

              {/* Mockup Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Visual Design</span>
                    <span className="text-sm font-black text-violet-600">92/100</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-violet-600 h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                  <p className="text-xs text-slate-500">Excellent layout balance and harmonious color contrast.</p>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Usability</span>
                    <span className="text-sm font-black text-blue-600">86/100</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '86%' }}></div>
                  </div>
                  <p className="text-xs text-slate-500">Intuitive navigation bar and clear call-to-action buttons.</p>
                </div>

                <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Accessibility</span>
                    <span className="text-sm font-black text-emerald-600">84/100</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-emerald-600 h-2 rounded-full" style={{ width: '84%' }}></div>
                  </div>
                  <p className="text-xs text-slate-500">Text legibility is strong with proper contrast ratios.</p>
                </div>
              </div>

              {/* Mockup Issue Preview */}
              <div className="bg-amber-50/50 rounded-2xl p-4 border border-amber-200 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-black bg-amber-100 text-amber-800 uppercase">
                    Medium Severity
                  </span>
                  <h4 className="text-xs font-bold text-slate-800">Button Padding & Touch Target Size</h4>
                </div>
                <p className="text-xs text-slate-600">
                  Primary button height is 38px. Increasing height to 44px ensures comfortable touch targets on mobile viewports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-violet-600">Platform Features</h2>
            <p className="text-2xl font-black text-slate-800 sm:text-3xl tracking-tight">
              Comprehensive UI/UX Evaluation Capabilities
            </p>
            <p className="text-slate-500 text-xs sm:text-sm">
              Everything you need to audit website interfaces, dashboards, and mobile applications in seconds.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-800">AI-Powered UI Analysis</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Uses Groq Vision AI to analyze layout, typography, alignment, and visual weight instantly.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-800">Accessibility Review</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Audits color contrast, focus boundaries, font sizes, and WCAG AA legibility guidelines.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
                <MousePointerClick className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-800">Usability Evaluation</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Identifies friction points, ambiguous navigation labels, and call-to-action visibility issues.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center border border-pink-100">
                <Palette className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-800">Visual Design Analysis</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Evaluates color harmony, whitespace consistency, border radius rules, and visual balance.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-800">Actionable Suggestions</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Get specific recommendations prioritized by high, medium, and low impact on conversion.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center border border-slate-200">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-800">Analysis History</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Track design improvements over time and revisit past reviews in your personal dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-violet-600">Simple Workflow</h2>
            <p className="text-2xl font-black text-slate-800 sm:text-3xl tracking-tight">
              How AI UI/UX Critics Works
            </p>
            <p className="text-slate-500 text-xs sm:text-sm">
              Four simple steps from screenshot to actionable design improvements.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-violet-600 text-white font-black text-lg flex items-center justify-center shadow-md shadow-violet-200">
                1
              </div>
              <h3 className="text-sm font-bold text-slate-800">Upload Screenshot</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Drag and drop your interface screenshot (PNG, JPG, WEBP max 10MB).
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-violet-600 text-white font-black text-lg flex items-center justify-center shadow-md shadow-violet-200">
                2
              </div>
              <h3 className="text-sm font-bold text-slate-800">AI Vision Scan</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Multimodal vision AI scans layout, contrast, typography, and spacing.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-violet-600 text-white font-black text-lg flex items-center justify-center shadow-md shadow-violet-200">
                3
              </div>
              <h3 className="text-sm font-bold text-slate-800">Detailed Critique</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Review scores, radar charts, prioritized issues, and strengths.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-violet-600 text-white font-black text-lg flex items-center justify-center shadow-md shadow-violet-200">
                4
              </div>
              <h3 className="text-sm font-bold text-slate-800">Iterate & Improve</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Apply actionable suggestions to boost conversion and usability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About & CTA Banner */}
      <section id="about" className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl bg-slate-900 p-8 sm:p-12 text-white text-center space-y-6 shadow-xl">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Ready to elevate your digital interface?
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-xs sm:text-sm leading-relaxed">
            AI-powered design feedback for better digital experiences. Join designers, developers, and product managers today.
          </p>
          <div className="pt-2">
            <Link
              to={isAuthenticated ? "/analysis" : "/register"}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-8 py-3.5 text-xs font-bold text-white shadow-lg shadow-violet-500/25 transition-all hover:bg-violet-700"
              id="btn-cta-get-started"
            >
              Get Started Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
