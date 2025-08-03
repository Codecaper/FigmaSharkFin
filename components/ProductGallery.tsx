import { RotateCcw, Eye } from "lucide-react";
import { Card } from "./ui/card";
import { AnimatedLogo } from "./AnimatedLogo";
import { FloatingMetal, MetalButton } from "./MetalAccents";

export function ProductGallery() {

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Background Floating Metal Accents - Low Z-Index */}
      <div className="absolute inset-0 z-0">
        <FloatingMetal type="bronze" size="lg" position={{ top: '15%', left: '8%' }} delay={300} />
        <FloatingMetal type="gold" size="md" position={{ top: '60%', right: '10%' }} delay={700} />
        <FloatingMetal type="charcoal" size="md" position={{ bottom: '25%', left: '12%' }} delay={1100} />
        <FloatingMetal type="copper" size="sm" position={{ top: '35%', right: '18%' }} delay={500} />
        <FloatingMetal type="silver" size="sm" position={{ bottom: '10%', right: '25%' }} delay={900} />
        <FloatingMetal type="bronze" size="sm" position={{ top: '80%', left: '22%' }} delay={1300} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <AnimatedLogo size="md" />
            <h2 className="text-3xl font-bold">Interactive Experiences</h2>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium" 
                 style={{ 
                   background: 'linear-gradient(135deg, rgba(184, 134, 11, 0.1), rgba(184, 115, 51, 0.1))',
                   border: '1px solid var(--metal-gold)',
                   color: 'var(--metal-gold)'
                 }}>
              ✨ Coming Soon
            </div>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Immerse yourself in ATROYOUNCE's cutting-edge technology. Experience the SharkFin Collection through revolutionary 360° viewing and virtual try-on.
          </p>
        </div>

        {/* Interactive Experience Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* 360° Experience */}
          <Card className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
            {/* Coming Soon Overlay */}
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium z-10"
                 style={{ 
                   background: 'linear-gradient(135deg, var(--metal-gold), var(--metal-gold-light))',
                   color: 'white',
                   boxShadow: '0 2px 8px rgba(184, 134, 11, 0.3)'
                 }}>
              Coming Soon
            </div>
            <div className="text-center space-y-6 relative">
              <div className="relative">
                <div className="w-20 h-20 mx-auto bg-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <RotateCcw className="w-10 h-10 text-white group-hover:rotate-180 transition-transform duration-700" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">360°</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-blue-900">ATROYOUNCE 360° Experience</h3>
                <p className="text-blue-800 leading-relaxed">
                  Experience the SharkFin precision in full 360° rotation across all pure metal variants. 
                  Examine every detail of our investment-grade craftsmanship.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-white/60 rounded-lg p-3">
                    <div className="font-semibold text-blue-900">High Resolution</div>
                    <div className="text-blue-700">4K detail capture</div>
                  </div>
                  <div className="bg-white/60 rounded-lg p-3">
                    <div className="font-semibold text-blue-900">All Metals</div>
                    <div className="text-blue-700">999 pure variants</div>
                  </div>
                </div>
                
                <MetalButton 
                  metalType="silver" 
                  className="w-full py-3 text-white shadow-lg hover:shadow-xl transition-all duration-300 opacity-60 cursor-not-allowed"
                  style={{ background: 'var(--gradient-silver)' }}
                  disabled
                >
                  Launch 360° View
                </MetalButton>
              </div>
            </div>
          </Card>

          {/* Virtual Try-On */}
          <Card className="p-8 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
            {/* Coming Soon Overlay */}
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium z-10"
                 style={{ 
                   background: 'linear-gradient(135deg, var(--metal-gold), var(--metal-gold-light))',
                   color: 'white',
                   boxShadow: '0 2px 8px rgba(184, 134, 11, 0.3)'
                 }}>
              Coming Soon
            </div>
            <div className="text-center space-y-6 relative">
              <div className="relative">
                <div className="w-20 h-20 mx-auto bg-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Eye className="w-10 h-10 text-white group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                  <AnimatedLogo size="xs" />
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-purple-900">ATROYOUNCE Virtual Try-On</h3>
                <p className="text-purple-800 leading-relaxed">
                  Try different pure metal variants virtually using ATROYOUNCE's AR technology. 
                  See how each investment piece looks on you before you invest.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-white/60 rounded-lg p-3">
                    <div className="font-semibold text-purple-900">AR Technology</div>
                    <div className="text-purple-700">Real-time fitting</div>
                  </div>
                  <div className="bg-white/60 rounded-lg p-3">
                    <div className="font-semibold text-purple-900">All Sizes</div>
                    <div className="text-purple-700">Every variant</div>
                  </div>
                </div>
                
                <MetalButton 
                  metalType="charcoal" 
                  className="w-full py-3 text-white shadow-lg hover:shadow-xl transition-all duration-300 opacity-60 cursor-not-allowed"
                  style={{ background: 'var(--gradient-charcoal)' }}
                  disabled
                >
                  Try SharkFin AR
                </MetalButton>
              </div>
            </div>
          </Card>
        </div>

        {/* Features Bottom Section */}
        <div className="mt-16 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-sm">
              <div className="space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full flex items-center justify-center" style={{ background: 'var(--gradient-gold)' }}>
                  <AnimatedLogo size="sm" />
                </div>
                <h4 className="font-semibold">Investment Grade</h4>
                <p className="text-muted-foreground">999 purity precious metals, crafted as wearable wealth</p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full flex items-center justify-center" style={{ background: 'var(--gradient-copper)' }}>
                  <RotateCcw className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold">Precision Crafted</h4>
                <p className="text-muted-foreground">Every angle perfected, every detail investment-worthy</p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full flex items-center justify-center" style={{ background: 'var(--gradient-silver)' }}>
                  <Eye className="w-6 h-6 text-slate-900" />
                </div>
                <h4 className="font-semibold">Future Forward</h4>
                <p className="text-muted-foreground">Cutting-edge technology meets timeless precious metals</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}