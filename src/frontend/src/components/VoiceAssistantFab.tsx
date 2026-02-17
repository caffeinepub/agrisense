import { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useVoiceAssistant } from '../hooks/useVoiceAssistant';
import { toast } from 'sonner';

type TabId = 'home' | 'monitor' | 'scan' | 'advisory' | 'profile';

interface VoiceAssistantFabProps {
  onNavigate: (tab: TabId) => void;
}

export default function VoiceAssistantFab({ onNavigate }: VoiceAssistantFabProps) {
  const { isListening, startListening, stopListening, error } = useVoiceAssistant({
    onCommand: (command) => {
      const lower = command.toLowerCase();
      
      // Navigation commands
      if (lower.includes('home') || lower.includes('dashboard')) {
        onNavigate('home');
        toast.success('Navigating to Home');
      } else if (lower.includes('monitor') || lower.includes('sensor')) {
        onNavigate('monitor');
        toast.success('Navigating to Monitor');
      } else if (lower.includes('scan') || lower.includes('disease')) {
        onNavigate('scan');
        toast.success('Navigating to Scan');
      } else if (lower.includes('advisory') || lower.includes('advice')) {
        onNavigate('advisory');
        toast.success('Navigating to Advisory');
      } else if (lower.includes('profile') || lower.includes('settings')) {
        onNavigate('profile');
        toast.success('Navigating to Profile');
      } else {
        toast.info(`Command received: "${command}"`);
      }
    },
  });

  const handleToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  if (error) {
    return null; // Hide if voice not supported
  }

  return (
    <Button
      onClick={handleToggle}
      className={`fixed bottom-24 right-4 w-14 h-14 rounded-full shadow-lg z-50 transition-all ${
        isListening
          ? 'bg-red-600 hover:bg-red-700 animate-pulse'
          : 'bg-green-600 hover:bg-green-700'
      }`}
    >
      {isListening ? (
        <MicOff className="w-6 h-6 text-white" />
      ) : (
        <Mic className="w-6 h-6 text-white" />
      )}
    </Button>
  );
}
