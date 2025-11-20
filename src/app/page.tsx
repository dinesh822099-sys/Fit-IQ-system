import {
  LayoutGrid,
  Ruler,
  Shirt,
  Sparkles,
  Heart,
} from 'lucide-react';

import Header from '@/components/Header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Dashboard from '@/components/dashboard/Dashboard';
import FitIqSizer from '@/components/dashboard/FitIqSizer';
import VirtualTryOn from '@/components/dashboard/VirtualTryOn';
import StyleRecommendations from '@/components/dashboard/StyleRecommendations';
import DigitalWardrobe from '@/components/dashboard/DigitalWardrobe';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
            <TabsTrigger value="dashboard">
              <LayoutGrid className="mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="fitiq">
              <Ruler className="mr-2" />
              FitIQ Sizer
            </TabsTrigger>
            <TabsTrigger value="tryon">
              <Shirt className="mr-2" />
              Virtual Try-On
            </TabsTrigger>
            <TabsTrigger value="recommendations">
              <Sparkles className="mr-2" />
              Recommendations
            </TabsTrigger>
            <TabsTrigger value="wardrobe">
              <Heart className="mr-2" />
              Wardrobe
            </TabsTrigger>
          </TabsList>
          <TabsContent value="dashboard" className="mt-4">
            <Dashboard />
          </TabsContent>
          <TabsContent value="fitiq" className="mt-4">
            <FitIqSizer />
          </TabsContent>
          <TabsContent value="tryon" className="mt-4">
            <VirtualTryOn />
          </TabsContent>
          <TabsContent value="recommendations" className="mt-4">
            <StyleRecommendations />
          </TabsContent>
          <TabsContent value="wardrobe" className="mt-4">
            <DigitalWardrobe />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
