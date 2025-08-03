import { useState, useEffect } from 'react'
import { ratingService, RatingStats, ThumbStats, UserRatingStatus } from '../utils/ratingService'
import { toast } from 'sonner@2.0.3'

interface UseRatingSystemReturn {
  ratingStats: RatingStats
  thumbStats: ThumbStats
  userStatus: UserRatingStatus
  isLoading: boolean
  isSubmitting: boolean
  submitRating: (ratings: {
    design: number
    quality: number
    value: number
    overall: number
  }, metadata?: any) => Promise<{ success: boolean; message: string }>
  submitThumbVote: (type: 'up' | 'down', metadata?: any) => Promise<{ success: boolean; message: string; stats: ThumbStats }>
  refresh: () => Promise<void>
}

export function useRatingSystem(): UseRatingSystemReturn {
  const [ratingStats, setRatingStats] = useState<RatingStats>({
    design: 4.7,
    quality: 4.9,
    value: 4.3,
    overall: 4.6,
    totalRatings: 100,
    averageRating: 4.6
  })

  const [thumbStats, setThumbStats] = useState<ThumbStats>({
    thumbsUp: 2654,
    thumbsDown: 193,
    totalVotes: 2847,
    recommendationPercentage: 93
  })

  const [userStatus, setUserStatus] = useState<UserRatingStatus>({
    hasRated: false,
    hasVotedThumbs: false,
    userRatings: undefined,
    userThumbVote: undefined
  })

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Load initial data
  const loadData = async () => {
    try {
      setIsLoading(true)
      console.log('Loading rating system data...')

      // Load all data in parallel
      const [statsData, thumbData, statusData] = await Promise.all([
        ratingService.getRatingStats().catch(error => {
          console.error('Failed to load rating stats:', error)
          return ratingStats // fallback to current state
        }),
        ratingService.getThumbStats().catch(error => {
          console.error('Failed to load thumb stats:', error)
          return thumbStats // fallback to current state
        }),
        ratingService.getUserRatingStatus().catch(error => {
          console.error('Failed to load user status:', error)
          return userStatus // fallback to current state
        })
      ])

      console.log('Rating system data loaded:', { statsData, thumbData, statusData })

      setRatingStats(statsData)
      setThumbStats(thumbData)
      setUserStatus(statusData)

    } catch (error) {
      console.error('Critical error loading rating system data:', error)
      toast.error('Unable to load rating data. Please refresh the page.')
    } finally {
      setIsLoading(false)
    }
  }

  // Initialize data on mount
  useEffect(() => {
    loadData()
  }, [])

  // Submit or update rating function
  const submitRating = async (
    ratings: {
      design: number
      quality: number
      value: number
      overall: number
    },
    metadata: any = {}
  ): Promise<{ success: boolean; message: string }> => {
    if (isSubmitting) {
      return { success: false, message: 'Rating submission in progress' }
    }

    try {
      setIsSubmitting(true)
      console.log('Submitting rating:', ratings, 'hasRated:', userStatus.hasRated)

      // Use update if user has already rated, otherwise submit new rating
      const result = userStatus.hasRated 
        ? await ratingService.updateRating(ratings, {
            ...metadata,
            fingerprintDebug: ratingService.getCurrentFingerprint(),
            timestamp: new Date().toISOString()
          })
        : await ratingService.submitRating(ratings, {
            ...metadata,
            fingerprintDebug: ratingService.getCurrentFingerprint(),
            timestamp: new Date().toISOString()
          })

      if (result.success) {
        // Update local state
        setUserStatus(prev => ({
          ...prev,
          hasRated: true,
          userRatings: ratings
        }))

        // Refresh stats
        const newStats = await ratingService.getRatingStats().catch(error => {
          console.error('Failed to refresh rating stats:', error)
          return ratingStats
        })
        setRatingStats(newStats)

        // Show appropriate success toast
        const isUpdate = userStatus.hasRated
        toast.success(isUpdate ? '🔄 Rating Updated!' : '🌟 Rating Submitted!', {
          description: isUpdate 
            ? 'Your rating has been updated successfully. Thank you for refining your feedback!'
            : 'Thank you for rating the SharkFin Collection. Your feedback helps other jewelry investors!'
        })

        console.log('Rating operation completed successfully:', result)
      } else {
        toast.error('Rating Error', {
          description: result.message || 'Unable to process rating. Please try again.'
        })
      }

      return result

    } catch (error) {
      console.error('Rating operation error:', error)
      const message = error instanceof Error ? error.message : 'Rating operation failed'
      
      toast.error('Rating Error', {
        description: 'Unable to process rating. Please check your connection and try again.'
      })
      
      return { success: false, message }
    } finally {
      setIsSubmitting(false)
    }
  }

  // Submit thumb vote function
  const submitThumbVote = async (
    type: 'up' | 'down',
    metadata: any = {}
  ): Promise<{ success: boolean; message: string; stats: ThumbStats }> => {
    if (isSubmitting || userStatus.hasVotedThumbs) {
      return { 
        success: false, 
        message: 'Vote already submitted',
        stats: thumbStats
      }
    }

    try {
      setIsSubmitting(true)
      console.log('Submitting thumb vote:', type)

      const result = await ratingService.submitThumbVote(type, {
        ...metadata,
        fingerprintDebug: ratingService.getCurrentFingerprint(),
        timestamp: new Date().toISOString()
      })

      if (result.success) {
        // Update local state
        setUserStatus(prev => ({
          ...prev,
          hasVotedThumbs: true,
          userThumbVote: type
        }))

        // Update thumb stats
        setThumbStats(result.stats)

        // Show success toast
        const voteText = type === 'up' ? '👍 Recommendation Recorded!' : '👎 Feedback Recorded!'
        const descriptionText = type === 'up' 
          ? 'Thanks for recommending ATROYOUNCE to other jewelry investors!'
          : 'Thank you for your honest feedback about our collection.'

        toast.success(voteText, {
          description: descriptionText
        })

        console.log('Thumb vote submitted successfully:', result)
      } else {
        toast.error('Vote Error', {
          description: result.message || 'Unable to submit vote. Please try again.'
        })
      }

      return result

    } catch (error) {
      console.error('Thumb vote submission error:', error)
      const message = error instanceof Error ? error.message : 'Vote submission failed'
      
      toast.error('Vote Error', {
        description: 'Unable to submit vote. Please check your connection and try again.'
      })
      
      return { 
        success: false, 
        message,
        stats: thumbStats
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  // Refresh all data
  const refresh = async (): Promise<void> => {
    await loadData()
  }

  return {
    ratingStats,
    thumbStats,
    userStatus,
    isLoading,
    isSubmitting,
    submitRating,
    submitThumbVote,
    refresh
  }
}