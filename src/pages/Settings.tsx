import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Settings, Palette, Globe, Bell, Shield, User, Info, HelpCircle, BookOpen, Code, Brain, History, Play, Save, Eye, EyeOff, Key, Monitor, Smartphone } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { useSettings } from '@/lib/settings-context';

const SettingsPage = () => {
  const { settings, updateSetting, saveSettings, resetSettings } = useSettings();
  const [isLoading, setIsLoading] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);

  const handleSettingChange = (key: keyof typeof settings, value: any) => {
    updateSetting(key, value);
  };

  const handleSaveSettings = async () => {
    setIsLoading(true);
    try {
      saveSettings();
      toast({
        title: "Settings Saved",
        description: "Your preferences have been saved successfully",
      });
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "Failed to save settings. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetSettings = () => {
    resetSettings();
    toast({
      title: "Settings Reset",
      description: "Settings have been reset to defaults",
    });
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
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-lg">
                <Settings className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Settings
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Settings Form */}
        <Card className="p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border-0 shadow-xl shadow-blue-500/10">
          <div className="space-y-8">
            {/* Appearance Settings */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Palette className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Appearance</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="theme">Theme</Label>
                  <Select value={settings.theme} onValueChange={(value: 'light' | 'dark' | 'system') => handleSettingChange('theme', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select theme" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fontSize">Font Size</Label>
                  <Select value={settings.fontSize} onValueChange={(value: 'small' | 'medium' | 'large') => handleSettingChange('fontSize', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select font size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="codeTheme">Code Editor Theme</Label>
                  <Select value={settings.codeTheme} onValueChange={(value: 'default' | 'monokai' | 'dracula' | 'github') => handleSettingChange('codeTheme', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select code theme" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Default</SelectItem>
                      <SelectItem value="monokai">Monokai</SelectItem>
                      <SelectItem value="dracula">Dracula</SelectItem>
                      <SelectItem value="github">GitHub</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="compactMode">Compact Mode</Label>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="compactMode"
                      checked={settings.compactMode}
                      onCheckedChange={(checked) => handleSettingChange('compactMode', checked)}
                    />
                    <Label htmlFor="compactMode">Enable compact layout</Label>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Language & Regional Settings */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Language & Regional</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="language">Preferred Language</Label>
                  <Select value={settings.language} onValueChange={(value: 'English' | 'Hindi') => handleSettingChange('language', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Hindi">हिंदी (Hindi)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Separator />

            {/* API Configuration */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                  <Key className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200">API Configuration</h2>
              </div>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="apiKey">Groq API Key</Label>
                  <div className="relative">
                    <Input
                      id="apiKey"
                      type={showApiKey ? 'text' : 'password'}
                      value={settings.apiKey}
                      onChange={(e) => handleSettingChange('apiKey', e.target.value)}
                      placeholder="Enter your Groq API key"
                      className="pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                      onClick={() => setShowApiKey(!showApiKey)}
                    >
                      {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Your API key is stored locally and never shared
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Preferences */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Preferences</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="notifications">Notifications</Label>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="notifications"
                      checked={settings.notifications}
                      onCheckedChange={(checked) => handleSettingChange('notifications', checked)}
                    />
                    <Label htmlFor="notifications">Enable notifications</Label>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="autoSave">Auto Save</Label>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="autoSave"
                      checked={settings.autoSave}
                      onCheckedChange={(checked) => handleSettingChange('autoSave', checked)}
                    />
                    <Label htmlFor="autoSave">Auto-save code changes</Label>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experimentalFeatures">Experimental Features</Label>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="experimentalFeatures"
                      checked={settings.experimentalFeatures}
                      onCheckedChange={(checked) => handleSettingChange('experimentalFeatures', checked)}
                    />
                    <Label htmlFor="experimentalFeatures">Enable experimental features</Label>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={handleSaveSettings}
                disabled={isLoading}
                className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-300 transform hover:scale-105"
              >
                <Save className="h-5 w-5 mr-2" />
                {isLoading ? 'Saving...' : 'Save Settings'}
              </Button>
              
              <Button
                onClick={handleResetSettings}
                variant="outline"
                className="flex-1 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
              >
                Reset to Defaults
              </Button>
            </div>
          </div>
        </Card>

        {/* Help Section */}
        <Card className="mt-6 p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border-0 shadow-xl shadow-blue-500/10">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                <HelpCircle className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
                Help & Support
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* API Key Help */}
              <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-200 dark:border-blue-700">
                <div className="flex items-center gap-3 mb-3">
                  <Key className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200">API Key Setup</h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  Get your free API key from Groq to enable AI-powered code explanations and exam generation.
                </p>
                <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                  <li>• Visit <a href="https://console.groq.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">console.groq.com</a></li>
                  <li>• Create a free account</li>
                  <li>• Generate an API key</li>
                  <li>• Paste it in the settings above</li>
                </ul>
              </div>

              {/* Theme Help */}
              <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-700">
                <div className="flex items-center gap-3 mb-3">
                  <Palette className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200">Theme Options</h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  Customize your app appearance with light, dark, or system-based themes.
                </p>
                <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                  <li>• Light: Clean, bright interface</li>
                  <li>• Dark: Easy on the eyes</li>
                  <li>• System: Follows your OS preference</li>
                  <li>• Customize font sizes and code themes</li>
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SettingsPage;


