import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Quote } from "lucide-react";

interface QuoteData {
  content: string;
  author: string;
}

// Mock data fallback
const MOCK_QUOTES: QuoteData[] = [
  { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { content: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
  { content: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { content: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { content: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
  { content: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { content: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { content: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
];

const QuoteGenerator = () => {
  const [data, setData] = useState<QuoteData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const getRandomMockQuote = (): QuoteData => {
    return MOCK_QUOTES[Math.floor(Math.random() * MOCK_QUOTES.length)];
  };

  const fetchQuote = async () => {
    try {
      setIsLoading(true);
      setError("");
      
      // Try Quotable API first
      const response = await fetch("https://api.quotable.io/random");

      if (!response.ok) {
        throw new Error("API unavailable");
      }

      const result = await response.json();
      
      setData({
        content: result.content,
        author: result.author,
      });
    } catch (err) {
      // Fallback to mock data if API fails
      setData(getRandomMockQuote());
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  if (isLoading) {
    return (
      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle>Daily Motivation</CardTitle>
          <CardDescription>Inspirational quotes to brighten your day</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-48">
          <div className="animate-pulse text-muted-foreground">Loading quote...</div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="animate-fade-in border-destructive">
        <CardHeader>
          <CardTitle>Daily Motivation</CardTitle>
          <CardDescription>Inspirational quotes to brighten your day</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-48">
          <div className="text-destructive text-center">
            <p className="font-semibold">Error</p>
            <p className="text-sm">{error}</p>
            <Button 
              onClick={fetchQuote} 
              variant="outline" 
              className="mt-4"
            >
              Try Again
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="animate-fade-in hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle>Daily Motivation</CardTitle>
        <CardDescription>Inspirational quotes to brighten your day</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 py-8">
        {data && (
          <>
            <div className="relative">
              <Quote className="absolute -top-2 -left-2 w-8 h-8 text-accent/20" />
              <blockquote className="text-xl md:text-2xl font-medium text-center italic px-8 py-4">
                "{data.content}"
              </blockquote>
            </div>
            
            <div className="text-center">
              <p className="text-lg font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                — {data.author}
              </p>
            </div>

            <div className="flex justify-center pt-4">
              <Button
                onClick={fetchQuote}
                variant="outline"
                className="hover:bg-gradient-to-r hover:from-primary/10 hover:to-secondary/10"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                New Quote
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default QuoteGenerator;
