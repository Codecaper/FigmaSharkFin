import { AnimatedLogo } from "./AnimatedLogo";
import { FloatingMetal, MetalButton } from "./MetalAccents";
import { Gem, TrendingUp, Shield, Eye } from "lucide-react";
import metalPyramidImage from "figma:asset/60d35d1ea373df64949be61bba0200c1890b6a27.png";

export function BrandStory() {

  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-900">
      {/* Static Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${metalPyramidImage})`,
          }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/70 to-slate-900/50" />
      </div>

      {/* Background Floating Metal Accents - Low Z-Index */}
      <div className="absolute inset-0 z-0">
        <FloatingMetal type="copper" size="lg" position={{ top: '18%', right: '10%' }} delay={700} />
        <FloatingMetal type="silver" size="md" position={{ bottom: '35%', left: '12%' }} delay={1100} />
        <FloatingMetal type="bronze" size="md" position={{ top: '55%', left: '6%' }} delay={500} />
        <FloatingMetal type="gold" size="sm" position={{ top: '75%', right: '20%' }} delay={1300} />
        <FloatingMetal type="charcoal" size="sm" position={{ bottom: '10%', right: '15%' }} delay={900} />
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            
            {/* Header */}
            <div className="space-y-6">
              <div className="flex items-center justify-center gap-3 mb-6">
                <AnimatedLogo size="lg" />
                <h2 className="text-4xl md:text-5xl font-bold text-white">
                  Know More
                </h2>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl md:text-3xl text-white/90">
                  Where Your Investment Piece Comes From
                </h3>
                <div className="w-24 h-1 mx-auto rounded-full"
                     style={{ background: 'var(--gradient-gold)' }} />
              </div>
            </div>

            {/* Brand Story Content */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              
              {/* Main Brand Story */}
              <div className="space-y-6 text-left">
                <div className="space-y-4">
                  <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                    <span style={{ color: 'var(--metal-gold)' }} className="font-semibold">ATROYOUNCE</span> is a precious metal–first brand redefining jewelry as <span className="font-semibold text-white">wearable wealth</span>. Each piece is crafted as a limited asset — bold in design, sculptural in form, and rooted in real value.
                  </p>
                  
                  <p className="text-white/80 leading-relaxed">
                    This is where <span style={{ color: 'var(--metal-copper)' }} className="font-medium">form meets function meets investment</span>.
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="text-white/80 leading-relaxed">
                    We use metals in their purest state and source gemstones and minerals for authenticity and rarity — some appearing only from time to time. Keep an eye out for one-of-a-kind additions that make your piece even more your own.
                  </p>
                  
                  <p className="text-lg text-white/90 leading-relaxed">
                    It's jewelry you don't just wear — it's something you <span className="font-semibold">hold</span>, <span className="font-semibold">value</span>, and <span className="font-semibold">pass forward</span>. A statement of self. A store of worth.
                  </p>
                </div>
              </div>

              {/* Key Values */}
              <div className="space-y-6">
                <div className="grid gap-4">
                  
                  {/* Precious Metal First */}
                  <div className="p-6 rounded-xl border border-white/20 bg-white/5 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center"
                           style={{ background: 'var(--gradient-gold)' }}>
                        <Gem className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="font-semibold text-white">Precious Metal–First</h4>
                    </div>
                    <p className="text-sm text-white/70">
                      999 purity metals in their purest state. No alloys, no compromises — just authentic precious metals.
                    </p>
                  </div>

                  {/* Investment Value */}
                  <div className="p-6 rounded-xl border border-white/20 bg-white/5 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center"
                           style={{ background: 'var(--gradient-copper)' }}>
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="font-semibold text-white">Wearable Wealth</h4>
                    </div>
                    <p className="text-sm text-white/70">
                      Limited assets that retain and grow value. Each piece serves as both statement jewelry and investment.
                    </p>
                  </div>

                  {/* Authenticity */}
                  <div className="p-6 rounded-xl border border-white/20 bg-white/5 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center"
                           style={{ background: 'var(--gradient-silver)' }}>
                        <Shield className="w-5 h-5 text-slate-900" />
                      </div>
                      <h4 className="font-semibold text-white">Rare & Authentic</h4>
                    </div>
                    <p className="text-sm text-white/70">
                      Sourced gemstones and minerals for authenticity and rarity. Some materials appear only from time to time.
                    </p>
                  </div>

                  {/* Legacy */}
                  <div className="p-6 rounded-xl border border-white/20 bg-white/5 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center"
                           style={{ background: 'var(--gradient-bronze)' }}>
                        <Eye className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="font-semibold text-white">Statement & Legacy</h4>
                    </div>
                    <p className="text-sm text-white/70">
                      Bold sculptural designs meant to be held, valued, and passed forward through generations.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="pt-8 space-y-6">
              <div className="text-center">
                <p className="text-white/60 mb-6">
                  Experience ATROYOUNCE's commitment to authentic precious metals and investment-grade craftsmanship
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <MetalButton 
                    metalType="gold" 
                    className="px-8 py-3 text-white"
                  >
                    Explore Our Heritage
                  </MetalButton>
                  
                  <MetalButton 
                    metalType="charcoal" 
                    className="px-8 py-3 border border-white/30 bg-transparent text-white hover:bg-white/10"
                  >
                    Investment Guide
                  </MetalButton>
                </div>
              </div>
              
              {/* Brand Signature */}
              <div className="pt-8 border-t border-white/20">
                <div className="flex items-center justify-center gap-3 opacity-80">
                  <AnimatedLogo size="sm" />
                  <div className="text-white/60 text-sm">
                    Form • Function • Investment
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient to blend with footer */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-slate-900" />
    </section>
  );
}