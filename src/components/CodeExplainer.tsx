import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Mic, MicOff, Code, Brain, Volume2, VolumeX, ArrowLeft, Zap, Globe, Target, Play } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { explainCode, generateExplanation } from '@/lib/groq-service';
import { saveHistory } from '@/lib/history-service';

const LANGUAGES = [
  'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C#', 'Go', 'Rust', 
  'PHP', 'Ruby', 'Swift', 'Kotlin', 'Dart', 'Scala', 'R', 'SQL'
];

const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];

const CodeExplainer = () => {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('Python');
  const [difficulty, setDifficulty] = useState('Beginner');
  const [outputLanguage, setOutputLanguage] = useState('English');
  const [explanation, setExplanation] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [stdin, setStdin] = useState('');

  const handleExplainCode = async () => {
    if (!code.trim()) {
      toast({
        title: "कोड आवश्यक है / Code Required",
        description: "कृपया कोड दर्ज करें / Please enter some code to explain",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    try {
      const rawOutput = await explainCode(code, language, difficulty, outputLanguage, stdin || undefined);
      setOutput(rawOutput);
      const expl = await generateExplanation(code, language, difficulty, outputLanguage);
      setExplanation(expl);
      try {
        await saveHistory({
          createdAt: new Date().toISOString(),
          language,
          difficulty,
          outputLanguage,
          code,
          stdin: stdin || undefined,
          output: rawOutput,
          explanation: expl,
        });
      } catch {}
      toast({
        title: "आउटपुट और विवरण तैयार / Output & Explanation Ready",
        description: "दोनों सेक्शन अपडेट कर दिए गए हैं / Both sections updated"
      });
    } catch (error) {
      toast({
        title: "त्रुटि / Error",
        description: "कोड की व्याख्या करने में त्रुटि हुई / Failed to explain code",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceExplanation = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    if (!explanation) {
      toast({
        title: "कोई आउटपुट नहीं / No Output",
        description: "पहले आउटपुट जनरेट करें / Please generate the output first",
        variant: "destructive"
      });
      return;
    }

    const utterance = new SpeechSynthesisUtterance(explanation);
    utterance.lang = outputLanguage === 'Hindi' ? 'hi-IN' : 'en-US';
    utterance.rate = 0.8;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      toast({
        title: "Not Supported",
        description: "Voice input is not supported in your browser",
        variant: "destructive"
      });
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setCode(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header with back button */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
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
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 bg-clip-text text-transparent">
                AI Code Explainer
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Hero Section */}
        <div className="text-center space-y-6 mb-8">
          <div className="relative">
            <div className="w-24 h-24 mx-auto bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/25 mb-6">
              <Brain className="h-12 w-12 text-white" />
            </div>
            <div className="absolute inset-0 w-24 h-24 mx-auto bg-gradient-to-r from-green-500 to-emerald-500 rounded-full opacity-20 animate-ping"></div>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 dark:from-green-400 dark:via-emerald-400 dark:to-teal-400 bg-clip-text text-transparent leading-tight">
              Understand Any Programming Language
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Get AI-powered explanations and output predictions in both English and Hindi. 
              Master programming concepts with intelligent insights and interactive learning.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card className="p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border-0 shadow-xl shadow-green-500/10">
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-slate-700">
                <Code className="h-6 w-6 text-green-600 dark:text-green-400" />
                <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-200">
                  Code Input
                </h3>
              </div>
              
              {/* Controls */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Language</label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Language" />
                    </SelectTrigger>
                    <SelectContent>
                      {LANGUAGES.map(lang => (
                        <SelectItem key={lang} value={lang}>
                          {lang}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Difficulty</label>
                  <Select value={difficulty} onValueChange={setDifficulty}>
                    <SelectTrigger>
                      <SelectValue placeholder="Difficulty Level" />
                    </SelectTrigger>
                    <SelectContent>
                      {DIFFICULTIES.map(diff => (
                        <SelectItem key={diff} value={diff}>
                          {diff}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Output Language</label>
                  <Select value={outputLanguage} onValueChange={setOutputLanguage}>
                    <SelectTrigger>
                      <SelectValue placeholder="Output Language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Hindi">हिंदी (Hindi)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Code Input Area */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 border-green-200 dark:border-green-700">
                      {language}
                    </Badge>
                    <Button
                      size="sm"
                      onClick={handleVoiceInput}
                      className={`${isListening ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40'} transition-all duration-300 transform hover:scale-105 border-0`}
                    >
                      {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                      {isListening ? 'Stop' : 'Voice Input'}
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Your Code</label>
                  <Textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder={`Enter your ${language} code here...\n\nExample:\nprint("Hello, World!")\nfor i in range(5):\n    print(i)`}
                    className="min-h-[300px] font-mono text-sm bg-slate-900 text-slate-100 border-slate-700 resize-none rounded-lg focus:border-green-500 focus:ring-green-500/20 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Program Input (stdin) — Optional</label>
                  <Textarea
                    value={stdin}
                    onChange={(e) => setStdin(e.target.value)}
                    placeholder="Enter input data that your program should read..."
                    className="min-h-[80px] font-mono text-sm bg-slate-900 text-slate-100 border-slate-700 resize-none rounded-lg focus:border-green-500 focus:ring-green-500/20 transition-colors"
                  />
                </div>
              </div>

              <Button 
                onClick={handleExplainCode}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-300 transform hover:scale-105 py-4 text-lg font-semibold rounded-xl"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Brain className="h-5 w-5 mr-2" />
                    Generate Output & Explanation
                  </>
                )}
              </Button>

              {/* Inline Output Section */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Play className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-200">Program Output</h4>
                </div>
                <div className="min-h-[150px] p-4 bg-slate-900 border border-slate-700 rounded-lg">
                  {output ? (
                    <pre className="whitespace-pre-wrap text-green-400 font-mono text-sm leading-relaxed">{output}</pre>
                  ) : (
                    <p className="text-sm text-slate-500 italic">Output will appear here after you click Generate...</p>
                  )}
                </div>
              </div>
            </div>
          </Card>

          {/* Output Section */}
          <Card className="p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border-0 shadow-xl shadow-green-500/10">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <Brain className="h-6 w-6 text-green-600 dark:text-green-400" />
                  <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-200">
                    AI Explanation
                  </h3>
                </div>
                
                {explanation && (
                  <Button
                    size="sm"
                    onClick={handleVoiceExplanation}
                    className={`${isSpeaking ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40'} transition-all duration-300 transform hover:scale-105 border-0`}
                  >
                    {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    {isSpeaking ? 'Stop' : 'Listen'}
                  </Button>
                )}
              </div>

              <div className="min-h-[500px] p-6 bg-slate-900 border border-slate-700 rounded-lg">
                {explanation ? (
                  <div className="prose prose-invert max-w-none">
                    <pre className="whitespace-pre-wrap text-slate-100 font-mono text-sm leading-relaxed">
                      {explanation}
                    </pre>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center space-y-4">
                      <div className="w-20 h-20 mx-auto bg-gradient-to-r from-slate-600 to-slate-700 rounded-full flex items-center justify-center">
                        <Brain className="h-10 w-10 text-slate-400" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-slate-500 dark:text-slate-400 font-medium">Ready to Explain</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Enter your code and click generate to get an AI-powered explanation
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Feature Highlights */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl p-6 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                <Globe className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-slate-200">Bilingual Support</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">English and Hindi explanations</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl p-6 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Target className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-slate-200">Difficulty Levels</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">Beginner to advanced explanations</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl p-6 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 dark:text-slate-200">Voice Features</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">Voice input and audio output</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeExplainer;