import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Shield, Award, Gem, Zap } from "lucide-react";

export function ProductDescription() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Description */}
          <div className="lg:col-span-2">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-6">SharkFin Precision Nose Ring</h2>
                <div className="flex flex-wrap gap-2 mb-6">
                  <Badge variant="secondary">SharkFin Collection</Badge>
                  <Badge variant="secondary">ATROYOUNCE</Badge>
                  <Badge variant="secondary">Investment Grade</Badge>
                  <Badge variant="secondary">999 Pure</Badge>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The SharkFin Precision Nose Ring represents the apex of ATROYOUNCE's investment jewelry philosophy - where oceanic power meets sophisticated elegance and pure metal integrity. This striking piece from our exclusive SharkFin Collection features angular, predatory lines that command attention while maintaining the investment-grade craftsmanship ATROYOUNCE is renowned for. Each piece embodies the sleek precision of a shark's fin cutting through water, crafted entirely from 999 pure precious metals.
                </p>
              </div>

              <Tabs defaultValue="description" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="description">Description</TabsTrigger>
                  <TabsTrigger value="materials">Materials</TabsTrigger>
                  <TabsTrigger value="investment">Investment</TabsTrigger>
                  <TabsTrigger value="care">Care</TabsTrigger>
                </TabsList>
                
                <TabsContent value="description" className="mt-6">
                  <Card className="p-6">
                    <h3 className="font-semibold mb-4">SharkFin Collection Design Story</h3>
                    <div className="space-y-4 text-muted-foreground">
                      <p>
                        The SharkFin Collection draws inspiration from the ocean's most efficient predators. Each piece captures the raw power and streamlined elegance of sharks, translating their fluid dynamics into investment-grade wearable art. This nose ring specifically echoes the sharp, angular silhouette of a dorsal fin breaking the surface.
                      </p>
                      <p>
                        ATROYOUNCE designers studied marine biology and hydrodynamics to perfect these geometric forms. The result is jewelry that doesn't just adorn - it empowers while preserving and growing wealth. The sharp angles and precise lines create visual impact while maintaining the comfort and safety standards that define the ATROYOUNCE brand.
                      </p>
                      <p>
                        Limited to 500 pieces worldwide, each SharkFin Collection item is individually numbered and authenticated. This exclusivity, combined with pure metal composition, ensures that wearing ATROYOUNCE means joining an elite community of individuals who appreciate both artistic innovation and sound investment principles.
                      </p>
                    </div>
                  </Card>
                </TabsContent>
                
                <TabsContent value="materials" className="mt-6">
                  <Card className="p-6">
                    <h3 className="font-semibold mb-4">ATROYOUNCE Pure Metal Standards</h3>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50 rounded-lg">
                          <h4 className="font-medium text-slate-800">999 Pure Gold</h4>
                          <ul className="text-sm text-slate-700 mt-2 space-y-1">
                            <li>• 99.9% pure gold content</li>
                            <li>• No alloy dilution</li>
                            <li>• Investment-grade purity</li>
                            <li>• Eternal value preservation</li>
                          </ul>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg">
                          <h4 className="font-medium text-blue-800">Precision Engineering</h4>
                          <ul className="text-sm text-blue-700 mt-2 space-y-1">
                            <li>• Hydrodynamic-inspired design</li>
                            <li>• CNC precision cutting</li>
                            <li>• Mirror-polished edges</li>
                            <li>• Seamless hinged closure</li>
                          </ul>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-lg">
                        <h4 className="font-medium">ATROYOUNCE Purity Guarantee</h4>
                        <p className="text-sm text-muted-foreground mt-2">
                          Every piece is hallmarked with 999 purity certification. Our pure metal composition eliminates alloy-related skin reactions while maintaining the highest investment value. Each SharkFin piece comes with independent assay verification.
                        </p>
                      </div>
                    </div>
                  </Card>
                </TabsContent>
                
                <TabsContent value="investment" className="mt-6">
                  <Card className="p-6">
                    <h3 className="font-semibold mb-4">ATROYOUNCE Investment Philosophy</h3>
                    <div className="space-y-4">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Award className="w-6 h-6 text-slate-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">Pure Metal Value</h4>
                          <p className="text-sm text-muted-foreground">
                            999 pure precious metals maintain intrinsic value independent of fashion trends, making each SharkFin piece a tangible asset.
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Gem className="w-6 h-6 text-slate-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">Scarcity Premium</h4>
                          <p className="text-sm text-muted-foreground">
                            Limited to 500 pieces globally, SharkFin Collection items appreciate through both metal value and collectible rarity.
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Zap className="w-6 h-6 text-slate-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">Liquidity & Certification</h4>
                          <p className="text-sm text-muted-foreground">
                            ATROYOUNCE provides buyback guarantees and independent certification for easy liquidation when needed.
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </TabsContent>
                
                <TabsContent value="care" className="mt-6">
                  <Card className="p-6">
                    <h3 className="font-semibold mb-4">Pure Metal Care Instructions</h3>
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-medium mb-2">Daily Care</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• Clean hands before handling your ATROYOUNCE jewelry</li>
                          <li>• Remove before swimming or water activities</li>
                          <li>• Store in provided ATROYOUNCE jewelry case</li>
                          <li>• Avoid contact with cosmetics and hair products</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Pure Metal Maintenance</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• Use ATROYOUNCE pure metal cleaning solution</li>
                          <li>• Gentle soap and warm water for routine cleaning</li>
                          <li>• Soft bristle brush for detailed edge cleaning</li>
                          <li>• Pat dry with ATROYOUNCE microfiber cloth</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Investment Protection</h4>
                        <p className="text-sm text-muted-foreground">
                          ATROYOUNCE offers complimentary annual inspections and professional polishing for all SharkFin Collection pieces. 
                          Our care maintains both aesthetic appeal and investment value integrity.
                        </p>
                      </div>
                    </div>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Sidebar Features */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">ATROYOUNCE Guarantees</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-slate-600 mt-0.5" />
                  <div>
                    <div className="font-medium">Investment Protection</div>
                    <div className="text-sm text-muted-foreground">Full value guarantee & buyback</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-slate-600 mt-0.5" />
                  <div>
                    <div className="font-medium">999 Purity Certified</div>
                    <div className="text-sm text-muted-foreground">Independent assay verification</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Gem className="w-5 h-5 text-slate-600 mt-0.5" />
                  <div>
                    <div className="font-medium">Pure Metal Safety</div>
                    <div className="text-sm text-muted-foreground">No alloy skin reactions</div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-slate-50 to-slate-100">
              <h3 className="font-semibold mb-4">Authentication</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Collection:</span>
                  <span className="text-sm font-mono">SHARKFIN-2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Product Code:</span>
                  <span className="text-sm font-mono">SF-NS-001</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Metal Purity:</span>
                  <span className="text-sm font-mono">999 (Pure)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">ATROYOUNCE Crafted:</span>
                  <span className="text-sm">January 2024</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Specifications</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Material:</span>
                  <span>999 Pure Gold</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Gauge:</span>
                  <span>16G (1.2mm)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Inner Diameter:</span>
                  <span>8mm (5/16")</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Design Width:</span>
                  <span>12mm (15/32")</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Weight:</span>
                  <span>2.3g</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}