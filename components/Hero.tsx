import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Heart, Star, Users } from "lucide-react";
import noseRingImage from "figma:asset/68ef109b9d001590aae57f45a05994ba72a43a3d.png";
import goldSplashBg from "figma:asset/a22ca35b5929e3e0a2419b81a3b2fda28195d053.png";
import copperSplashBg from "figma:asset/4c94d6f50ccbaa43cce3f4d2adb14a737bb0dff3.png";
import silverSplashBg from "figma:asset/64b0afafcc208b2998fa290d682c6f605a8f73c1.png";
import { AnimatedLogo } from "./AnimatedLogo";
import { FloatingMetal, MetalButton } from "./MetalAccents";
import { useLikeSystem } from "../hooks/useLikeSystem";
import { useRatingSystem } from "../hooks/useRatingSystem";

export function Hero() {
  const { isLiked, totalLikes, likeStats, isLoading, handleLike } = useLikeSystem();
  const { ratingStats } = useRatingSystem();
  const [currentBackgroundIndex, setCurrentBackgroundIndex] = useState(0);

  // Metal splash backgrounds array
  const metalBackgrounds = [
    goldSplashBg,
    copperSplashBg,
    silverSplashBg
  ];

  // handleLike is now provided by useLikeSystem hook

  // Cycle through backgrounds every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBackgroundIndex((prev) => (prev + 1) % metalBackgrounds.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [metalBackgrounds.length]);



  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">
      {/* Animated Metal Splash Backgrounds - Filling Left Side of Hero Section */}
      {metalBackgrounds.map((background, index) => (
        <div 
          key={index}
          className="absolute z-0 transition-opacity duration-[2000ms] ease-in-out"
          style={{
            backgroundImage: `url(${background})`,
            backgroundSize: 'contain',
            backgroundPosition: 'center left',
            backgroundRepeat: 'no-repeat',
            width: '1330px',
            height: '1330px',
            left: '-20%',
            top: '50%',
            transform: 'translateY(-50%)',
            opacity: currentBackgroundIndex === index ? 0.4 : 0,
            pointerEvents: 'none'
          }}
        />
      ))}
      
      {/* Background Floating Metal Accents - Low Z-Index */}
      <div className="absolute inset-0 z-0">
        <FloatingMetal type="gold" size="lg" position={{ top: '12%', left: '8%' }} delay={600} />
        <FloatingMetal type="copper" size="md" position={{ top: '65%', right: '12%' }} delay={1200} />
        <FloatingMetal type="silver" size="md" position={{ bottom: '25%', left: '15%' }} delay={800} />
        <FloatingMetal type="charcoal" size="sm" position={{ top: '35%', right: '25%' }} delay={1500} />
        <FloatingMetal type="bronze" size="sm" position={{ bottom: '15%', right: '8%' }} delay={400} />
        <FloatingMetal type="gold" size="sm" position={{ top: '85%', left: '25%' }} delay={1000} />
      </div>

      {/* Brand Header */}
      <div className="absolute top-6 left-6 z-20">
        <div className="flex items-center gap-3">
          <AnimatedLogo size="md" />
          <div>
            <div className="font-bold text-slate-900">ATROYOUNCE</div>
            <div className="text-sm" style={{ color: 'var(--metal-bronze)' }}>Investment Jewelry</div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Product Image */}
          <div className="relative z-20">
            <div className="relative group">
              <div 
                className="absolute inset-0 rounded-3xl blur-3xl opacity-20 group-hover:opacity-30 transition-all duration-500"
                style={{ 
                  background: 'linear-gradient(135deg, var(--metal-gold), var(--metal-copper), var(--metal-silver))' 
                }}
              ></div>
              <div 
                className="relative bg-white rounded-3xl p-8" 
                style={{ 
                  boxShadow: '0 40px 80px -12px rgba(0, 0, 0, 0.4), 0 32px 64px -12px rgba(0, 0, 0, 0.25), 0 20px 40px -12px rgba(0, 0, 0, 0.15)'
                }}
              >
                <img
                  src={noseRingImage}
                  alt="ATROYOUNCE SharkFin Collection Nose Ring"
                  className="w-full h-96 object-contain rounded-2xl"
                />
              </div>
            </div>
            
            {/* Floating Rating */}
            <div 
              className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4" 
              style={{ 
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35), 0 20px 40px -12px rgba(0, 0, 0, 0.25), 0 10px 20px -8px rgba(0, 0, 0, 0.15)'
              }}
            >
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 transition-colors duration-300" style={{ fill: 'var(--metal-gold)', color: 'var(--metal-gold)' }} />
                <span className="font-medium">{ratingStats.averageRating}</span>
              </div>
              <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
                <Users className="w-3 h-3" style={{ color: 'var(--metal-copper)' }} />
                <span>{totalLikes.toLocaleString()} likes • {ratingStats.totalRatings} ratings</span>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8 relative z-15 bg-white/80 backdrop-blur-sm rounded-2xl p-8">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="text-sm">SharkFin Collection</Badge>
                <Badge variant="secondary" className="text-sm">Investment Grade</Badge>
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
                SharkFin Precision Nose Ring
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Part of the exclusive ATROYOUNCE SharkFin Collection, this precision nose ring features a sleek, angular design inspired by the power and grace of ocean predators. Crafted from investment-grade 999 pure gold with razor-sharp geometric lines.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <MetalButton 
                  metalType="gold" 
                  className="w-full"
                >
                  Explore SharkFin Collection
                </MetalButton>
              </div>
              <Button
                size="lg"
                variant="outline"
                onClick={handleLike}
                disabled={isLoading}
                className={`flex items-center gap-2 transition-all duration-300 ${
                  isLiked 
                    ? 'text-red-500 border-red-200 bg-red-50 shadow-lg' 
                    : 'hover:border-[var(--metal-gold)] hover:text-[var(--metal-gold)]'
                } ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                style={{
                  borderColor: isLiked ? undefined : 'var(--metal-silver)',
                }}
              >
                <Heart className={`w-5 h-5 transition-all duration-300 ${isLiked ? 'fill-red-500' : ''} ${isLoading ? 'animate-pulse' : ''}`} />
                {isLoading ? 'Loading...' : isLiked ? 'Loved' : 'Love It'}
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t" style={{ borderColor: 'var(--metal-silver)' }}>
              <div className="text-center group">
                <div className="text-2xl font-bold transition-colors duration-300" style={{ color: 'var(--metal-gold)' }}>999</div>
                <div className="text-sm text-muted-foreground group-hover:text-[var(--metal-gold)] transition-colors duration-300">Pure Gold</div>
              </div>
              <div className="text-center group">
                <div className="text-2xl font-bold transition-colors duration-300" style={{ color: 'var(--metal-silver)' }}>16G</div>
                <div className="text-sm text-muted-foreground group-hover:text-[var(--metal-silver)] transition-colors duration-300">Gauge Size</div>
              </div>
              <div className="text-center group">
                <div className="text-2xl font-bold transition-colors duration-300" style={{ color: 'var(--metal-copper)' }}>8mm</div>
                <div className="text-sm text-muted-foreground group-hover:text-[var(--metal-copper)] transition-colors duration-300">Inner Diameter</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating ATROYOUNCE Logo Display */}
      <div className="absolute bottom-6 right-6 z-20">
        <div 
          className="bg-white/90 backdrop-blur-sm rounded-2xl p-4" 
          style={{ 
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35), 0 20px 40px -12px rgba(0, 0, 0, 0.25), 0 10px 20px -8px rgba(0, 0, 0, 0.15)'
          }}
        >
          <div className="flex items-center gap-3">
            <AnimatedLogo size="lg" />
            <div className="text-right">
              <div className="font-bold text-slate-900 text-sm">Pure Metal</div>
              <div className="text-xs" style={{ color: 'var(--metal-bronze)' }}>Investment Grade</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}