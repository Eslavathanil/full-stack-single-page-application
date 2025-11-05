import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowRightLeft } from "lucide-react";

interface ConversionResult {
  usd: number;
  eur: number;
}

const CurrencyConverter = () => {
  const [amount, setAmount] = useState("100");
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const convertCurrency = async () => {
    try {
      setIsLoading(true);
      setError("");

      const numAmount = parseFloat(amount);
      if (isNaN(numAmount) || numAmount <= 0) {
        setError("Please enter a valid amount");
        return;
      }

      // Using ExchangeRate-API free tier
      const response = await fetch(
        `https://api.exchangerate-api.com/v4/latest/INR`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch exchange rates");
      }

      const data = await response.json();
      
      setResult({
        usd: parseFloat((numAmount * data.rates.USD).toFixed(2)),
        eur: parseFloat((numAmount * data.rates.EUR).toFixed(2)),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not fetch currency rates");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="animate-fade-in hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle>Currency Converter</CardTitle>
        <CardDescription>Convert INR to USD and EUR</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="amount" className="text-sm font-medium">
              Amount (INR)
            </label>
            <Input
              id="amount"
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="text-lg"
            />
          </div>
          
          <Button 
            onClick={convertCurrency} 
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90"
          >
            {isLoading ? (
              "Converting..."
            ) : (
              <>
                <ArrowRightLeft className="w-4 h-4 mr-2" />
                Convert
              </>
            )}
          </Button>
        </div>

        {error && (
          <div className="p-4 bg-destructive/10 border border-destructive rounded-lg">
            <p className="text-sm text-destructive text-center">{error}</p>
          </div>
        )}

        {result && !error && (
          <div className="grid grid-cols-2 gap-4 animate-fade-in">
            <div className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/20">
              <p className="text-sm text-muted-foreground mb-1">USD</p>
              <p className="text-2xl font-bold text-primary">${result.usd}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-lg border border-secondary/20">
              <p className="text-sm text-muted-foreground mb-1">EUR</p>
              <p className="text-2xl font-bold text-secondary">€{result.eur}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CurrencyConverter;
