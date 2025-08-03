import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Star, ThumbsUp, ThumbsDown, Heart, Sparkles } from "lucide-react";
import { FloatingMetal, MetalButton } from "./MetalAccents";
import { useRatingSystem } from "../hooks/useRatingSystem";

export function VotingSection() {
  const {
    ratingStats,
    thumbStats,
    userStatus,
    isLoading,
    isSubmitting,
    submitRating,
    submitThumbVote
  } = useRatingSystem();

  const [userVotes, setUserVotes] = useState({
    design: 0,
    quality: 0,
    value: 0,
    overall: 0
  });

  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);

  // Initialize user votes from backend data
  React.useEffect(() => {
    if (userStatus.userRatings) {
      setUserVotes(userStatus.userRatings);
    }
  }, [userStatus.userRatings]);

  const handleStarRating = async (category: keyof typeof userVotes, rating: number) => {
    if (isSubmitting) return;
    
    const newVotes = { ...userVotes, [category]: rating };
    setUserVotes(newVotes);
    
    // Check if all 4 categories are now complete (all > 0)
    const completedRatings = Object.values(newVotes).filter(v => v > 0).length;
    
    // If user has already rated, submit individual updates immediately
    // If user hasn't rated yet, wait for all categories to be complete
    const shouldSubmit = userStatus.hasRated || completedRatings >= 4;
    
    if (shouldSubmit) {
      try {
        const result = await submitRating(newVotes, {
          component: 'voting_section',
          categories_completed: completedRatings,
          category_changed: category,
          new_rating: rating,
          is_update: userStatus.hasRated,
          is_initial_complete: !userStatus.hasRated && completedRatings >= 4
        });
        
        if (result.success) {
          console.log(`✅ Rating ${userStatus.hasRated ? 'updated' : 'submitted'} successfully for ${category}: ${rating}/5`);
          
          // Show success message for initial complete submission
          if (!userStatus.hasRated && completedRatings >= 4) {
            console.log("🎉 All ratings completed! Thank you for your feedback.");
          }
        } else {
          console.warn('⚠️ Rating operation failed:', result.message);
        }
      } catch (error) {
        console.error('❌ Rating operation error:', error);
        // Continue with visual updates even if backend fails
      }
    } else {
      // Visual feedback only - no backend submission until all categories complete
      console.log(`✨ Rating updated for ${category}: ${rating}/5. Progress: ${completedRatings}/4 categories completed.`);
    }
  };

  const handleThumbsVote = async (type: 'up' | 'down') => {
    if (userStatus.hasVotedThumbs || isSubmitting) return;
    
    const result = await submitThumbVote(type, {
      component: 'voting_section',
      vote_type: type
    });
    
    if (result.success) {
      console.log(`✅ Thumbs ${type} vote submitted successfully!`);
    }
  };

  const renderEnhancedStars = (category: keyof typeof userVotes, currentRating: number) => {
    const isHovered = hoveredCategory === category;
    const activeStars = hoveredStar !== null && isHovered ? hoveredStar : userVotes[category];
    
    return (
      <div 
        className="flex gap-1 relative"
        onMouseEnter={() => setHoveredCategory(category)}
        onMouseLeave={() => {
          setHoveredCategory(null);
          setHoveredStar(null);
        }}
      >
        {Array.from({ length: 5 }, (_, i) => {
          const starIndex = i + 1;
          const isActive = i < activeStars;
          const isHovering = isHovered && hoveredStar !== null && i < hoveredStar;
          const showGlow = isActive || isHovering;
          
          return (
            <button
              key={i}
              onClick={() => handleStarRating(category, starIndex)}
              onMouseEnter={() => setHoveredStar(starIndex)}
              className="relative group transition-all duration-300 ease-out hover:scale-110 focus:scale-110 focus:outline-none"
              disabled={isSubmitting}
              style={{
                transform: showGlow ? 'scale(1.05)' : 'scale(1)',
                filter: showGlow ? 'drop-shadow(0 0 2px var(--metal-gold))' : 'none',
                cursor: isSubmitting ? 'wait' : 'pointer'
              }}
            >
              <Star
                className={`w-8 h-8 transition-all duration-300 ${
                  isActive
                    ? 'text-[var(--metal-gold)]'
                    : isHovering
                    ? 'text-[var(--metal-gold-light)]'
                    : 'text-gray-300 hover:text-[var(--metal-copper)]'
                }`}
                style={{
                  fill: isActive 
                    ? 'var(--metal-gold)' 
                    : isHovering 
                    ? 'var(--metal-gold-light)' 
                    : 'none',
                  filter: showGlow ? 'drop-shadow(0 0 2px currentColor)' : 'none'
                }}
              />
              
              {/* Sparkle effect for active/hovered stars - More subtle */}
              {showGlow && isHovering && (
                <div className="absolute inset-0 pointer-events-none">
                  <Sparkles 
                    className="absolute top-0 right-0 w-2 h-2 text-[var(--metal-gold)] animate-pulse opacity-60" 
                    style={{ 
                      transform: 'translate(30%, -30%)',
                      filter: 'drop-shadow(0 0 1px var(--metal-gold))'
                    }}
                  />
                </div>
              )}
            </button>
          );
        })}
        
        {/* Real-time rating preview */}
        {isHovered && hoveredStar !== null && (
          <div 
            className="absolute left-0 -bottom-8 bg-black/80 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap z-10"
            style={{
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
            }}
          >
            {userStatus.hasRated 
              ? `Change to ${hoveredStar} of 5 stars` 
              : `${hoveredStar} of 5 stars`
            }
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Floating Metal Accents - Low Z-Index */}
      <div className="absolute inset-0 z-0">
        <FloatingMetal type="charcoal" size="lg" position={{ top: '25%', right: '6%' }} delay={600} />
        <FloatingMetal type="gold" size="md" position={{ bottom: '30%', left: '10%' }} delay={1000} />
        <FloatingMetal type="copper" size="md" position={{ top: '65%', right: '15%' }} delay={400} />
        <FloatingMetal type="silver" size="sm" position={{ top: '10%', left: '20%' }} delay={800} />
        <FloatingMetal type="bronze" size="sm" position={{ bottom: '15%', right: '20%' }} delay={1200} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Rate the SharkFin Collection</h2>
          <p className="text-muted-foreground">Help the ATROYOUNCE community discover exceptional investment jewelry</p>
          

        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Enhanced Rating Categories */}
          <div className="space-y-6">
            <Card className="p-8 relative overflow-hidden">
              {/* Subtle background gradient */}
              <div 
                className="absolute inset-0 opacity-5 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, var(--metal-gold), var(--metal-copper))'
                }}
              />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center"
                       style={{ background: 'var(--gradient-gold)' }}>
                    <Star className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold">Rate Different Aspects</h3>
                </div>
                
                <div className="space-y-8">
                  {Object.entries(ratingStats).filter(([key]) => ['design', 'quality', 'value', 'overall'].includes(key)).map(([category, rating]) => (
                    <div key={category} className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="capitalize font-medium text-lg">
                          {category === 'overall' ? 'Overall ATROYOUNCE Experience' : `SharkFin ${category}`}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-muted-foreground font-medium">
                            Community: {rating}/5
                          </span>

                        </div>
                      </div>
                      
                      {/* Enhanced Star Rating */}
                      <div className="flex justify-center py-4">
                        {renderEnhancedStars(category as keyof typeof userVotes, rating)}
                      </div>
                      
                      {/* Community Rating Progress */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Community Rating</span>
                          <span>{rating}/5</span>
                        </div>
                        <Progress 
                          value={rating * 20} 
                          className="h-2"
                          style={{
                            background: 'var(--metal-silver)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Enhanced Progress indicator */}
                {Object.values(userVotes).some(v => v > 0) && (
                  <div className="mt-8 pt-6 border-t" style={{ borderColor: 'var(--metal-silver)' }}>
                    <div className="flex items-center justify-center gap-3">
                      <div className="text-sm text-muted-foreground">
                        Progress: {Object.values(userVotes).filter(v => v > 0).length} of {Object.keys(userVotes).length} categories rated
                      </div>
                      <div className="flex gap-1">
                        {Object.keys(userVotes).map((_, index) => (
                          <div
                            key={index}
                            className="w-2 h-2 rounded-full transition-all duration-300"
                            style={{
                              background: Object.values(userVotes)[index] > 0 
                                ? 'var(--metal-gold)' 
                                : 'var(--metal-silver)',
                              boxShadow: Object.values(userVotes)[index] > 0 
                                ? '0 0 2px var(--metal-gold)' 
                                : 'none'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Quick Vote */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-6">Quick Vote</h3>
              
              <div className="text-center space-y-6">
                <p className="text-muted-foreground">Would you recommend ATROYOUNCE SharkFin Collection?</p>
                
                <div className="flex justify-center gap-6">
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => handleThumbsVote('up')}
                    className={`flex flex-col items-center gap-2 h-auto py-4 px-6 transition-all duration-300 ${
                      userStatus.hasVotedThumbs && userStatus.userThumbVote === 'up'
                        ? 'bg-green-50 border-green-200 scale-105' 
                        : 'hover:bg-green-50 hover:border-green-200'
                    }`}
                    disabled={userStatus.hasVotedThumbs || isSubmitting}
                  >
                    <ThumbsUp className="w-8 h-8 text-green-600" />
                    <span>Recommend</span>
                    <span className="text-sm text-muted-foreground">{thumbStats.thumbsUp.toLocaleString()}</span>
                  </Button>
                  
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => handleThumbsVote('down')}
                    className={`flex flex-col items-center gap-2 h-auto py-4 px-6 transition-all duration-300 ${
                      userStatus.hasVotedThumbs && userStatus.userThumbVote === 'down'
                        ? 'bg-red-50 border-red-200 scale-105' 
                        : 'hover:bg-red-50 hover:border-red-200'
                    }`}
                    disabled={userStatus.hasVotedThumbs || isSubmitting}
                  >
                    <ThumbsDown className="w-8 h-8 text-red-600" />
                    <span>Not for me</span>
                    <span className="text-sm text-muted-foreground">{thumbStats.thumbsDown.toLocaleString()}</span>
                  </Button>
                </div>

                <div className="pt-4 border-t">
                  <div className="text-2xl font-bold text-green-600">
                    {thumbStats.recommendationPercentage}%
                  </div>
                  <div className="text-sm text-muted-foreground">
                    of {thumbStats.totalVotes.toLocaleString()} users recommend ATROYOUNCE
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 border-2" 
                  style={{ borderColor: 'var(--metal-bronze)' }}>
              <div className="text-center space-y-4">
                <Heart className="w-12 h-12 mx-auto" style={{ color: 'var(--metal-bronze)' }} />
                <h4 className="font-semibold" style={{ color: 'var(--metal-charcoal)' }}>
                  Stay Informed About ATROYOUNCE
                </h4>
                <p className="text-sm text-muted-foreground">
                  Don't miss future collections, company updates, and exclusive investment opportunities. 
                  Join our community to stay ahead.
                </p>
                
                {/* Value proposition */}
                <div className="text-xs space-y-1 text-left">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--metal-gold)' }} />
                    <span>Early access to new collections</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--metal-copper)' }} />
                    <span>Company expansion & partnership news</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--metal-silver)' }} />
                    <span>Investment market insights</span>
                  </div>
                </div>
                
                <MetalButton 
                  metalType="bronze" 
                  className="text-sm px-6 py-2"
                  onClick={() => console.log("Stay informed clicked - modal system removed")}
                >
                  Get ATROYOUNCE Updates
                </MetalButton>
                
                <div className="text-xs text-muted-foreground pt-2">
                  <span style={{ color: 'var(--metal-bronze)' }}>⚡ Limited time:</span> Early subscriber perks available
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}