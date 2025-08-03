import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Heart, Users, Target, Gift, Star } from "lucide-react";
import { AnimatedLogo } from "./AnimatedLogo";
import { FloatingMetal } from "./MetalAccents";

export function DonationSection() {
  const [donationAmount, setDonationAmount] = useState("25");
  const [customAmount, setCustomAmount] = useState("");
  const [showCustom, setShowCustom] = useState(false);
  const [totalRaised, setTotalRaised] = useState(18450);
  const [donorCount, setDonorCount] = useState(327);

  const presetAmounts = ["10", "25", "50", "100"];
  const goal = 25000;
  const progress = (totalRaised / goal) * 100;

  const handleDonate = () => {
    const amount = showCustom ? parseFloat(customAmount) : parseFloat(donationAmount);
    if (amount > 0) {
      setTotalRaised(prev => prev + amount);
      setDonorCount(prev => prev + 1);
      // In a real app, this would integrate with a payment processor
      alert(`Thank you for supporting the ATROYOUNCE community with your generous donation of $${amount}!`);
    }
  };

  const handleAmountSelect = (amount: string) => {
    setDonationAmount(amount);
    setShowCustom(false);
    setCustomAmount("");
  };

  const handleCustomAmount = () => {
    setShowCustom(true);
    setDonationAmount("");
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100 relative overflow-hidden">
      {/* Background Floating Metal Accents - Low Z-Index */}
      <div className="absolute inset-0 z-0">
        <FloatingMetal type="bronze" size="md" position={{ top: '20%', right: '15%' }} delay={600} />
        <FloatingMetal type="charcoal" size="sm" position={{ bottom: '35%', left: '10%' }} delay={1000} />
        <FloatingMetal type="gold" size="sm" position={{ top: '60%', right: '25%' }} delay={800} />
        <FloatingMetal type="silver" size="lg" position={{ bottom: '10%', left: '20%' }} delay={1200} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <AnimatedLogo size="md" />
              <h2 className="text-3xl font-bold">Support ATROYOUNCE Artisan Communities</h2>
            </div>
            <p className="text-muted-foreground text-lg">
              Help ATROYOUNCE continue supporting the skilled artisans and sustainable practices that make the SharkFin Collection possible
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Donation Form */}
            <div className="space-y-6">
              <Card className="p-6">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <AnimatedLogo size="sm" />
                    <h3 className="font-semibold">Support ATROYOUNCE Values</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Your contribution helps ATROYOUNCE maintain fair wages, provide education, and promote 
                    sustainable practices within our global network of jewelry crafting communities.
                  </p>

                  {/* Amount Selection */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Select Amount</label>
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      {presetAmounts.map((amount) => (
                        <Button
                          key={amount}
                          variant={donationAmount === amount && !showCustom ? "default" : "outline"}
                          onClick={() => handleAmountSelect(amount)}
                          className="h-12"
                        >
                          ${amount}
                        </Button>
                      ))}
                    </div>
                    
                    <Button
                      variant={showCustom ? "default" : "outline"}
                      onClick={handleCustomAmount}
                      className="w-full h-12 mb-4"
                    >
                      Custom Amount
                    </Button>

                    {showCustom && (
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                        <Input
                          type="number"
                          placeholder="Enter amount"
                          value={customAmount}
                          onChange={(e) => setCustomAmount(e.target.value)}
                          className="pl-8"
                        />
                      </div>
                    )}
                  </div>

                  {/* Donation Impact */}
                  <div className="bg-slate-50 rounded-lg p-4">
                    <h4 className="font-medium mb-2">Your ATROYOUNCE Impact</h4>
                    <div className="text-sm text-muted-foreground space-y-1">
                      {(showCustom ? parseFloat(customAmount) || 0 : parseFloat(donationAmount)) >= 100 && (
                        <div>• Fund a month of advanced jewelry training for 2 artisans</div>
                      )}
                      {(showCustom ? parseFloat(customAmount) || 0 : parseFloat(donationAmount)) >= 50 && (
                        <div>• Provide precision tools for SharkFin Collection crafting</div>
                      )}
                      {(showCustom ? parseFloat(customAmount) || 0 : parseFloat(donationAmount)) >= 25 && (
                        <div>• Support ATROYOUNCE sustainable sourcing initiatives</div>
                      )}
                      <div>• Help maintain ATROYOUNCE's fair wage standards</div>
                    </div>
                  </div>

                  <Button 
                    onClick={handleDonate}
                    className="w-full h-12 bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900"
                    disabled={
                      (!showCustom && !donationAmount) || 
                      (showCustom && (!customAmount || parseFloat(customAmount) <= 0))
                    }
                  >
                    <Heart className="w-5 h-5 mr-2" />
                    Support ATROYOUNCE ${showCustom ? customAmount || "0" : donationAmount}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Secure donation. 100% goes directly to ATROYOUNCE community programs.
                  </p>
                </div>
              </Card>
            </div>

            {/* Campaign Progress */}
            <div className="space-y-6">
              <Card className="p-6">
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-slate-600" />
                    <h3 className="font-semibold">ATROYOUNCE Community Fund</h3>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="text-2xl font-bold">${totalRaised.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">raised of ${goal.toLocaleString()} goal</div>
                      </div>
                      <Badge variant="secondary" className="mb-1">
                        {Math.round(progress)}% complete
                      </Badge>
                    </div>

                    <Progress value={progress} className="h-3" />

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                      <div className="text-center">
                        <div className="text-xl font-bold text-slate-600">{donorCount}</div>
                        <div className="text-sm text-muted-foreground">ATROYOUNCE supporters</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-slate-600">12</div>
                        <div className="text-sm text-muted-foreground">days remaining</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-slate-600" />
                    <h3 className="font-semibold">Recent ATROYOUNCE Supporters</h3>
                  </div>

                  <div className="space-y-3">
                    {[
                      { name: "Sarah M.", amount: 50, time: "2 hours ago" },
                      { name: "Anonymous", amount: 25, time: "4 hours ago" },
                      { name: "Michael R.", amount: 100, time: "6 hours ago" },
                      { name: "Jennifer L.", amount: 75, time: "8 hours ago" }
                    ].map((supporter, index) => (
                      <div key={index} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center overflow-hidden">
                            <AnimatedLogo size="sm" />
                          </div>
                          <div>
                            <div className="font-medium text-sm">{supporter.name}</div>
                            <div className="text-xs text-muted-foreground">{supporter.time}</div>
                          </div>
                        </div>
                        <div className="text-sm font-medium">${supporter.amount}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-slate-50 to-slate-100">
                <div className="text-center space-y-4">
                  <Gift className="w-12 h-12 text-slate-600 mx-auto" />
                  <h4 className="font-semibold">ATROYOUNCE Appreciation Rewards</h4>
                  <div className="text-sm text-muted-foreground space-y-2">
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-slate-500" />
                      <span>$25+ ATROYOUNCE community certificate</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-slate-500" />
                      <span>$50+ SharkFin Collection artisan story book</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-slate-500" />
                      <span>$100+ 10% off next ATROYOUNCE purchase</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}