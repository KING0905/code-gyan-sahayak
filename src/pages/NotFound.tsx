import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Home, Search, AlertTriangle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-6">
      <Card className="p-12 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border-0 shadow-2xl shadow-red-500/10 max-w-2xl w-full">
        <div className="text-center space-y-8">
          {/* 404 Icon */}
          <div className="relative">
            <div className="w-32 h-32 mx-auto bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl shadow-red-500/25">
              <AlertTriangle className="h-16 w-16 text-white" />
            </div>
            <div className="absolute inset-0 w-32 h-32 mx-auto bg-gradient-to-r from-red-500 to-pink-500 rounded-full opacity-20 animate-ping"></div>
          </div>

          {/* Error Message */}
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-red-600 to-pink-600 dark:from-red-400 dark:to-pink-400 bg-clip-text text-transparent">
              404
            </h1>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
              Oops! Page Not Found
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              The page you're looking for doesn't exist or has been moved. 
              Don't worry, you can navigate back to safety!
            </p>
          </div>

          {/* Error Details */}
          <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4 border border-slate-200 dark:border-slate-600">
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 justify-center">
              <Search className="h-4 w-4" />
              <span>Attempted to access:</span>
              <code className="bg-slate-200 dark:bg-slate-600 px-2 py-1 rounded text-xs font-mono">
                {location.pathname}
              </code>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleBack}
              size="lg"
              className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all duration-300 transform hover:scale-105 border-0"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Go Back
            </Button>
            
            <Link to="/">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105"
              >
                <Home className="h-5 w-5 mr-2" />
                Return Home
              </Button>
            </Link>
          </div>

          {/* Helpful Links */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              Or try one of these popular pages:
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/explainer">
                <Button variant="ghost" size="sm" className="hover:bg-blue-50 dark:hover:bg-blue-900/20">
                  Code Explainer
                </Button>
              </Link>
              <Link to="/playground">
                <Button variant="ghost" size="sm" className="hover:bg-blue-50 dark:hover:bg-blue-900/20">
                  Playground
                </Button>
              </Link>
              <Link to="/exam">
                <Button variant="ghost" size="sm" className="hover:bg-blue-50 dark:hover:bg-blue-900/20">
                  Exam
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default NotFound;
