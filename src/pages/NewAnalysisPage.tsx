import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Upload,
  Image as ImageIcon,
  AlertCircle,
  X,
  Sparkles,
  ArrowRight,
  FileCheck,
} from 'lucide-react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { api } from '../services/api';
import { AnalysisLoadingPage } from './AnalysisLoadingPage';

export const NewAnalysisPage: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
  const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10MB

  const handleFileChange = (file: File | null) => {
    setError(null);
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Unsupported file type. Please upload a PNG, JPG, JPEG, or WEBP image.');
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setError('File size exceeds maximum limit of 10 MB.');
      return;
    }

    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleClear = () => {
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setError('Please select a screenshot file first.');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const res = await api.analyzeScreenshot(selectedFile);
      if (res.success && res.data) {
        navigate(`/report/${res.data.id}`);
      } else {
        throw new Error(res.message || 'Analysis failed');
      }
    } catch (err: any) {
      console.error('Error during analysis:', err);
      setError(err.message || 'An error occurred while communicating with the AI server.');
      setIsAnalyzing(false);
    }
  };

  if (isAnalyzing) {
    return (
      <DashboardLayout>
        <AnalysisLoadingPage previewUrl={previewUrl} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 text-[10px] font-black uppercase tracking-widest text-violet-800">
            <Sparkles className="h-3.5 w-3.5 text-violet-600" />
            <span>AI Multimodal Vision Inspector</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
            Analyze Your Interface
          </h1>
          <p className="text-xs font-medium text-slate-500">
            Upload a screenshot of your website, dashboard, or app and let AI review your design across visual, usability, and accessibility factors.
          </p>
        </div>

        {error && (
          <div className="rounded-2xl bg-red-50 p-4 text-xs font-semibold text-red-700 flex items-start gap-3 border border-red-100">
            <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Upload Card / Preview */}
        {!selectedFile ? (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            className={`cursor-pointer rounded-3xl border-2 border-dashed p-8 sm:p-12 text-center transition-all ${
              isDragOver
                ? 'border-violet-600 bg-violet-50/50 scale-[1.01]'
                : 'border-slate-200 bg-white hover:border-violet-400 hover:bg-slate-50/50'
            }`}
            id="dropzone-screenshot"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
              accept="image/png,image/jpeg,image/jpg,image/webp"
              className="hidden"
              id="file-input-screenshot"
            />

            <div className="mx-auto h-16 w-16 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center mb-4 border border-violet-100 shadow-sm">
              <Upload className="h-8 w-8" />
            </div>

            <h3 className="text-base font-bold text-slate-800">
              Drag & Drop your screenshot here
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              or <span className="font-bold text-violet-600 underline">Browse Files</span> from your computer
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[10px] font-bold text-slate-400">
              <span className="px-2.5 py-1 rounded-md bg-slate-100">PNG</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100">JPG</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100">JPEG</span>
              <span className="px-2.5 py-1 rounded-md bg-slate-100">WEBP</span>
              <span>• Max file size: 10 MB</span>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100">
                  <ImageIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 truncate max-w-xs sm:max-w-md">
                    {selectedFile.name}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • {selectedFile.type}
                  </p>
                </div>
              </div>

              <button
                onClick={handleClear}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                title="Remove image"
                id="btn-remove-screenshot"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Preview Box */}
            <div className="relative rounded-2xl border border-slate-200 bg-slate-900/5 p-2 overflow-hidden flex items-center justify-center max-h-[450px]">
              <img
                src={previewUrl!}
                alt="Selected UI preview"
                className="max-h-[420px] w-auto object-contain rounded-xl shadow-md"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
              <button
                onClick={handleClear}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                id="btn-cancel-screenshot"
              >
                Cancel
              </button>
              <button
                onClick={handleAnalyze}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-7 py-2.5 text-xs font-bold text-white shadow-lg shadow-violet-200 transition-all hover:bg-violet-700"
                id="btn-analyze-ui"
              >
                <Sparkles className="h-4 w-4" />
                <span>Analyze UI</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
