import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, CloudRain, Sun, CloudSnow, CloudDrizzle, Wind } from "lucide-react";

interface ForecastDay {
  date: string;
  temp: number;
  condition: string;
  description: string;
}

const WeatherForecast = () => {
  const [data, setData] = useState<ForecastDay[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        setIsLoading(true);
        setError("");

        const API_KEY = "895284fb2d2c50a520ea537456963d9c";
        const city = "London";

        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch forecast");
        }

        const result = await response.json();

        // Get one forecast per day (at noon) for the next 5 days
        const dailyForecasts: ForecastDay[] = [];
        const processedDates = new Set<string>();

        result.list.forEach((item: any) => {
          const date = new Date(item.dt * 1000);
          const dateStr = date.toLocaleDateString();
          
          // Take the forecast closest to noon for each day
          if (!processedDates.has(dateStr) && dailyForecasts.length < 5) {
            processedDates.add(dateStr);
            dailyForecasts.push({
              date: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
              temp: Math.round(item.main.temp),
              condition: item.weather[0].main,
              description: item.weather[0].description,
            });
          }
        });

        setData(dailyForecasts);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not fetch forecast");
      } finally {
        setIsLoading(false);
      }
    };

    fetchForecast();
  }, []);

  const getWeatherIcon = (condition: string) => {
    const iconProps = { size: 32, className: "text-primary" };
    
    switch (condition.toLowerCase()) {
      case "clear":
        return <Sun {...iconProps} />;
      case "rain":
        return <CloudRain {...iconProps} />;
      case "drizzle":
        return <CloudDrizzle {...iconProps} />;
      case "snow":
        return <CloudSnow {...iconProps} />;
      case "clouds":
        return <Cloud {...iconProps} />;
      default:
        return <Wind {...iconProps} />;
    }
  };

  if (isLoading) {
    return (
      <Card className="w-full max-w-2xl mx-auto animate-fade-in">
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">Loading forecast...</p>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="w-full max-w-2xl mx-auto animate-fade-in border-destructive">
        <CardContent className="p-8 text-center">
          <p className="text-destructive font-medium">Error</p>
          <p className="text-sm text-muted-foreground mt-2">{error}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-fade-in">
      <Card>
        <CardHeader>
          <CardTitle>5-Day Weather Forecast</CardTitle>
          <CardDescription>Upcoming weather conditions for London</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {data.map((day, index) => (
              <Card key={index} className="bg-muted/50 border-muted">
                <CardContent className="p-4 text-center space-y-3">
                  <p className="text-sm font-medium text-foreground">{day.date}</p>
                  <div className="flex justify-center">
                    {getWeatherIcon(day.condition)}
                  </div>
                  <p className="text-2xl font-bold text-foreground">{day.temp}°C</p>
                  <p className="text-xs text-muted-foreground capitalize">{day.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WeatherForecast;
