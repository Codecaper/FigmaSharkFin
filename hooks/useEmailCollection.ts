import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner@2.0.3";
import { emailService, EmailStats } from "../utils/emailService";

export function useEmailCollection() {
  const [emailStats, setEmailStats] = useState<EmailStats>({
    total: 0,
    bySource: { voting: 0, donation: 0, general: 0 }
  });
  const [todayCount, setTodayCount] = useState(0);

  // Load initial email statistics
  useEffect(() => {
    const loadStats = async () => {
      try {
        const stats = await emailService.getStats();
        setEmailStats(stats);
      } catch (error) {
        console.error('Failed to load email stats:', error);
      }
    };
    
    loadStats();
  }, []);

  const handleEmailSubmit = useCallback((email: string, isNew: boolean) => {
    // Update local stats optimistically
    if (isNew) {
      setEmailStats(prev => ({
        total: prev.total + 1,
        bySource: {
          ...prev.bySource,
          // Since we can't determine source here, just increment general
          general: prev.bySource.general + 1
        }
      }));
      setTodayCount(prev => prev + 1);
    }
    
    // Show success toast
    if (isNew) {
      toast.success("You're now in the know! 🏆", {
        description: "You'll be first to hear about ATROYOUNCE launches, company news, and exclusive opportunities.",
        duration: 5000,
      });
    } else {
      toast.success("Welcome back! 👋", {
        description: "Your preferences have been updated. You'll continue receiving ATROYOUNCE updates.",
        duration: 4000,
      });
    }
  }, []);

  return {
    emailStats,
    todayCount,
    handleEmailSubmit
  };
}