import { useState } from 'react';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Play, ArrowLeft, Code, Terminal, Zap, Settings } from 'lucide-react';
import { explainCode } from '@/lib/groq-service';
import { Card } from '@/components/ui/card';

const LANGUAGES = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Go', 'Rust'
];

const Playground = () => {
  const [code, setCode] = useState('');
  const [stdin, setStdin] = useState('');
  const [language, setLanguage] = useState('JavaScript');
  const [outputLanguage] = useState('English');
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState('');

  const runCode = async () => {
    if (!code.trim()) return;
    setIsRunning(true);
    setOutput('');
    try {
      const out = await explainCode(code, language, 'Intermediate', outputLanguage, stdin || undefined);
      setOutput(out);
    } finally {
      setIsRunning(false);
    }
  };

  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header with back button */}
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
            <div className="h-6 w-px bg-slate-300 dark:bg-slate-600" />
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                <Play className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Code Playground
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Control Panel */}
        <Card className="p-6 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border-0 shadow-xl shadow-purple-500/10 mb-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                  Playground Configuration
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Write, run, and analyze code in real-time with AI-powered insights
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-full sm:w-[180px] bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 hover:border-purple-300 dark:hover:border-purple-500 transition-colors">
                  <SelectValue placeholder="Language" />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGES.map(l => (
                    <SelectItem key={l} value={l} className="hover:bg-purple-50 dark:hover:bg-purple-900/20">
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Button 
                onClick={runCode} 
                disabled={isRunning || !code.trim()} 
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 transform hover:scale-105 px-6"
              >
                {isRunning ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Running...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Run Code
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {/* Main Playground */}
        <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl border-0 shadow-2xl shadow-purple-500/10 overflow-hidden">
          <ResizablePanelGroup direction="horizontal">
            <ResizablePanel defaultSize={55} minSize={30}>
              <div className="h-[70vh] flex flex-col">
                {/* Editor Header */}
                <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800">
                  <div className="flex items-center gap-3">
                    <Code className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    <span className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                      Code Editor
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      ({language})
                    </span>
                  </div>
                </div>
                
                {/* Code Input */}
                <div className="p-6 space-y-4 flex-1">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Your Code
                    </label>
                    <Textarea
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder={`Write your ${language} code here...\n\nExample:\nconsole.log("Hello, World!");\nfor (let i = 0; i < 5; i++) {\n  console.log(i);\n}`}
                      className="h-[45vh] font-mono text-sm bg-slate-900 text-slate-100 border-slate-700 resize-none rounded-lg focus:border-purple-500 focus:ring-purple-500/20 transition-colors"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Program Input (stdin) — Optional
                    </label>
                    <Textarea
                      value={stdin}
                      onChange={(e) => setStdin(e.target.value)}
                      placeholder="Enter input data that your program should read..."
                      className="h-[15vh] font-mono text-sm bg-slate-900 text-slate-100 border-slate-700 resize-none rounded-lg focus:border-purple-500 focus:ring-purple-500/20 transition-colors"
                    />
                  </div>
                </div>
              </div>
            </ResizablePanel>
            
            <ResizableHandle withHandle className="bg-slate-200 dark:bg-slate-600 hover:bg-purple-300 dark:hover:bg-purple-500 transition-colors" />
            
            <ResizablePanel defaultSize={45} minSize={20}>
              <div className="h-[70vh] flex flex-col">
                {/* Output Header */}
                <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800">
                  <div className="flex items-center gap-3">
                    <Terminal className="h-5 w-5 text-green-600 dark:text-green-400" />
                    <span className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                      Program Output
                    </span>
                  </div>
                </div>
                
                {/* Output Display */}
                <div className="p-6 flex-1 bg-slate-900 rounded-br-2xl">
                  <pre className="whitespace-pre-wrap text-slate-100 font-mono text-sm leading-relaxed h-full overflow-auto">
                    {output ? (
                      <span className="text-green-400">{output}</span>
                    ) : (
                      <span className="text-slate-500 italic">
                        Click "Run Code" to see the output here...
                      </span>
                    )}
                  </pre>
                </div>
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>

        {/* Info Panel */}
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                <Code className="h-5 w-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-slate-200">Code Analysis</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">AI-powered code explanation</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <Terminal className="h-5 w-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-slate-200">Real-time Output</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">See results instantly</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-slate-200">Interactive Learning</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">Experiment and learn</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Playground;


