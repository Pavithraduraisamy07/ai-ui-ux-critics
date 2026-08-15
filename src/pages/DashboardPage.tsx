import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  BarChart2,
  Award,
  Clock,
  ArrowRight,
  Sparkles,
  Eye,
  FileCheck,
  AlertCircle,
  Loader2,
  Trash2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { DashboardStats, AnalysisResult } from '../types';
import { DashboardLayout } from '../layouts/DashboardLayout';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.getProfile();
      if (res.success && res.data) {
        setStats(res.data.stats);
      }
    } catch (err: any) {
      console.error('Failed to load dashboard statistics:', err);
      setError(err.message || 'Could not load statistics');
    } finally {
      setLoading(false);
    }
  };

  const getScoreBadgeColor = (score: number) => {
    if (score >= 90) return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (score >= 80) return 'bg-purple-100 text-purple-800 border-purple-200';
    if (score >= 70) return 'bg-blue-100 text-blue-800 border-blue-200';
    if (score >= 60) return 'bg-amber-100 text-amber-800 border-amber-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  const getScoreInterpretation = (score: number) => {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Very Good';
    if (score >= 70) return 'Good';
    if (score >= 60) return 'Needs Improvement';
    return 'Poor';
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Banner & Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-slate-900 p-6 sm:p-8 rounded-3xl text-white shadow-xl">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-[10px] font-black uppercase tracking-widest text-violet-400 border border-slate-700">
              <Sparkles className="h-3.5 w-3.5 text-violet-400" />
              <span>Multimodal Vision AI</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Welcome back, {user?.name || 'Designer'}
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm max-w-lg">
              Upload interface screenshots to analyze visual balance, usability flow, and accessibility contrast.
            </p>
          </div>

          <div>
            <Link
              to="/analysis"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-xs font-bold text-white shadow-lg shadow-violet-500/25 transition-all hover:bg-violet-700"
              id="btn-dashboard-new-analysis"
            >
              <Plus className="h-4 w-4" />
              <span>+ New Analysis</span>
            </Link>
          </div>
        </div>

        {/* Statistics Cards */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 rounded-3xl bg-slate-100 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Analyses</span>
                <p className="text-3xl font-black text-slate-800">{stats?.totalAnalyses || 0}</p>
                <p className="text-[11px] font-medium text-slate-400">Evaluated designs</p>
              </div>
              <div className="h-12 w-12 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100">
                <FileCheck className="h-6 w-6" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Average Score</span>
                <p className="text-3xl font-black text-slate-800">
                  {stats?.averageScore ? `${stats.averageScore}/100` : 'N/A'}
                </p>
                <p className="text-[11px] font-medium text-slate-400">Across all uploaded UIs</p>
              </div>
              <div className="h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                <BarChart2 className="h-6 w-6" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Best Rating</span>
                <p className="text-3xl font-black text-slate-800">
                  {stats?.bestScore ? `${stats.bestScore}/100` : 'N/A'}
                </p>
                <p className="text-[11px] font-medium text-slate-400">Highest rated interface</p>
              </div>
              <div className="h-12 w-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100">
                <Award className="h-6 w-6" />
              </div>
            </div>
          </div>
        )}

        {/* Recent Analyses Section */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="space-y-0.5">
              <h2 className="text-base font-bold text-slate-800">Recent Analyses</h2>
              <p className="text-xs font-medium text-slate-400">Your latest AI UI/UX feedback reports</p>
            </div>
            <Link
              to="/history"
              className="inline-flex items-center gap-1 text-xs font-bold text-violet-600 hover:text-violet-700"
              id="link-dashboard-view-all"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="p-8 text-center">
              <Loader2 className="h-6 w-6 text-purple-600 animate-spin mx-auto" />
              <p className="text-xs text-gray-500 mt-2">Loading recent analyses...</p>
            </div>
          ) : !stats?.recentAnalyses || stats.recentAnalyses.length === 0 ? (
            <div className="p-12 text-center space-y-4">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Eye className="h-6 w-6" />
              </div>
              <div className="space-y-1 max-w-sm mx-auto">
                <h3 className="text-base font-bold text-gray-900">No analyses yet</h3>
                <p className="text-xs text-gray-500">
                  Upload your first screenshot to generate an instant AI UI/UX evaluation report.
                </p>
              </div>
              <div>
                <Link
                  to="/analysis"
                  className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-purple-700"
                  id="btn-empty-start-analysis"
                >
                  <Plus className="h-4 w-4" />
                  <span>Start First Analysis</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {stats.recentAnalyses.map((item) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50/60 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-20 flex-shrink-0 rounded-xl border border-gray-200 overflow-hidden bg-gray-100 relative group">
                      <img
                        src={item.imagePath}
                        alt="UI Screenshot preview"
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          // Fallback preview
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-gray-900">
                          UI Review #{item.id.substring(4, 10)}
                        </span>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${getScoreBadgeColor(
                            item.overallScore
                          )}`}
                        >
                          Score: {item.overallScore} • {getScoreInterpretation(item.overallScore)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-1 max-w-md">
                        {item.summary}
                      </p>
                      <div className="flex items-center gap-2 text-[11px] text-gray-400">
                        <Clock className="h-3 w-3" />
                        <span>{new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link
                      to={`/report/${item.id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-700 shadow-sm hover:bg-gray-50 hover:border-gray-300"
                    >
                      <Eye className="h-3.5 w-3.5 text-purple-600" />
                      <span>View Report</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};
