import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  History,
  Search,
  Eye,
  Trash2,
  Clock,
  Plus,
  Loader2,
  Filter,
} from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { api } from '../services/api';
import { AnalysisResult } from '../types';

export const HistoryPage: React.FC = () => {
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [minScoreFilter, setMinScoreFilter] = useState<number>(0);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.getHistory();
      if (res.success && res.data) {
        setHistory(res.data);
      }
    } catch (err: any) {
      console.error('Error fetching history:', err);
      setError(err.message || 'Failed to load analysis history');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();

    if (!window.confirm('Are you sure you want to delete this analysis report?')) return;

    try {
      await api.deleteAnalysis(id);
      setHistory((prev) => prev.filter((item) => item.id !== id));
    } catch (err: any) {
      alert(err.message || 'Failed to delete report');
    }
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (score >= 80) return 'bg-purple-100 text-purple-800 border-purple-200';
    if (score >= 70) return 'bg-blue-100 text-blue-800 border-blue-200';
    if (score >= 60) return 'bg-amber-100 text-amber-800 border-amber-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      item.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesScore = item.overallScore >= minScoreFilter;
    return matchesSearch && matchesScore;
  });

  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
              Analysis History
            </h1>
            <p className="text-xs sm:text-sm font-medium text-slate-500">
              All previous UI/UX critique reports saved in your database.
            </p>
          </div>

          <Link
            to="/analysis"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 text-xs font-bold text-white shadow-lg shadow-violet-200 hover:bg-violet-700 transition-colors"
            id="btn-history-new-analysis"
          >
            <Plus className="h-4 w-4" />
            <span>New Analysis</span>
          </Link>
        </div>

        {/* Filter Controls */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by ID or keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-4 py-2 text-xs text-slate-800 focus:border-violet-600 focus:bg-white focus:outline-none"
              id="input-search-history"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
              <Filter className="h-3.5 w-3.5" />
              Min Score:
            </span>
            <select
              value={minScoreFilter}
              onChange={(e) => setMinScoreFilter(Number(e.target.value))}
              className="rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs font-bold text-slate-800 focus:border-violet-600 focus:outline-none"
              id="select-score-filter"
            >
              <option value={0}>All Scores</option>
              <option value={90}>90+ (Excellent)</option>
              <option value={80}>80+ (Very Good)</option>
              <option value={70}>70+ (Good)</option>
            </select>
          </div>
        </div>

        {/* List / Table */}
        {loading ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-slate-200">
            <Loader2 className="h-8 w-8 text-violet-600 animate-spin mx-auto" />
            <p className="text-xs font-medium text-slate-400 mt-3">Fetching analysis records...</p>
          </div>
        ) : filteredHistory.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-violet-50 text-violet-600 mx-auto flex items-center justify-center border border-violet-100">
              <History className="h-6 w-6" />
            </div>
            <h3 className="text-base font-bold text-slate-800">No reports found</h3>
            <p className="text-xs font-medium text-slate-400 max-w-sm mx-auto">
              {history.length === 0
                ? "You haven't generated any UI/UX analysis reports yet."
                : 'No analyses matched your search filters.'}
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
            {filteredHistory.map((item) => (
              <div
                key={item.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="h-16 w-20 flex-shrink-0 rounded-xl border border-slate-200 overflow-hidden bg-slate-100">
                    <img
                      src={item.imagePath}
                      alt="UI Screenshot preview"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-800">
                        Analysis #{item.id.substring(4, 10)}
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-black border ${getScoreBadge(
                          item.overallScore
                        )}`}
                      >
                        Score: {item.overallScore}/100
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 line-clamp-1 max-w-lg">
                      {item.summary}
                    </p>

                    <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
                      <Clock className="h-3 w-3" />
                      <span>
                        {new Date(item.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 justify-end">
                  <Link
                    to={`/report/${item.id}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-50 text-xs font-bold text-violet-700 hover:bg-violet-100 transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Report</span>
                  </Link>

                  <button
                    onClick={(e) => handleDelete(item.id, e)}
                    className="p-2 rounded-xl text-red-500 hover:bg-red-50 transition-colors"
                    title="Delete report"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
