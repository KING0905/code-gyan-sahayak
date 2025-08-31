import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface SettingsState {
  theme: 'light' | 'dark' | 'system';
  language: 'English' | 'Hindi';
  apiKey: string;
  showApiKey: boolean;
  notifications: boolean;
  autoSave: boolean;
  fontSize: 'small' | 'medium' | 'large';
  codeTheme: 'default' | 'monokai' | 'dracula' | 'github';
  compactMode: boolean;
  experimentalFeatures: boolean;
}

interface SettingsContextType {
  settings: SettingsState;
  updateSetting: (key: keyof SettingsState, value: any) => void;
  updateSettings: (newSettings: Partial<SettingsState>) => void;
  resetSettings: () => void;
  saveSettings: () => void;
}

const defaultSettings: SettingsState = {
  theme: 'system',
  language: 'English',
  apiKey: '',
  showApiKey: false,
  notifications: true,
  autoSave: true,
  fontSize: 'medium',
  codeTheme: 'default',
  compactMode: false,
  experimentalFeatures: false
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};

interface SettingsProviderProps {
  children: ReactNode;
}

export const SettingsProvider: React.FC<SettingsProviderProps> = ({ children }) => {
  const [settings, setSettings] = useState<SettingsState>(defaultSettings);

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('app-settings');
    const savedApiKey = localStorage.getItem('groq-api-key');
    
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error('Failed to parse saved settings:', error);
      }
    }
    
    if (savedApiKey) {
      setSettings(prev => ({ ...prev, apiKey: savedApiKey }));
    }
  }, []);

  // Apply theme changes
  useEffect(() => {
    const root = document.documentElement;
    
    if (settings.theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.toggle('dark', systemTheme === 'dark');
    } else {
      root.classList.toggle('dark', settings.theme === 'dark');
    }
  }, [settings.theme]);

  // Apply font size changes
  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = {
      small: '14px',
      medium: '16px',
      large: '18px'
    }[settings.fontSize];
  }, [settings.fontSize]);

  const updateSetting = (key: keyof SettingsState, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const updateSettings = (newSettings: Partial<SettingsState>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    localStorage.removeItem('app-settings');
    localStorage.removeItem('groq-api-key');
  };

  const saveSettings = () => {
    localStorage.setItem('app-settings', JSON.stringify(settings));
    
    if (settings.apiKey) {
      localStorage.setItem('groq-api-key', settings.apiKey);
    } else {
      localStorage.removeItem('groq-api-key');
    }
  };

  const value: SettingsContextType = {
    settings,
    updateSetting,
    updateSettings,
    resetSettings,
    saveSettings
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};
