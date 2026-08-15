import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Home, ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 font-sans text-center">
      <div className="max-w-md space-y-6">
        <div className="mx-auto h-20 w-20 rounded-3xl bg-purple-100 text-purple-600 flex items-center justify-center font-extrabold text-3xl shadow-inner">
          404
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-gray-900">Page Not Found</h1>
          <p className="text-xs text-gray-500">
            The page you are looking for does not exist or has been moved.
          </p>
        </div>
        <div className="flex items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 text-xs font-bold text-white shadow-md hover:bg-purple-700"
            id="btn-404-home"
          >
            <Home className="h-4 w-4" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
