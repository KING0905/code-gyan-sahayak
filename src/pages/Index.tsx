import { Link } from 'react-router-dom';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Menu, Code, Play, BookOpen, Settings, FileText, Zap, Sparkles, Sun, Moon } from 'lucide-react';
import { useSettings } from '@/lib/settings-context';

const Index = () => {
  const { settings, updateSetting } = useSettings();

  const toggleTheme = () => {
    const newTheme = settings.theme === 'light' ? 'dark' : 'light';
    updateSetting('theme', newTheme);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-lg">
                <Code className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Code Gyan Sahayak
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Theme Toggle Button */}
              <Button
                onClick={toggleTheme}
                size="sm"
                variant="ghost"
                className="w-10 h-10 p-0 bg-white/50 dark:bg-slate-700/50 hover:bg-white/80 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600 shadow-sm hover:shadow-md transition-all duration-300"
              >
                {settings.theme === 'dark' ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    size="sm"
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105 border-0"
                  >
                    <Menu className="h-4 w-4 mr-2" />
                    Menu
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm border-slate-200 dark:border-slate-600 shadow-xl">
                  <DropdownMenuItem asChild className="hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-700 dark:text-slate-200">
                    <Link to="/settings" className="flex items-center gap-2">
                      <Settings className="h-4 w-4" />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  
                  <DropdownMenuItem asChild className="hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-700 dark:text-slate-200">
                    <Link to="/terms" className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Terms & Conditions
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-700 dark:text-slate-200">
                    <Link to="/playground" className="flex items-center gap-2">
                      <Play className="h-4 w-4" />
                      Playground
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-700 dark:text-slate-200">
                    <Link to="/exam" className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      Exam
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center space-y-8">
          {/* Hero Section */}
          <div className="space-y-6">
            <div className="relative">
              <div className="w-32 h-32 mx-auto bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/25 mb-8">
                <Code className="h-16 w-16 text-white" />
              </div>
              <div className="absolute inset-0 w-32 h-32 mx-auto bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full opacity-20 animate-ping"></div>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent leading-tight">
                AI Code Explainer
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Generate raw output and clear explanations for your code in English or Hindi. 
                Master programming with intelligent insights and interactive learning.
              </p>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-12">
            <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl p-6 border-0 shadow-xl shadow-blue-500/10 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg mb-4 mx-auto">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                Smart Code Analysis
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                Get detailed explanations and output predictions for any programming language with AI-powered insights.
              </p>
            </div>

            <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl p-6 border-0 shadow-xl shadow-blue-500/10 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg mb-4 mx-auto">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                Interactive Learning
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                Practice with coding playgrounds, take programming exams, and track your learning progress.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/explainer">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105 px-8 py-6 text-lg font-semibold rounded-xl"
                >
                  <BookOpen className="h-6 w-6 mr-3" />
                  Open Explainer
                </Button>
              </Link>
              
              <Link to="/playground">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 transform hover:scale-105 px-8 py-6 text-lg font-semibold rounded-xl border-0"
                >
                  <Play className="h-6 w-6 mr-3" />
                  Open Playground
                </Button>
              </Link>
            </div>
          </div>

          {/* Additional Features */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-16">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg mx-auto">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200">Programming Exams</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">Test your skills with AI-generated questions</p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg mx-auto">
                <Play className="h-6 w-6 text-white" />
              </div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200">Code Playground</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">Experiment with code in a safe environment</p>
            </div>
            
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-gradient-to-r from-violet-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg mx-auto">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-200">AI-Powered</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">Advanced machine learning for better insights</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
