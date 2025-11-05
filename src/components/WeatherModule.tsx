import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, CloudRain, Sun, Wind } from "lucide-react";

interface WeatherData {
  temperature: number;
  condition: string;
  city: string;
  description: string;
}

const WeatherModule = () => {
  const [data, setData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setIsLoading(true);
        setError("");
        
        // Using OpenWeatherMap API - free tier
        const API_KEY = "895284fb2d2c50a520ea537456963d9c"; // Demo key
        const city = "London";
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch weather data");
        }

        const result = await response.json();
        
        setData({
          temperature: Math.round(result.main.temp),
          condition: result.weather[0].main,
          city: result.name,
          description: result.weather[0].description,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not fetch weather data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchWeather();
  }, []);

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "rain":
      case "drizzle":
        return <CloudRain className="w-16 h-16 text-primary" />;
      case "clouds":
        return <Cloud className="w-16 h-16 text-muted-foreground" />;
      case "clear":
        return <Sun className="w-16 h-16 text-accent" />;
      default:
        return <Wind className="w-16 h-16 text-secondary" />;
    }
  };

  if (isLoading) {
    return (
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle>Weather</CardTitle>
          <CardDescription>Real-time weather information</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-48">
          <div className="animate-pulse text-muted-foreground">Loading weather data...</div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="animate-fade-in border-destructive">
        <CardHeader>
          <CardTitle>Weather</CardTitle>
          <CardDescription>Real-time weather information</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-48">
          <div className="text-destructive text-center">
            <p className="font-semibold">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="animate-fade-in hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle>Weather</CardTitle>
        <CardDescription>Real-time weather in {data?.city}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6 py-8">
        {data && (
          <>
            <div className="flex items-center gap-4">
              {getWeatherIcon(data.condition)}
              <div className="text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {data.temperature}°C
              </div>
            </div>
            <div className="text-center">
              <p className="text-xl font-semibold capitalize">{data.description}</p>
              <p className="text-sm text-muted-foreground mt-1">{data.condition}</p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default WeatherModule;
