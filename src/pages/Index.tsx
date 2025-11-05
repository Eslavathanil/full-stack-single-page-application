import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import WeatherModule from "@/components/WeatherModule";
import WeatherForecast from "@/components/WeatherForecast";
import CurrencyConverter from "@/components/CurrencyConverter";
import QuoteGenerator from "@/components/QuoteGenerator";
import { Cloud, DollarSign, Sparkles, CalendarDays } from "lucide-react";

const Index = () => {
  const [activeTab, setActiveTab] = useState("weather");

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center space-y-4 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            InfoHub
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your daily utilities dashboard for weather updates, currency conversion, and inspiration
          </p>
        </header>

        {/* Tabs Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8 bg-card shadow-md">
            <TabsTrigger value="weather" className="flex items-center gap-2">
              <Cloud className="w-4 h-4" />
              <span className="hidden sm:inline">Weather</span>
            </TabsTrigger>
            <TabsTrigger value="forecast" className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4" />
              <span className="hidden sm:inline">Forecast</span>
            </TabsTrigger>
            <TabsTrigger value="currency" className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              <span className="hidden sm:inline">Currency</span>
            </TabsTrigger>
            <TabsTrigger value="quotes" className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">Quotes</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="weather" className="mt-0">
            <WeatherModule />
          </TabsContent>

          <TabsContent value="forecast" className="mt-0">
            <WeatherForecast />
          </TabsContent>

          <TabsContent value="currency" className="mt-0">
            <CurrencyConverter />
          </TabsContent>

          <TabsContent value="quotes" className="mt-0">
            <QuoteGenerator />
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <footer className="text-center text-sm text-muted-foreground animate-fade-in">
          <p>Built with React + TypeScript • Powered by public APIs</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
