import React from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-100 bg-gray-50/50 py-12 text-gray-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-600 text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold text-gray-900">AI UI/UX Critics</span>
            </div>
            <p className="text-sm text-gray-500">
              AI-powered design feedback for better digital experiences. Upload screenshots and optimize conversion.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-900">Product</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="/#features" className="hover:text-purple-600">Features</a></li>
              <li><a href="/#how-it-works" className="hover:text-purple-600">How It Works</a></li>
              <li><Link to="/analysis" className="hover:text-purple-600">New Analysis</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-900">Account</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/login" className="hover:text-purple-600">Login</Link></li>
              <li><Link to="/register" className="hover:text-purple-600">Register</Link></li>
              <li><Link to="/dashboard" className="hover:text-purple-600">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-900">Legal & Vision</h4>
            <p className="mt-4 text-xs text-gray-500 leading-relaxed">
              Powered by Groq Vision AI models for lightning-fast multimodal UI/UX review.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200/60 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} AI UI/UX Critics. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="h-3.5 w-3.5 fill-purple-600 text-purple-600 inline" />
            <span>for designers & builders worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
