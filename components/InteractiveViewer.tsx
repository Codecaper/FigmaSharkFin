import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  RotateCcw, 
  Maximize2, 
  Eye, 
  Palette, 
  Ruler, 
  Zap,
  ChevronUp,
  ChevronDown,
  Info,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import noseRingImage from "figma:asset/68ef109b9d001590aae57f45a05994ba72a43a3d.png";
import copperVariant from "figma:asset/5d1e0c285c9b8c505ac3fec654ba99e1dfaec933.png";
import goldVariant from "figma:asset/b33c4e5e29563664fef0d299a1cb3d660b30a79a.png";
import platinumVariant from "figma:asset/7dfffabe54ee5cd02b33390935a5de173ab04e3f.png";
import silverVariant from "figma:asset/2217e87910554c87d7d4b70dbebd5fa7a62a6250.png";
import sharkFinComplete from "figma:asset/bec76cc19df65c86f55df1ae5233b41e39505a2c.png";
import stemSpiral from "figma:asset/99f24b34a0bd3072d0703d9e0b7350b81b7f0ba6.png";
import { AnimatedLogo } from "./AnimatedLogo";
import { FloatingMetal, MetalButton } from "./MetalAccents";

// Size variants configuration
const sizeVariants = {
  "low-profile": {
    name: "Low-Profile",
    description: "25% smaller • Subtle elegance",
    scale: 0.75,
    icon: ChevronDown,
    weight: "1.8g",
    diameter: "8mm",
    price: "$298",
    details: "About 25% smaller - a lighter take on the three models."
  },
  "flagship": {
    name: "Flagship",
    description: "Standard size • Perfect balance", 
    scale: 1.0,
    icon: Eye,
    weight: "2.3g",
    diameter: "10mm", 
    price: "$352",
    details: "At the center, the balance, the standard from which we get the \"Low-Profile\" and \"Broad In The Beam\".",
    featured: true
  },
  "broad": {
    name: "Broad In The Beam",
    description: "25% larger • Bold statement",
    scale: 1.25,
    icon: ChevronUp,
    weight: "2.8g",
    diameter: "12mm",
    price: "$389",
    details: "About 25% larger - bolder and weighted with presence."
  }
};

// Piercing gauge reference chart
const piercingGauges = [
  { gauge: "20G", mm: "0.8mm", combined: "20G (0.8mm)", description: "Standard nose piercing", width: 6 },
  { gauge: "18G", mm: "1.0mm", combined: "18G (1.0mm)", description: "Most common size", width: 8 },
  { gauge: "16G", mm: "1.2mm", combined: "16G (1.2mm)", description: "Recommended for SharkFin", width: 10, recommended: true },
  { gauge: "14G", mm: "1.6mm", combined: "14G (1.6mm)", description: "Bold, substantial fit", width: 12 }
];

// Metal variants with their properties
const metalVariants = {
  gold: {
    name: "Pure Gold",
    purity: "99.9%",
    image: goldVariant,
    color: "var(--metal-gold)",
    gradient: "var(--gradient-gold)",
    description: "Investment-grade 999 pure gold with exceptional luster"
  },
  silver: {
    name: "Pure Silver", 
    purity: "99.9%",
    image: silverVariant,
    color: "var(--metal-silver)",
    gradient: "var(--gradient-silver)",
    description: "Brilliant 999 pure silver with mirror-like finish"
  },
  platinum: {
    name: "Pure Platinum",
    purity: "99.9%", 
    image: platinumVariant,
    color: "var(--metal-charcoal)",
    gradient: "var(--gradient-charcoal)",
    description: "Premium 999 pure platinum with sophisticated depth"
  },
  copper: {
    name: "Pure Copper",
    purity: "99.9%",
    image: copperVariant, 
    color: "var(--metal-copper)",
    gradient: "var(--gradient-copper)",
    description: "Rich 999 pure copper with warm radiance"
  },
  original: {
    name: "SharkFin Original",
    purity: "99.9%",
    image: noseRingImage,
    color: "var(--metal-bronze)",
    gradient: "var(--gradient-bronze)",
    description: "Signature ATROYOUNCE blend with golden undertones"
  }
};

export function InteractiveViewer() {
  const [selectedMetal, setSelectedMetal] = useState<keyof typeof metalVariants>("gold");
  const [selectedSize, setSelectedSize] = useState<keyof typeof sizeVariants>("flagship");
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isRotating, setIsRotating] = useState(false);
  const [showMetalMatrix, setShowMetalMatrix] = useState(true);

  // Auto-rotation effect
  useEffect(() => {
    if (isRotating) {
      const interval = setInterval(() => {
        setRotationAngle(prev => (prev + 2) % 360);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isRotating]);

  const currentMetal = metalVariants[selectedMetal];
  const currentSize = sizeVariants[selectedSize];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100 relative overflow-hidden">
      {/* Background Floating Metal Accents - Low Z-Index */}
      <div className="absolute inset-0 z-0">
        <FloatingMetal type="silver" size="lg" position={{ top: '20%', left: '5%' }} delay={400} />
        <FloatingMetal type="gold" size="md" position={{ top: '70%', right: '8%' }} delay={800} />
        <FloatingMetal type="copper" size="md" position={{ bottom: '30%', left: '18%' }} delay={1200} />
        <FloatingMetal type="bronze" size="sm" position={{ top: '45%', right: '22%' }} delay={600} />
        <FloatingMetal type="charcoal" size="sm" position={{ bottom: '15%', right: '12%' }} delay={1000} />
        <FloatingMetal type="silver" size="sm" position={{ top: '10%', right: '30%' }} delay={1400} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <AnimatedLogo size="lg" />
            <h2 className="text-4xl font-bold">Interactive Metal Identification</h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the SharkFin Collection with our 3D viewer and intelligent metal recognition system
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* 3D Model Viewer */}
          <div className="lg:col-span-2">
            <Card className="p-8 bg-white/80 backdrop-blur-sm border-2">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-semibold mb-2 flex items-center justify-center gap-3">
                  <RotateCcw className="w-6 h-6" style={{ color: currentMetal.color }} />
                  ATROYOUNCE 3D Viewer
                </h3>
                <p className="text-muted-foreground">
                  {currentMetal.name} • {currentSize.name}
                </p>
              </div>

              {/* 3D Viewer Container */}
              <div className="relative bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl p-8 mb-6">
                <div 
                  className="flex items-center justify-center min-h-[400px]"
                  style={{
                    background: `radial-gradient(circle, rgba(255,255,255,0.9) 0%, transparent 70%)`
                  }}
                >
                  <div 
                    className="relative transition-transform duration-300"
                    style={{
                      transform: `rotate(${rotationAngle}deg) scale(${currentSize.scale})`,
                    }}
                  >
                    <img
                      src={currentMetal.image}
                      alt={`${currentMetal.name} ${currentSize.name}`}
                      className="w-64 h-64 object-contain filter drop-shadow-2xl"
                    />
                    
                    {/* Dynamic Glow Effect */}
                    <div 
                      className="absolute inset-0 rounded-full opacity-30 animate-pulse"
                      style={{
                        background: `radial-gradient(circle, ${currentMetal.color}40 0%, transparent 70%)`,
                        transform: 'scale(1.5)'
                      }}
                    />
                  </div>
                </div>

                {/* 3D Controls */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button
                    size="icon"
                    variant="secondary"
                    onClick={() => setIsRotating(!isRotating)}
                    className={isRotating ? "bg-blue-500 text-white" : ""}
                  >
                    <RotateCcw className={`w-4 h-4 ${isRotating ? "animate-spin" : ""}`} />
                  </Button>
                  <Button
                    size="icon"
                    variant="secondary"
                    onClick={() => setRotationAngle(prev => prev + 90)}
                  >
                    <Maximize2 className="w-4 h-4" />
                  </Button>
                </div>

                {/* Size Scale Indicator */}


                {/* ATROYOUNCE Watermark */}

              </div>

              {/* Current Selection Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="p-4 bg-gradient-to-r from-white to-slate-50">
                  <div className="flex items-center gap-3 mb-2">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ background: currentMetal.gradient }}
                    />
                    <h4 className="font-semibold">{currentMetal.name}</h4>
                    <Badge variant="secondary">{currentMetal.purity}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{currentMetal.description}</p>
                </Card>

                <Card className="p-4 bg-gradient-to-r from-white to-slate-50">
                  <div className="flex items-center gap-3 mb-2">
                    <currentSize.icon className="w-4 h-4" style={{ color: currentMetal.color }} />
                    <h4 className="font-semibold">{currentSize.name}</h4>
                    {currentSize.featured && (
                      <Badge className="bg-amber-600 text-white">FLAGSHIP</Badge>
                    )}
                    <Badge variant="outline">Stem Tech</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{currentSize.description}</p>
                  
                  {/* Size specifications */}
                  <div className="grid grid-cols-3 gap-2 mt-3">
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">Weight</div>
                      <div className="font-medium text-sm">{currentSize.weight}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">Diameter</div>
                      <div className="font-medium text-sm">{currentSize.diameter}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">Starting at</div>
                      <div className="font-medium text-sm">{currentSize.price}</div>
                    </div>
                  </div>
                </Card>
              </div>
            </Card>
          </div>

          {/* Controls Panel */}
          <div className="space-y-6">
            {/* Size Selection */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Ruler className="w-5 h-5" style={{ color: currentMetal.color }} />
                <h3 className="font-semibold">Size Selection</h3>
              </div>
              <div className="space-y-3">
                {Object.entries(sizeVariants).map(([key, size]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedSize(key as keyof typeof sizeVariants)}
                    className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                      selectedSize === key
                        ? 'border-opacity-100 bg-slate-100 scale-105'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                    style={{
                      borderColor: selectedSize === key ? currentMetal.color : undefined
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <size.icon className="w-5 h-5" style={{ 
                        color: selectedSize === key ? currentMetal.color : 'var(--muted-foreground)' 
                      }} />
                      <div>
                        <div className="font-medium">{size.name}</div>
                        <div className="text-sm text-muted-foreground">{size.description}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </Card>

            {/* Metal Matrix */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Palette className="w-5 h-5" style={{ color: currentMetal.color }} />
                  <h3 className="font-semibold">Metal Matrix</h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowMetalMatrix(!showMetalMatrix)}
                >
                  {showMetalMatrix ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </Button>
              </div>
              
              {showMetalMatrix && (
                <div className="grid grid-cols-1 gap-3">
                  {Object.entries(metalVariants).map(([key, metal]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedMetal(key as keyof typeof metalVariants)}
                      className={`p-3 rounded-lg border transition-all text-left ${
                        selectedMetal === key
                          ? 'border-opacity-100 bg-white shadow-lg scale-105'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                      style={{
                        borderColor: selectedMetal === key ? metal.color : undefined
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img
                            src={metal.image}
                            alt={metal.name}
                            className="w-12 h-12 object-contain rounded-lg bg-white border"
                          />
                          <div 
                            className="absolute inset-0 rounded-lg opacity-20"
                            style={{ background: metal.gradient }}
                          />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{metal.name}</div>
                          <div className="text-sm text-muted-foreground flex items-center gap-2">
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ background: metal.gradient }}
                            />
                            {metal.purity}
                          </div>
                        </div>
                        {selectedMetal === key && (
                          <Zap className="w-4 h-4" style={{ color: metal.color }} />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </Card>




          </div>
        </div>

        {/* Enhanced Stem Technology Section */}
        <div className="mt-12">
          <Card className="p-8 bg-gradient-to-br from-slate-50 to-slate-100">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Zap className="w-8 h-8" style={{ color: currentMetal.color }} />
                <h3 className="text-2xl font-bold">Complete Stem Technology</h3>
              </div>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Don't let the simplicity fool you — the Stem is built to feel right, stay secure, and hold its shape.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-8">
              {/* Complete SharkFin with Stem */}
              <div className="text-center space-y-4">
                <img
                  src={sharkFinComplete}
                  alt="ATROYOUNCE SharkFin with Stem Technology"
                  className="w-64 h-64 object-contain mx-auto"
                />
                <div className="space-y-2">
                  <h4 className="font-semibold">Complete SharkFin Assembly</h4>
                  <p className="text-sm text-muted-foreground">
                    The SharkFin design perfectly balanced by our proprietary stem technology
                  </p>
                </div>
              </div>

              {/* Isolated Stem Technology */}
              <div className="text-center space-y-4">
                <img
                  src={stemSpiral}
                  alt="ATROYOUNCE Stem Technology - Golden Coiled Design"
                  className="w-64 h-64 object-contain mx-auto"
                />
                <div className="space-y-2">
                  <h4 className="font-semibold">Golden Coiled Design</h4>
                  <p className="text-sm text-muted-foreground">
                    Soft spiral hugs gently without pinching, designed to move with you
                  </p>
                </div>
              </div>
            </div>

            {/* Enhanced Technology Details */}
            <div className="mb-8">
              <Tabs defaultValue="benefits" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-6">
                  <TabsTrigger value="benefits">Technology Benefits</TabsTrigger>
                  <TabsTrigger value="design">Golden Coil Design</TabsTrigger>
                  <TabsTrigger value="gauges">Gauge Compatibility</TabsTrigger>
                </TabsList>
                
                <TabsContent value="benefits" className="space-y-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-white rounded-lg border">
                      <div className="font-medium text-sm mb-1">Secure Hold</div>
                      <div className="text-xs text-muted-foreground">
                        Spiral design ensures your SharkFin stays perfectly positioned
                      </div>
                    </div>
                    <div className="p-4 bg-white rounded-lg border">
                      <div className="font-medium text-sm mb-1">All-Day Comfort</div>
                      <div className="text-xs text-muted-foreground">
                        No pressure points or pinching, even during extended wear
                      </div>
                    </div>
                    <div className="p-4 bg-white rounded-lg border">
                      <div className="font-medium text-sm mb-1">Universal Compatibility</div>
                      <div className="text-xs text-muted-foreground">
                        Works with standard nose piercing gauges 20G-14G (0.8mm-1.6mm)
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="design" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="text-center">
                      <img
                        src={stemSpiral}
                        alt="ATROYOUNCE Stem Technology - Golden Coiled Design"
                        className="w-48 h-48 object-contain mx-auto mb-4"
                      />
                      <h4 className="font-semibold mb-2">Golden Coiled Design</h4>
                      <p className="text-sm text-muted-foreground">
                        Soft spiral hugs gently without pinching, designed to move with you
                      </p>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="font-semibold">Design Features</h4>
                      <div className="space-y-3">
                        {[
                          "Golden coiled design",
                          "Soft spiral hugs gently", 
                          "No-pinch comfort design",
                          "Perfect balance engineering"
                        ].map((feature, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: currentMetal.color }}
                            />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="gauges" className="space-y-6">
                  <div className="max-w-2xl mx-auto">
                    <h4 className="font-semibold mb-4 text-center">Piercing Gauge Compatibility</h4>
                    <div className="space-y-3">
                      {piercingGauges.map((gauge) => (
                        <div 
                          key={gauge.gauge} 
                          className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                            gauge.recommended 
                              ? 'bg-green-50 border-green-200' 
                              : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div>
                            <div className="font-medium flex items-center gap-2">
                              {gauge.combined}
                              {gauge.recommended && (
                                <Badge variant="secondary" className="bg-green-100 text-green-800">
                                  Recommended
                                </Badge>
                              )}
                            </div>
                            <div className="text-sm text-muted-foreground">{gauge.description}</div>
                          </div>
                          <div className="text-right flex items-center gap-3">
                            <div className="text-sm text-muted-foreground">Actual size</div>
                            <div 
                              className="bg-slate-400 rounded-full"
                              style={{ 
                                width: `${gauge.width}px`, 
                                height: `${gauge.width}px` 
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-blue-900 mb-1">Professional Recommendation</h4>
                          <p className="text-sm text-blue-800">
                            SharkFin Collection designed for healed piercings. Consult professional piercer for gauge selection and stem technology compatibility.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Visual Process */}
            <div 
              className="p-8 rounded-xl relative overflow-hidden"
              style={{ 
                background: `linear-gradient(135deg, ${currentMetal.color}08, ${currentMetal.color}15, ${currentMetal.color}08)`,
                border: `2px solid ${currentMetal.color}20`
              }}
            >
              {/* Decorative background elements */}
              <div className="absolute inset-0">
                <div 
                  className="absolute top-4 right-4 w-20 h-20 rounded-full opacity-5"
                  style={{ background: currentMetal.gradient }}
                />
                <div 
                  className="absolute bottom-4 left-4 w-16 h-16 rounded-full opacity-5"
                  style={{ background: currentMetal.gradient }}
                />
              </div>
              
              <div className="relative z-10 flex items-center justify-center gap-8">
                <div className="text-center">
                  <div 
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-3 border-2 shadow-lg transition-all duration-300 hover:scale-105"
                    style={{ 
                      background: 'var(--gradient-gold)',
                      borderColor: 'var(--metal-gold)',
                      boxShadow: '0 8px 25px var(--metal-gold)25'
                    }}
                  >
                    <span className="text-lg font-bold text-white">1</span>
                  </div>
                  <div className="font-medium" style={{ color: 'var(--metal-gold)' }}>
                    Spiral Insert
                  </div>
                </div>
                
                <ArrowRight 
                  className="w-8 h-8 transition-all duration-300 hover:scale-110" 
                  style={{ color: currentMetal.color }} 
                />
                
                <div className="text-center">
                  <div 
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-3 border-2 shadow-lg transition-all duration-300 hover:scale-105"
                    style={{ 
                      background: 'var(--gradient-copper)',
                      borderColor: 'var(--metal-copper)',
                      boxShadow: '0 8px 25px var(--metal-copper)25'
                    }}
                  >
                    <span className="text-lg font-bold text-white">2</span>
                  </div>
                  <div className="font-medium" style={{ color: 'var(--metal-copper)' }}>
                    Gentle Hug
                  </div>
                </div>
                
                <ArrowRight 
                  className="w-8 h-8 transition-all duration-300 hover:scale-110" 
                  style={{ color: currentMetal.color }} 
                />
                
                <div className="text-center">
                  <div 
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-3 border-2 shadow-lg transition-all duration-300 hover:scale-105"
                    style={{ 
                      background: 'var(--gradient-charcoal)',
                      borderColor: 'var(--metal-charcoal)',
                      boxShadow: '0 8px 25px var(--metal-charcoal)25'
                    }}
                  >
                    <span className="text-lg font-bold text-white">3</span>
                  </div>
                  <div className="font-medium" style={{ color: 'var(--metal-charcoal)' }}>
                    Secure Hold
                  </div>
                </div>
              </div>
              
              {/* Subtle metallic accent line */}
              <div 
                className="absolute bottom-0 left-0 right-0 h-1 rounded-b-xl opacity-30"
                style={{ background: currentMetal.gradient }}
              />
            </div>
          </Card>
        </div>

        {/* Apple-Inspired Selection Experience */}
        <div className="mt-20 -mx-4 md:-mx-8 lg:-mx-16">
          <div 
            className="relative py-24 bg-gradient-to-br from-slate-50 via-white to-slate-100 overflow-hidden"
            style={{
              background: `
                radial-gradient(circle at 20% 20%, ${currentMetal.color}08 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, ${currentMetal.color}05 0%, transparent 50%),
                linear-gradient(135deg, #fafafa 0%, #f8f9fa 50%, #f1f3f4 100%)
              `
            }}
          >
            {/* Decorative Background Elements */}
            <div className="absolute inset-0">
              <div 
                className="absolute top-10 right-10 w-32 h-32 rounded-full opacity-10"
                style={{ background: currentMetal.gradient }}
              />
              <div 
                className="absolute bottom-10 left-10 w-24 h-24 rounded-full opacity-5"
                style={{ background: currentMetal.gradient }}
              />
              <div className="fixed inset-0 bg-gradient-to-t from-white/20 to-transparent pointer-events-none" />
            </div>

            <div className="relative z-10 container mx-auto px-4">
              
              {/* Section Header */}
              <div className="text-center mb-16">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div 
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: currentMetal.gradient }}
                  >
                    <AnimatedLogo size="sm" />
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                    Configure Your
                    <span 
                      className="block mt-2"
                      style={{ color: currentMetal.color }}
                    >
                      SharkFin
                    </span>
                  </h2>
                </div>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Investment-grade 999 pure metals. Three precision-crafted sizes. Unlimited possibilities.
                </p>
              </div>

              {/* Main Selection Grid */}
              <div className="grid lg:grid-cols-2 gap-16 items-start">
                
                {/* Size Selection - Apple Style */}
                <div className="space-y-8">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold mb-2">Choose Your Statement</h3>
                    <p className="text-muted-foreground">
                      All variants feature the signature SharkFin aesthetic
                    </p>
                  </div>

                  {/* Large Featured Display */}
                  <div className="flex justify-center mb-12">
                    <div 
                      className="relative p-8 rounded-3xl transition-all duration-700"
                      style={{ 
                        background: `linear-gradient(145deg, ${currentMetal.color}08, transparent)`,
                        boxShadow: `0 25px 50px -12px ${currentMetal.color}20`
                      }}
                    >
                      <div 
                        className="transition-transform duration-700"
                        style={{ transform: `scale(${currentSize.scale})` }}
                      >
                        <img
                          src={metalVariants[selectedMetal].image}
                          alt={`${currentSize.name} SharkFin`}
                          className="w-48 h-48 object-contain mx-auto metal-shimmer"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Size Selector Cards */}
                  <div className="space-y-4">
                    {Object.entries(sizeVariants).map(([key, variant]) => {
                      const isSelected = selectedSize === key;
                      return (
                        <div
                          key={key}
                          onClick={() => setSelectedSize(key as keyof typeof sizeVariants)}
                          className={`
                            relative p-6 rounded-2xl cursor-pointer transition-all duration-500
                            ${isSelected 
                              ? 'shadow-xl scale-[1.02] bg-white' 
                              : 'hover:shadow-lg hover:scale-[1.01] bg-white/70 hover:bg-white'
                            }
                          `}
                          style={{
                            borderWidth: isSelected ? '2px' : '1px',
                            borderColor: isSelected ? currentMetal.color : 'transparent',
                            boxShadow: isSelected 
                              ? `0 20px 40px -8px ${currentMetal.color}25, 0 0 0 1px ${currentMetal.color}20`
                              : undefined
                          }}
                        >
                          <div className="flex items-center gap-6">
                            <div className="relative">
                              <div 
                                className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500"
                                style={{ 
                                  background: isSelected 
                                    ? currentMetal.gradient 
                                    : `${currentMetal.color}15`
                                }}
                              >
                                <variant.icon 
                                  className="w-8 h-8" 
                                  style={{ 
                                    color: isSelected ? 'white' : currentMetal.color 
                                  }} 
                                />
                              </div>
                              {isSelected && (
                                <div 
                                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center"
                                  style={{ background: currentMetal.color }}
                                >
                                  <CheckCircle className="w-4 h-4 text-white" />
                                </div>
                              )}
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h4 className="text-xl font-bold">{variant.name}</h4>
                                {variant.featured && (
                                  <Badge 
                                    className="text-xs"
                                    style={{ 
                                      background: currentMetal.gradient,
                                      color: 'white'
                                    }}
                                  >
                                    FLAGSHIP
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mb-3">
                                {variant.details}
                              </p>
                              <div className="flex gap-6 text-sm">
                                <span><strong>{variant.weight}</strong> weight</span>
                                <span><strong>{variant.diameter}</strong> diameter</span>
                                <span 
                                  className="font-bold"
                                  style={{ color: currentMetal.color }}
                                >
                                  {variant.price}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Metal Selection - Apple Style */}
                <div className="space-y-8">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold mb-2">Pure Metal Selection</h3>
                    <p className="text-muted-foreground">
                      999 purity precious metals, no alloys
                    </p>
                  </div>

                  {/* Featured Metal Display */}
                  <div 
                    className="relative p-8 rounded-3xl mb-8 text-center overflow-hidden"
                    style={{ 
                      background: currentMetal.gradient,
                      boxShadow: `0 25px 50px -12px ${currentMetal.color}40`
                    }}
                  >
                    <div className="relative z-10">
                      <div 
                        className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-white/30"
                        style={{ background: `${currentMetal.color}20` }}
                      />
                      <h4 className="text-2xl font-bold text-white mb-2">
                        {currentMetal.name}
                      </h4>
                      <Badge className="bg-white/20 text-white border-white/30">
                        {currentMetal.purity}
                      </Badge>
                      <p className="text-white/80 mt-3 text-sm">
                        {currentMetal.description}
                      </p>
                    </div>
                    
                    {/* Decorative Elements */}
                    <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-white/10" />
                    <div className="absolute bottom-4 left-4 w-10 h-10 rounded-full bg-white/5" />
                  </div>

                  {/* Metal Selection Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(metalVariants).map(([key, metal]) => {
                      const isSelected = selectedMetal === key;
                      return (
                        <div
                          key={key}
                          onClick={() => setSelectedMetal(key as keyof typeof metalVariants)}
                          className={`
                            relative p-5 rounded-xl cursor-pointer transition-all duration-500 overflow-hidden
                            ${isSelected 
                              ? 'shadow-xl scale-[1.05] bg-white' 
                              : 'hover:shadow-lg hover:scale-[1.02] bg-white/80 hover:bg-white'
                            }
                          `}
                          style={{
                            borderWidth: isSelected ? '2px' : '1px',
                            borderColor: isSelected ? metal.color : 'transparent',
                            boxShadow: isSelected 
                              ? `0 15px 30px -8px ${metal.color}30`
                              : undefined
                          }}
                        >
                          <div 
                            className="absolute inset-0 opacity-5"
                            style={{ background: metal.gradient }}
                          />
                          
                          <div className="relative z-10 text-center">
                            <div 
                              className="w-12 h-12 rounded-xl mx-auto mb-3 transition-all duration-500"
                              style={{ 
                                background: metal.gradient,
                                transform: isSelected ? 'scale(1.1)' : 'scale(1)'
                              }}
                            />
                            <h5 className="font-bold text-sm mb-1">{metal.name}</h5>
                            <p className="text-xs text-muted-foreground">{metal.purity}</p>
                            
                            {isSelected && (
                              <div 
                                className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center"
                                style={{ background: metal.color }}
                              >
                                <CheckCircle className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action Section */}
              <div className="text-center mt-16 pt-8 border-t border-black/10">
                <div className="max-w-md mx-auto space-y-4">
                  <MetalButton
                    metalType={selectedMetal}
                    className="w-full py-4 text-lg font-semibold text-white shadow-xl hover:shadow-2xl transition-all duration-500"
                    style={{ 
                      background: currentMetal.gradient,
                      transform: 'translateY(0)',
                    }}
                  >
                    Reserve {currentSize.name} • {currentSize.price}
                  </MetalButton>
                  
                  <p className="text-sm text-muted-foreground">
                    Free professional installation at ATROYOUNCE studios
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}