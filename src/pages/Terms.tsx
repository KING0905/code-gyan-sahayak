import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, FileText, Shield, AlertTriangle, CheckCircle, Info } from 'lucide-react';

const Terms = () => {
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
              <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Terms & Conditions
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Main Terms Content */}
        <Card className="p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border-0 shadow-xl shadow-teal-500/10">
          <div className="space-y-8">
            {/* Header */}
            <div className="text-center space-y-4">
              <div className="w-20 h-20 mx-auto bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full flex items-center justify-center shadow-2xl shadow-teal-500/25">
                <FileText className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200">
                Terms of Service
              </h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Please read these terms and conditions carefully before using our AI Code Explainer service.
              </p>
            </div>

            {/* Important Notice */}
            <div className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl border border-amber-200 dark:border-amber-700">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-6 w-6 text-amber-600 dark:text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-amber-800 dark:text-amber-200 mb-2">
                    Important Notice
                  </h4>
                  <p className="text-amber-700 dark:text-amber-300 text-sm leading-relaxed">
                    This tool is designed for educational and learning purposes. Use it responsibly and always 
                    verify the generated explanations and outputs. No warranties are provided for the accuracy 
                    of AI-generated content.
                  </p>
                </div>
              </div>
            </div>

            {/* Terms Sections */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                  Acceptable Use
                </h3>
                <div className="pl-7 space-y-3 text-slate-600 dark:text-slate-400">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                    <span>Use for educational and learning purposes</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                    <span>Respect intellectual property rights</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                    <span>Provide accurate and appropriate code examples</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  Prohibited Uses
                </h3>
                <div className="pl-7 space-y-3 text-slate-600 dark:text-slate-400">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Malicious or harmful code generation</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Violation of any applicable laws or regulations</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>Attempting to reverse engineer or hack the service</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  Service Limitations
                </h3>
                <div className="pl-7 space-y-3 text-slate-600 dark:text-slate-400">
                  <p className="text-sm leading-relaxed">
                    Our AI-powered service provides explanations and code analysis based on machine learning models. 
                    While we strive for accuracy, the service may occasionally produce incorrect or incomplete information. 
                    Users should always verify and validate the generated content.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                  Privacy & Data
                </h3>
                <div className="pl-7 space-y-3 text-slate-600 dark:text-slate-400">
                  <p className="text-sm leading-relaxed">
                    We respect your privacy and handle your data in accordance with our Privacy Policy. 
                    Code snippets and explanations may be stored for service improvement and learning history, 
                    but we do not share personal information with third parties.
                  </p>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="p-6 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 rounded-xl border border-slate-200 dark:border-slate-600">
              <div className="text-center space-y-3">
                <h4 className="font-semibold text-slate-800 dark:text-slate-200">
                  Disclaimer
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  This service is provided "as is" without any warranties. We are not responsible for any 
                  damages or losses resulting from the use of this service. Users are responsible for 
                  their own actions and the consequences thereof.
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="text-center space-y-4">
              <h4 className="font-semibold text-slate-800 dark:text-slate-200">
                Questions or Concerns?
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                If you have any questions about these terms or need clarification, 
                please contact our support team.
              </p>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Last updated: {new Date().toLocaleDateString()}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Terms;


