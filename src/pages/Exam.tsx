import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Loader2, ArrowLeft, BookOpen, Code, Trophy, Zap } from 'lucide-react';
import { ExamQuestion, generateExam, testGroqAPI } from '@/lib/groq-service';

const LANGUAGES = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Go', 'Rust'
];

const Exam = () => {
  const [language, setLanguage] = useState('JavaScript');
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleBack = () => {
    window.history.back();
  };

  const loadExam = async () => {
    setLoading(true);
    setScore(null);
    setQuestions([]);
    setAnswers({});
    setError(null);
    try {
      console.log('Generating exam for language:', language);
      const qs = await generateExam(language, 5);
      console.log('Generated questions:', qs);
      setQuestions(qs);
      setRetryCount(0); // Reset retry count on success
    } catch (error: any) {
      console.error('Error generating exam:', error);
      const errorMessage = error.message || 'Failed to generate exam';
      setError(errorMessage);
      
      // If it's a timeout error, suggest retry
      if (errorMessage.includes('timeout') || errorMessage.includes('slow')) {
        setRetryCount(prev => prev + 1);
      }
    } finally {
      setLoading(false);
    }
  };

  const testAPI = async () => {
    setLoading(true);
    setError(null);
    try {
      const isWorking = await testGroqAPI();
      if (isWorking) {
        alert('✅ Groq API is working correctly! You can now generate exams.');
      } else {
        alert('❌ Groq API test failed. Check the console for details.');
      }
    } catch (error: any) {
      console.error('API test error:', error);
      alert(`API test failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const submit = () => {
    let s = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) s += 1;
    });
    setScore(s);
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
              <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Coding Exam
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 space-y-8">
        {/* Control Panel */}
        <Card className="p-6 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border-0 shadow-xl shadow-blue-500/10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Code className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                  Exam Configuration
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Select your programming language and generate custom exam questions
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-full sm:w-[200px] bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-blue-500 transition-colors">
                  <SelectValue placeholder="Language" />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGES.map(l => (
                    <SelectItem key={l} value={l} className="hover:bg-blue-50 dark:hover:bg-blue-900/20">
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Button 
                onClick={testAPI} 
                disabled={loading} 
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 transform hover:scale-105 border-0"
              >
                <Zap className="h-4 w-4 mr-2" />
                Test API
              </Button>
              
              <Button 
                onClick={loadExam} 
                disabled={loading} 
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    <BookOpen className="h-4 w-4 mr-2" />
                    Generate Exam
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {loading && (
          <Card className="p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border-0 shadow-xl shadow-blue-500/10">
            <div className="text-center space-y-6">
              <div className="relative">
                <div className="w-20 h-20 mx-auto bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/25">
                  <Loader2 className="h-10 w-10 text-white animate-spin" />
                </div>
                <div className="absolute inset-0 w-20 h-20 mx-auto bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full opacity-20 animate-ping"></div>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">
                  Generating Your Exam
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Creating 5 custom {language} questions...
                </p>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </Card>
        )}

        {questions.length > 0 && (
          <Card className="p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border-0 shadow-xl shadow-blue-500/10">
            <div className="space-y-8">
              {/* Exam Header */}
              <div className="text-center space-y-3 pb-6 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-lg">
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
                      {language} Programming Exam
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400">
                      {questions.length} questions • Select the best answer for each
                    </p>
                  </div>
                </div>
              </div>

              {/* Questions */}
              <ol className="space-y-8">
                {questions.map((q, idx) => (
                  <li key={idx} className="space-y-4">
                    {/* Question Header */}
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg flex-shrink-0">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-3">
                          {q.question}
                        </div>
                        
                        {/* Code Block */}
                        {q.code && (
                          <div className="mb-4">
                            <div className="flex items-center gap-2 mb-2">
                              <Code className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Code Snippet</span>
                            </div>
                            <pre className="p-4 rounded-lg bg-slate-900 text-slate-100 text-sm overflow-x-auto border border-slate-700 shadow-lg">
                              <code>{q.code}</code>
                            </pre>
                          </div>
                        )}
                        
                        {/* Options */}
                        <div className="space-y-3">
                          {q.options.map((opt, i) => (
                            <label 
                              key={i} 
                              className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
                                answers[idx] === i 
                                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-blue-500/25' 
                                  : 'border-slate-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                              }`}
                            >
                              <input
                                type="radio"
                                name={`q-${idx}`}
                                className="w-5 h-5 text-blue-600 border-slate-300 focus:ring-blue-500"
                                checked={answers[idx] === i}
                                onChange={() => setAnswers(prev => ({ ...prev, [idx]: i }))}
                              />
                              <span className="text-slate-700 dark:text-slate-300 font-medium">
                                {String.fromCharCode(65 + i)}. {opt}
                              </span>
                            </label>
                          ))}
                        </div>
                        
                        {/* Result Display */}
                        {score !== null && (
                          <div className={`mt-4 p-4 rounded-lg border-2 ${
                            answers[idx] === q.correctIndex 
                              ? 'border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800' 
                              : 'border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800'
                          }`}>
                            <div className={`flex items-center gap-2 font-medium ${
                              answers[idx] === q.correctIndex ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
                            }`}>
                              {answers[idx] === q.correctIndex ? (
                                <>
                                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                                    <span className="text-white text-xs">✓</span>
                                  </div>
                                  Correct!
                                </>
                              ) : (
                                <>
                                  <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                                    <span className="text-white text-xs">✗</span>
                                  </div>
                                  Incorrect
                                </>
                              )}
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                              {q.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Submit Section */}
              <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <Button 
                    onClick={submit} 
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-300 transform hover:scale-105 px-8 py-3 text-lg font-semibold"
                  >
                    <Trophy className="h-5 w-5 mr-2" />
                    Submit Exam
                  </Button>
                  
                  {score !== null && (
                    <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg border border-blue-200 dark:border-blue-700">
                      <Trophy className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {score} / {questions.length}
                        </div>
                        <div className="text-sm text-blue-600 dark:text-blue-400">
                          Score
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>
        )}

        {!loading && questions.length === 0 && !error && (
          <Card className="p-12 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border-0 shadow-xl shadow-blue-500/10">
            <div className="text-center space-y-6">
              <div className="w-24 h-24 mx-auto bg-gradient-to-r from-slate-200 to-slate-300 dark:from-slate-600 dark:to-slate-700 rounded-full flex items-center justify-center shadow-lg">
                <BookOpen className="h-12 w-12 text-slate-500 dark:text-slate-400" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
                  Ready to Test Your Skills?
                </h3>
                <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                  Select your programming language and generate a custom exam with real coding challenges.
                </p>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              </div>
            </div>
          </Card>
        )}

        {error && (
          <Card className="p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border-0 shadow-xl shadow-red-500/10">
            <div className="text-center space-y-6">
              <div className="w-20 h-20 mx-auto bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-red-500/25">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-red-500 text-xl font-bold">!</span>
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-red-600 dark:text-red-400">
                  Error Generating Exam
                </h3>
                <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                  {error}
                </p>
                {retryCount > 0 && (
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    Retry attempt: <span className="font-semibold">{retryCount}</span>
                  </div>
                )}
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-4 max-w-md mx-auto">
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
                  <Zap className="h-4 w-4" />
                  <span className="text-sm font-medium">Troubleshooting Tip</span>
                </div>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  Try clicking "Test API" first to check connectivity, then retry generating the exam.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button 
                  onClick={testAPI} 
                  disabled={loading}
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 transform hover:scale-105 border-0"
                >
                  <Zap className="h-4 w-4 mr-2" />
                  Test API
                </Button>
                <Button 
                  onClick={loadExam} 
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Retrying...
                    </>
                  ) : (
                    <>
                      <BookOpen className="h-4 w-4 mr-2" />
                      Retry
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Exam;


