import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  Award,
  Clock,
  Trash2,
  Printer,
  Share2,
  Loader2,
  Eye,
  ShieldAlert,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { api } from '../services/api';
import { AnalysisResult } from '../types';

export const AnalysisReportPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [report, setReport] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useEffect(() => {
    if (id) {
      fetchReport(id);
    }
  }, [id]);

  const fetchReport = async (reportId: string) => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.getAnalysisById(reportId);
      if (res.success && res.data) {
        setReport(res.data);
      } else {
        throw new Error(res.message || 'Report not found');
      }
    } catch (err: any) {
      console.error('Failed to load report:', err);
      setError(err.message || 'Could not load report');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!id || !window.confirm('Are you sure you want to delete this UI/UX analysis report?')) return;
    try {
      setIsDeleting(true);
      await api.deleteAnalysis(id);
      navigate('/history');
    } catch (err: any) {
      alert(err.message || 'Failed to delete report');
      setIsDeleting(false);
    }
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return { label: 'Excellent', color: 'bg-emerald-100 text-emerald-800 border-emerald-300', text: 'text-emerald-600' };
    if (score >= 80) return { label: 'Very Good', color: 'bg-purple-100 text-purple-800 border-purple-300', text: 'text-purple-600' };
    if (score >= 70) return { label: 'Good', color: 'bg-blue-100 text-blue-800 border-blue-300', text: 'text-blue-600' };
    if (score >= 60) return { label: 'Needs Improvement', color: 'bg-amber-100 text-amber-800 border-amber-300', text: 'text-amber-600' };
    return { label: 'Poor', color: 'bg-red-100 text-red-800 border-red-300', text: 'text-red-600' };
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'low':
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'medium':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'low':
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
          <Loader2 className="h-8 w-8 text-purple-600 animate-spin" />
          <p className="text-sm text-gray-600 font-medium">Loading analysis report...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !report) {
    return (
      <DashboardLayout>
        <div className="max-w-xl mx-auto py-12 text-center space-y-4">
          <div className="h-12 w-12 rounded-2xl bg-red-50 text-red-500 mx-auto flex items-center justify-center">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Report Not Found</h2>
          <p className="text-xs text-gray-500">{error || 'The requested analysis report could not be found.'}</p>
          <div>
            <Link
              to="/history"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 text-xs font-semibold text-white hover:bg-purple-700"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to History</span>
            </Link>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const scoreInterpretation = getScoreBadge(report.overallScore);

  const radarData = [
    { subject: 'Visual Design', score: report.visualDesignScore, fullMark: 100 },
    { subject: 'Usability', score: report.usabilityScore, fullMark: 100 },
    { subject: 'Accessibility', score: report.accessibilityScore, fullMark: 100 },
    { subject: 'Layout', score: report.layoutScore, fullMark: 100 },
    { subject: 'Typography', score: report.typographyScore, fullMark: 100 },
    { subject: 'Color', score: report.colorScore, fullMark: 100 },
  ];

  const barData = [
    { name: 'Visual', score: report.visualDesignScore },
    { name: 'Usability', score: report.usabilityScore },
    { name: 'Access.', score: report.accessibilityScore },
    { name: 'Layout', score: report.layoutScore },
    { name: 'Type', score: report.typographyScore },
    { name: 'Color', score: report.colorScore },
  ];

  const scoreCards = [
    { title: 'Visual Design', score: report.visualDesignScore, desc: 'Evaluates layout symmetry, grid alignment, visual contrast, and aesthetic consistency.' },
    { title: 'Usability', score: report.usabilityScore, desc: 'Measures user flow clarity, navigation visibility, touch target sizing, and task friction.' },
    { title: 'Accessibility', score: report.accessibilityScore, desc: 'Audits WCAG AA color contrast compliance, text legibility, and visual element hierarchy.' },
    { title: 'Layout', score: report.layoutScore, desc: 'Inspects section spacing, negative space balance, margin consistency, and alignment.' },
    { title: 'Typography', score: report.typographyScore, desc: 'Assesses font scaling ratios, line-height readability, tracking, and heading contrast.' },
    { title: 'Color', score: report.colorScore, desc: 'Reviews palette harmony, primary CTA weight, background tone, and visual saturation.' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-6xl mx-auto">
        {/* Navigation & Header Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link
            to="/history"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-purple-600 transition-colors"
            id="btn-back-history"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to History</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
              title="Print / Save PDF"
              id="btn-print-report"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Print Report</span>
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200 bg-red-50 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
              title="Delete Report"
              id="btn-delete-report"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Delete</span>
            </button>
          </div>
        </div>

        {/* Top Overview Section */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-[10px] font-black uppercase tracking-widest">
                  UI/UX Audit Report
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  {new Date(report.createdAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
                Interface Evaluation Report
              </h1>
              <p className="text-xs font-mono text-slate-400">ID: {report.id}</p>
            </div>

            {/* Score Badge Card */}
            <div className="flex items-center gap-5 bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <div className="text-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">Overall Rating</span>
                <span className="text-4xl font-black text-violet-600 tracking-tight">
                  {report.overallScore}<span className="text-lg text-slate-400 font-normal">/100</span>
                </span>
              </div>
              <div className="h-10 w-px bg-slate-200" />
              <div>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border ${scoreInterpretation.color}`}>
                  {scoreInterpretation.label}
                </span>
                <p className="text-[11px] font-medium text-slate-500 mt-1 max-w-[140px]">
                  Multimodal vision analysis
                </p>
              </div>
            </div>
          </div>

          {/* Screenshot Preview & Executive Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-900/5 p-3 overflow-hidden shadow-inner h-full flex items-center justify-center">
                <img
                  src={report.imagePath}
                  alt="Analyzed interface screenshot"
                  className="max-h-[300px] w-auto object-contain rounded-xl shadow-md"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-violet-600 flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Executive Summary
                </h3>
                <p className="text-sm font-medium text-slate-700 leading-relaxed bg-slate-50 p-5 rounded-2xl border border-slate-100">
                  {report.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-violet-50 rounded-2xl border border-violet-100 flex items-center gap-2.5">
                  <ShieldAlert className="h-4 w-4 text-violet-600" />
                  <span className="text-slate-700"><strong>{report.issues.length}</strong> Key Issues</span>
                </div>
                <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-2.5">
                  <Lightbulb className="h-4 w-4 text-emerald-600" />
                  <span className="text-slate-700"><strong>{report.suggestions.length}</strong> Recommendations</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Strategic Strengths & Quick Fixes Highlights (Matching Theme Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Strengths Card */}
          <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-800">Strategic Strengths</span>
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            </div>
            <div className="space-y-2.5">
              {report.strengths.slice(0, 4).map((str, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs font-semibold text-emerald-950 bg-white/80 p-3 rounded-xl border border-emerald-200/60">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{str}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Fixes Card */}
          <div className="bg-violet-600 p-6 rounded-3xl shadow-xl shadow-violet-100 text-white space-y-4">
            <div className="flex items-center justify-between border-b border-violet-500 pb-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-violet-200">Priority AI Fixes</span>
              <Sparkles className="h-5 w-5 text-violet-200" />
            </div>
            <div className="space-y-3">
              {report.suggestions.slice(0, 3).map((sug, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="text-lg font-black italic text-violet-300">0{idx + 1}</span>
                  <div>
                    <h4 className="text-xs font-bold">{sug.title}</h4>
                    <p className="text-[11px] text-violet-100 leading-snug">{sug.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Score Cards Grid */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Dimension Score Breakdown</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {scoreCards.map((card) => {
              const badge = getScoreBadge(card.score);
              return (
                <div key={card.title} className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-gray-900">{card.title}</h3>
                    <span className={`text-xs font-extrabold ${badge.text}`}>
                      {card.score}/100
                    </span>
                  </div>

                  <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-2.5 rounded-full transition-all duration-500 ${
                        card.score >= 80 ? 'bg-purple-600' : card.score >= 70 ? 'bg-indigo-600' : 'bg-amber-500'
                      }`}
                      style={{ width: `${card.score}%` }}
                    />
                  </div>

                  <p className="text-xs text-gray-500 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Radar Chart */}
          <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
            <div>
              <h3 className="text-base font-bold text-gray-900">UI/UX Radar Overview</h3>
              <p className="text-xs text-gray-500">Multimodal score distribution across core heuristics</p>
            </div>
            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b5563', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <Radar
                    name="UI/UX Score"
                    dataKey="score"
                    stroke="#8b5cf6"
                    fill="#8b5cf6"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
            <div>
              <h3 className="text-base font-bold text-gray-900">Dimension Comparison</h3>
              <p className="text-xs text-gray-500">Relative score levels per category</p>
            </div>
            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#6b7280' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e5e7eb', fontSize: '12px' }}
                  />
                  <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                    {barData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.score >= 85 ? '#8b5cf6' : entry.score >= 75 ? '#6366f1' : '#f59e0b'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Strengths Section */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-emerald-600">
            <CheckCircle2 className="h-5 w-5" />
            <h3 className="text-lg font-bold text-gray-900">Design Strengths</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {report.strengths.map((str, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3.5 bg-emerald-50/50 rounded-xl border border-emerald-100/80 text-xs text-gray-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{str}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Issues Section */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-amber-600">
            <AlertTriangle className="h-5 w-5" />
            <h3 className="text-lg font-bold text-gray-900">Detected Issues ({report.issues.length})</h3>
          </div>

          <div className="space-y-4">
            {report.issues.map((issue, idx) => (
              <div key={idx} className="p-5 rounded-2xl border border-gray-200 bg-gray-50/50 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-gray-900">{issue.title}</h4>
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border ${getSeverityBadge(issue.severity)}`}>
                    {issue.severity} Severity
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{issue.description}</p>
                <div className="p-3 bg-purple-50/80 rounded-xl border border-purple-100 text-xs text-purple-900">
                  <span className="font-bold text-purple-700">Recommendation: </span>
                  {issue.recommendation}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Suggestions Section */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-purple-600">
            <Lightbulb className="h-5 w-5" />
            <h3 className="text-lg font-bold text-gray-900">Actionable Suggestions ({report.suggestions.length})</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {report.suggestions.map((sug, idx) => (
              <div key={idx} className="p-5 rounded-2xl border border-purple-100 bg-purple-50/20 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-gray-900">{sug.title}</h4>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getPriorityBadge(sug.priority)}`}>
                    {sug.priority} Priority
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{sug.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
