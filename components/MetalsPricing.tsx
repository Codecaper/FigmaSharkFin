import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { TrendingUp, TrendingDown, Minus, RefreshCw, DollarSign } from "lucide-react";
import { AnimatedLogo } from "./AnimatedLogo";
import { FloatingMetal } from "./MetalAccents";

export function MetalsPricing() {
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simulated market data converted to grams with realistic pricing
  // 1 troy ounce = 31.1035 grams
  const [metals, setMetals] = useState([
    {
      name: "Gold",
      symbol: "AU",
      price: 66.38, // $2065.40 / 31.1035 grams
      change: 0.41, // $12.80 / 31.1035 grams
      percentage: 0.62,
      unit: "per gram",
      color: "amber",
      description: "999 Pure Gold - Investment Grade",
      purity: "99.9%"
    },
    {
      name: "Silver", 
      symbol: "AG",
      price: 0.78, // $24.18 / 31.1035 grams
      change: -0.011, // -$0.34 / 31.1035 grams
      percentage: -1.39,
      unit: "per gram",
      color: "slate",
      description: "999 Pure Silver - Investment Grade",
      purity: "99.9%"
    },
    {
      name: "Platinum",
      symbol: "PT", 
      price: 33.25, // $1034.50 / 31.1035 grams
      change: 0.26, // $8.20 / 31.1035 grams
      percentage: 0.80,
      unit: "per gram",
      color: "blue",
      description: "999 Pure Platinum - Investment Grade",
      purity: "99.9%"
    },
    {
      name: "Copper",
      symbol: "CU",
      price: 0.0089, // $8950 / 1,000,000 grams (1 ton)
      change: -0.000125, // -$125 / 1,000,000 grams
      percentage: -1.38,
      unit: "per gram",
      color: "orange", 
      description: "999 Pure Copper - Investment Grade",
      purity: "99.9%"
    }
  ]);

  const refreshPrices = async () => {
    setIsRefreshing(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simulate price fluctuations
    setMetals(prev => prev.map(metal => {
      // Smaller fluctuations for per-gram pricing
      const fluctuationPercent = (Math.random() - 0.5) * 0.04; // 4% max change
      const fluctuation = metal.price * fluctuationPercent;
      const newPrice = Math.max(0, metal.price + fluctuation);
      const newChange = fluctuation;
      const newPercentage = (fluctuation / metal.price) * 100;
      
      return {
        ...metal,
        price: Number(newPrice.toFixed(metal.name === 'Copper' ? 6 : 2)),
        change: Number(newChange.toFixed(metal.name === 'Copper' ? 6 : 3)),
        percentage: Number(newPercentage.toFixed(2))
      };
    }));
    
    setLastUpdate(new Date());
    setIsRefreshing(false);
  };

  // Auto refresh every 30 seconds (simulated)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isRefreshing) {
        refreshPrices();
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [isRefreshing]);

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-4 h-4 text-green-600" />;
    if (change < 0) return <TrendingDown className="w-4 h-4 text-red-600" />;
    return <Minus className="w-4 h-4 text-gray-600" />;
  };

  const getTrendColor = (change: number) => {
    if (change > 0) return "text-green-600";
    if (change < 0) return "text-red-600";
    return "text-gray-600";
  };

  const formatPrice = (price: number, metalName: string) => {
    if (metalName === 'Copper') {
      return price.toFixed(6);
    }
    return price.toFixed(2);
  };

  const formatChange = (change: number, metalName: string) => {
    if (metalName === 'Copper') {
      return change.toFixed(6);
    }
    return change.toFixed(3);
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Floating Metal Accents - Low Z-Index */}
      <div className="absolute inset-0 z-0">
        <FloatingMetal type="gold" size="md" position={{ top: '15%', left: '12%' }} delay={500} />
        <FloatingMetal type="silver" size="sm" position={{ top: '70%', right: '18%' }} delay={900} />
        <FloatingMetal type="copper" size="lg" position={{ bottom: '25%', left: '8%' }} delay={1300} />
        <FloatingMetal type="bronze" size="sm" position={{ top: '45%', right: '8%' }} delay={700} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <AnimatedLogo size="md" />
            <h2 className="text-3xl font-bold">Precious Metals Market</h2>
          </div>
          <p className="text-muted-foreground">Live pricing per gram for ATROYOUNCE investment-grade pure metals</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {metals.map((metal, index) => (
            <Card key={metal.symbol} className="p-6 hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">{metal.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        {metal.symbol}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {metal.purity}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {getTrendIcon(metal.change)}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <div className="text-2xl font-bold">
                    ${formatPrice(metal.price, metal.name)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {metal.unit}
                  </div>
                </div>

                {/* Change */}
                <div className={`flex items-center gap-2 ${getTrendColor(metal.change)}`}>
                  <span className="text-sm font-medium">
                    {metal.change > 0 ? '+' : ''}${formatChange(metal.change, metal.name)}
                  </span>
                  <span className="text-sm">
                    ({metal.percentage > 0 ? '+' : ''}{metal.percentage}%)
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-muted-foreground border-t pt-3">
                  {metal.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Market Summary */}
        <div className="mt-12">
          <Card className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <AnimatedLogo size="sm" />
                  <h3 className="font-semibold">ATROYOUNCE Market Summary</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Last updated: {lastUpdate.toLocaleTimeString()} • Prices in USD per gram • 999 Pure Metals
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={refreshPrices}
                  disabled={isRefreshing}
                  className="flex items-center gap-2"
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                  {isRefreshing ? 'Updating...' : 'Refresh'}
                </Button>
                
                <Button variant="outline" size="sm">
                  View Charts
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Price Impact on Product */}
        <div className="mt-8">
          <Card className="p-6 bg-gradient-to-br from-slate-50 to-slate-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <AnimatedLogo size="sm" />
                  <h3 className="font-semibold">How Pure Metal Prices Affect ATROYOUNCE Jewelry</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  ATROYOUNCE jewelry prices reflect pure metal market fluctuations. The SharkFin Nose Ring 
                  uses approximately 2.3 grams of 999 pure gold, representing the full material value as investment-grade jewelry.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="bg-white/50 rounded-lg p-3">
                    <div className="font-medium">Current Gold Value</div>
                    <div className="text-muted-foreground">
                      ${(metals[0].price * 2.3).toFixed(2)} (2.3g)
                    </div>
                  </div>
                  <div className="bg-white/50 rounded-lg p-3">
                    <div className="font-medium">Investment Protection</div>
                    <div className="text-muted-foreground">ATROYOUNCE Buyback Guarantee</div>
                  </div>
                  <div className="bg-white/50 rounded-lg p-3">
                    <div className="font-medium">Pure Metal Premium</div>
                    <div className="text-muted-foreground">999 Investment Grade</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Metal Comparison */}
        <div className="mt-8">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <AnimatedLogo size="sm" />
              <h3 className="font-semibold">SharkFin Collection Metal Value (2.3g)</h3>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {metals.map((metal) => (
                <div key={metal.symbol} className="text-center p-4 bg-slate-50 rounded-lg">
                  <div className="font-medium">{metal.name}</div>
                  <div className="text-lg font-bold mt-1">
                    ${(metal.price * 2.3).toFixed(2)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    ${formatPrice(metal.price, metal.name)}/g
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}