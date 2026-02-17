import { useState } from 'react';
import { Home, Activity, Scan, Lightbulb, User } from 'lucide-react';
import HomeScreen from '../screens/HomeScreen';
import MonitorScreen from '../screens/MonitorScreen';
import ScanScreen from '../screens/ScanScreen';
import AdvisoryScreen from '../screens/AdvisoryScreen';
import ProfileScreen from '../screens/ProfileScreen';
import OfflineIndicator from './OfflineIndicator';
import VoiceAssistantFab from './VoiceAssistantFab';

type TabId = 'home' | 'monitor' | 'scan' | 'advisory' | 'profile';

export default function AppShell() {
  const [activeTab, setActiveTab] = useState<TabId>('home');

  const tabs = [
    { id: 'home' as TabId, label: 'Home', icon: Home },
    { id: 'monitor' as TabId, label: 'Monitor', icon: Activity },
    { id: 'scan' as TabId, label: 'Scan', icon: Scan },
    { id: 'advisory' as TabId, label: 'Advisory', icon: Lightbulb },
    { id: 'profile' as TabId, label: 'Profile', icon: User },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen />;
      case 'monitor':
        return <MonitorScreen />;
      case 'scan':
        return <ScanScreen />;
      case 'advisory':
        return <AdvisoryScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-green-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/assets/generated/app-logo.dim_512x512.png"
            alt="AgriSense"
            className="w-10 h-10"
          />
          <h1 className="text-xl font-bold text-green-800 dark:text-green-200">
            AgriSense
          </h1>
        </div>
        <OfflineIndicator />
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-2 py-2 safe-area-bottom">
        <div className="flex items-center justify-around max-w-lg mx-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition-all ${
                  isActive
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
                <span className={`text-xs font-medium ${isActive ? 'font-semibold' : ''}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Voice Assistant FAB */}
      <VoiceAssistantFab onNavigate={setActiveTab} />
    </div>
  );
}
