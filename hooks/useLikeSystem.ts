import { useState, useEffect, useCallback } from "react";
import { likeService, LikeStats } from "../utils/likeService";
import { toast } from "sonner@2.0.3";

// Cheerful toast messages for data collection landing page
const LIKE_MESSAGES = [
  {
    title: "Amazing taste! 🌟✨",
    description: "You're helping us shape the future of investment jewelry. Your input matters!"
  },
  {
    title: "Excellent choice! 💎🎉",
    description: "Join thousands discovering the next generation of precious metal jewelry!"
  },
  {
    title: "Love your style! ❤️🔥",
    description: "Your preferences help us create jewelry that truly resonates with collectors!"
  },
  {
    title: "Perfect eye for design! 👁️✨",
    description: "You're part of an exclusive community shaping luxury jewelry trends!"
  },
  {
    title: "Fantastic selection! 🎯💫",
    description: "Your engagement helps us understand what makes jewelry truly special!"
  }
];

const UNLIKE_MESSAGES = [
  {
    title: "Thanks for the honest feedback! 💫",
    description: "Every opinion helps us create better jewelry experiences."
  },
  {
    title: "Your input is valuable! 🙏✨",
    description: "Honest feedback drives innovation in investment jewelry."
  },
  {
    title: "Appreciate your perspective! 💎",
    description: "Different tastes help us design for everyone's unique style."
  }
];

export function useLikeSystem() {
  const [isLiked, setIsLiked] = useState(false);
  const [totalLikes, setTotalLikes] = useState(2847); // Start with default
  const [isLoading, setIsLoading] = useState(true);
  const [likeStats, setLikeStats] = useState<LikeStats>({
    totalLikes: 2847,
    todayLikes: 0,
    uniqueUsers: 0
  });

  // Load initial like status and stats
  useEffect(() => {
    const loadLikeData = async () => {
      try {
        setIsLoading(true);
        
        // First, try to initialize the database
        try {
          await likeService.healthCheck(); // Basic connectivity test
          await likeService.initializeDatabase(); // Initialize DB values
          console.log('Backend connectivity and initialization confirmed');
        } catch (initError) {
          console.warn('Backend initialization failed, proceeding with defaults:', initError);
        }
        
        // Load user's like status with fallback
        try {
          const status = await likeService.getLikeStatus();
          setIsLiked(status.isLiked);
          setTotalLikes(Math.max(status.totalLikes, 2847)); // Ensure minimum count for appearance
          console.log('Like status loaded successfully:', status);
        } catch (statusError) {
          console.warn('Failed to load like status, using defaults:', statusError);
          // Keep defaults: isLiked = false, totalLikes = 2847
        }
        
        // Load like statistics with fallback
        try {
          const stats = await likeService.getLikeStats();
          setLikeStats({
            totalLikes: Math.max(stats.totalLikes, 2847),
            todayLikes: stats.todayLikes,
            uniqueUsers: stats.uniqueUsers
          });
          console.log('Like stats loaded successfully:', stats);
        } catch (statsError) {
          console.warn('Failed to load like stats, using defaults:', statsError);
          // Keep default stats
        }

      } catch (error) {
        console.error('Failed to load like data:', error);
        // All defaults are already set in state initialization
      } finally {
        setIsLoading(false);
      }
    };

    loadLikeData();
  }, []);

  const handleLike = useCallback(async () => {
    if (isLoading) return;

    // Optimistic update
    const wasLiked = isLiked;
    setIsLiked(!wasLiked);
    setTotalLikes(prev => wasLiked ? prev - 1 : prev + 1);

    try {
      const result = await likeService.toggleLike({
        component: 'hero',
        action: wasLiked ? 'unlike' : 'like'
      });

      // Update with server response
      setIsLiked(result.isLiked);
      setTotalLikes(Math.max(result.totalLikes, 2847));

      // Update stats
      setLikeStats(prev => ({
        ...prev,
        totalLikes: Math.max(result.totalLikes, 2847),
        todayLikes: result.isLiked && !wasLiked 
          ? prev.todayLikes + 1 
          : !result.isLiked && wasLiked 
          ? Math.max(0, prev.todayLikes - 1)
          : prev.todayLikes
      }));

      // Show success feedback with random cheerful messages
      if (result.isLiked) {
        const randomMessage = LIKE_MESSAGES[Math.floor(Math.random() * LIKE_MESSAGES.length)];
        toast.success(randomMessage.title, {
          description: randomMessage.description,
          duration: 3500,
          style: {
            background: 'white',
            border: '1px solid var(--metal-gold)',
            color: '#000000',
            fontSize: '14px',
          }
        });
      } else {
        const randomMessage = UNLIKE_MESSAGES[Math.floor(Math.random() * UNLIKE_MESSAGES.length)];
        toast.success(randomMessage.title, {
          description: randomMessage.description,
          duration: 2500,
          style: {
            background: 'white',
            border: '1px solid var(--metal-gold)',
            color: '#000000',
            fontSize: '14px',
          }
        });
      }

    } catch (error) {
      // Revert optimistic update on error
      setIsLiked(wasLiked);
      setTotalLikes(prev => wasLiked ? prev + 1 : prev - 1);
      
      console.error('Like toggle failed:', error);
      toast.error("Oops! Let's try that again! 🔄", {
        description: "Your enthusiasm is appreciated! Just a small hiccup - please try once more.",
        duration: 3000,
        style: {
          background: '#fff5f5',
          border: '1px solid #d4183d',
          color: '#000000',
          fontSize: '14px',
        }
      });
    }
  }, [isLiked, isLoading]);

  const refreshStats = useCallback(async () => {
    try {
      const stats = await likeService.getLikeStats();
      setLikeStats({
        totalLikes: Math.max(stats.totalLikes, 2847),
        todayLikes: stats.todayLikes,
        uniqueUsers: stats.uniqueUsers
      });
    } catch (error) {
      console.error('Failed to refresh like stats:', error);
    }
  }, []);

  return {
    isLiked,
    totalLikes,
    likeStats,
    isLoading,
    handleLike,
    refreshStats
  };
}