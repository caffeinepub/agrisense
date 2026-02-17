import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CropRecommendationPanel from './advisory/CropRecommendationPanel';
import IrrigationAdvisorPanel from './advisory/IrrigationAdvisorPanel';
import WeatherIntelligencePanel from './advisory/WeatherIntelligencePanel';
import AlertsCenterPanel from './advisory/AlertsCenterPanel';

export default function AdvisoryScreen() {
  const [activeTab, setActiveTab] = useState('crop');

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 border border-green-200 dark:border-gray-700 mb-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">AI Advisory</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Get intelligent recommendations for your farm
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-4">
          <TabsTrigger value="crop">Crop</TabsTrigger>
          <TabsTrigger value="irrigation">Irrigation</TabsTrigger>
          <TabsTrigger value="weather">Weather</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="crop">
          <CropRecommendationPanel />
        </TabsContent>

        <TabsContent value="irrigation">
          <IrrigationAdvisorPanel />
        </TabsContent>

        <TabsContent value="weather">
          <WeatherIntelligencePanel />
        </TabsContent>

        <TabsContent value="alerts">
          <AlertsCenterPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}
