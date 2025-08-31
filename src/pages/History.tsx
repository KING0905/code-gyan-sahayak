import { useEffect, useState } from 'react';
import { listHistory } from '@/lib/history-service';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  ArrowLeft, 
  History, 
  Code, 
  Globe, 
  TrendingUp, 
  Loader2, 
  Calendar, 
  AlertTriangle,
  RefreshCw
} from 'lucide-react';

type HistoryEntry = {
  id: string;
  createdAt: string;
  language: string;
  difficulty: string;
  outputLanguage: string;
  codePreview: string;
};

const History = () => {
  const [items, setItems] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadHistory = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Loading history...');
      const data = await listHistory();
      console.log('History data loaded:', data);
      setItems(data);
    } catch (error) {
      console.error('Error loading history:', error);
      setError(error instanceof Error ? error.message : 'Failed to load history');
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const addSampleData = () => {
    const key = 'history_local_v1';
    const sampleData = [
      {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        language: 'JavaScript',
        difficulty: 'Beginner',
        outputLanguage: 'English',
        code: 'console.log("Hello World");',
        stdin: '',
        output: 'Hello World',
        explanation: 'A simple JavaScript program that prints "Hello World" to the console.'
      },
      {
        id: crypto.randomUUID(),
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        language: 'Python',
        difficulty: 'Intermediate',
        outputLanguage: 'English',
        code: 'def fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)',
        stdin: '',
        output: 'Fibonacci function defined',
        explanation: 'A recursive function to calculate Fibonacci numbers.'
      },
      {
        id: crypto.randomUUID(),
        createdAt: new Date(Date.now() - 172800000).toISOString(),
        language: 'TypeScript',
        difficulty: 'Advanced',
        outputLanguage: 'English',
        code: 'interface User { name: string; age: number; }\nconst user: User = { name: "John", age: 30 };',
        stdin: '',
        output: 'User interface and object created',
        explanation: 'TypeScript interface definition and object instantiation.'
      }
    ];
    
    try {
      localStorage.setItem(key, JSON.stringify(sampleData));
      console.log('Sample data added to localStorage');
      loadHistory();
    } catch (error) {
      console.error('Error adding sample data:', error);
      setError('Failed to add sample data');
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleBack = () => {
    window.history.back();
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner':
        return 'from-green-500 to-emerald-500';
      case 'intermediate':
        return 'from-yellow-500 to-orange-500';
      case 'advanced':
        return 'from-red-500 to-pink-500';
      default:
        return 'from-blue-500 to-indigo-500';
    }
  };

  const getLanguageIcon = (language: string) => {
    const lang = language.toLowerCase();
    if (lang.includes('javascript') || lang.includes('typescript')) return 'JS';
    if (lang.includes('python')) return 'Py';
    if (lang.includes('java')) return 'Ja';
    if (lang.includes('c++')) return 'C+';
    if (lang.includes('go')) return 'Go';
    if (lang.includes('rust')) return 'Rs';
    return language.substring(0, 2).toUpperCase();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Button
              onClick={handleBack}
              size="sm"
              className="bg-gradient-to-r from-slate-500 to-slate-600 hover:from-slate-600 hover:to-slate-700 text-white shadow-lg shadow-slate-500/25 hover:shadow-slate-500/40 transition-all duration-300 transform hover:scale-105 border-0"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back
            </Button>
            
            <Button
              onClick={addSampleData}
              size="sm"
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105 border-0"
            >
              <Code className="h-5 w-5 mr-2" />
              Add Sample Data
            </Button>
            
            <Button
              onClick={loadHistory}
              size="sm"
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-300 transform hover:scale-105 border-0"
            >
              <RefreshCw className="h-5 w-5 mr-2" />
              Refresh
            </Button>
            
            <div className="h-6 w-px bg-slate-300 dark:bg-slate-600" />
            
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                <History className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-400 dark:to-red-400 bg-clip-text text-transparent">
                Learning History
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-2 border-slate-200 dark:border-slate-700 shadow-xl">
          <div className="p-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="flex items-center gap-3">
                  <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
                  <span className="text-lg text-slate-600 dark:text-slate-400">Loading history...</span>
                </div>
              </div>
            ) : error ? (
              <div className="flex items-center justify-center py-12">
                <div className="flex items-center gap-3 text-red-500">
                  <AlertTriangle className="h-6 w-6" />
                  <span className="text-lg">{error}</span>
                </div>
              </div>
            ) : items.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto bg-gradient-to-r from-slate-200 to-slate-300 dark:from-slate-600 dark:to-slate-700 rounded-full flex items-center justify-center shadow-lg mb-6">
                  <History className="h-12 w-12 text-slate-500 dark:text-slate-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-2">
                  No Learning History Yet
                </h3>
                <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-6">
                  Start coding and explaining to build your learning history. Each session will be saved here for future reference.
                </p>
                <Button
                  onClick={addSampleData}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105 border-0"
                >
                  <Code className="h-5 w-5 mr-2" />
                  Add Sample Data
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-6 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-500 hover:shadow-lg transition-all duration-200 bg-white/50 dark:bg-slate-700/50"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                      {/* Language Badge */}
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 bg-gradient-to-r ${getDifficultyColor(item.difficulty)} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}>
                          <span className="text-white font-bold text-sm">
                            {getLanguageIcon(item.language)}
                          </span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                              {item.language}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${getDifficultyColor(item.difficulty)}`}>
                              {item.difficulty}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                            <Globe className="h-4 w-4" />
                            {item.outputLanguage}
                          </div>
                        </div>
                      </div>

                      {/* Code Preview */}
                      <div className="flex-1 min-w-0">
                        <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
                          <pre className="text-slate-100 font-mono text-sm whitespace-pre-wrap line-clamp-3 overflow-hidden">
                            {item.codePreview}
                          </pre>
                        </div>
                      </div>

                      {/* Timestamp */}
                      <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 lg:flex-shrink-0">
                        <Calendar className="h-4 w-4" />
                        {new Date(item.createdAt).toLocaleDateString()}
                        <span className="hidden sm:inline">•</span>
                        <span className="hidden sm:inline">
                          {new Date(item.createdAt).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default History;


