import { projectId, publicAnonKey } from './supabase/info'

const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-e8630efc`

export interface RatingSubmission {
  design: number
  quality: number
  value: number
  overall: number
  fingerprint: string
  metadata?: any
}

export interface RatingStats {
  design: number
  quality: number
  value: number
  overall: number
  totalRatings: number
  averageRating: number
}

export interface ThumbVote {
  type: 'up' | 'down'
  fingerprint: string
  metadata?: any
}

export interface ThumbStats {
  thumbsUp: number
  thumbsDown: number
  totalVotes: number
  recommendationPercentage: number
}

export interface UserRatingStatus {
  hasRated: boolean
  hasVotedThumbs: boolean
  userRatings?: {
    design: number
    quality: number
    value: number
    overall: number
  }
  userThumbVote?: 'up' | 'down'
}

class RatingService {
  private fingerprint: string | null = null

  private async makeRequest(endpoint: string, options: RequestInit = {}) {
    try {
      console.log(`Making rating request to: ${SERVER_URL}${endpoint}`)
      
      const response = await fetch(`${SERVER_URL}${endpoint}`, {
        ...options,
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
          ...options.headers,
        },
      })

      console.log(`Rating response status: ${response.status}`)

      if (!response.ok) {
        const errorText = await response.text()
        console.log(`Rating error response: ${errorText}`)
        
        let errorData
        try {
          errorData = JSON.parse(errorText)
        } catch {
          errorData = { error: `HTTP ${response.status}: ${errorText}` }
        }
        
        throw new Error(errorData.error || `HTTP ${response.status}`)
      }

      const result = await response.json()
      console.log(`Rating request successful:`, result)
      return result
    } catch (error) {
      console.error(`Rating request failed for ${endpoint}:`, error)
      throw error
    }
  }

  // Generate a simple browser fingerprint
  private generateFingerprint(): string {
    if (this.fingerprint) return this.fingerprint

    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    
    if (ctx) {
      ctx.textBaseline = 'top'
      ctx.font = '14px Arial'
      ctx.fillText('Rating fingerprint', 2, 2)
    }

    const fingerprint = [
      navigator.userAgent,
      navigator.language,
      screen.width + 'x' + screen.height,
      new Date().getTimezoneOffset(),
      canvas.toDataURL(),
      localStorage.length,
      sessionStorage.length
    ].join('|')

    // Create a simple hash
    let hash = 0
    for (let i = 0; i < fingerprint.length; i++) {
      const char = fingerprint.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash // Convert to 32-bit integer
    }
    
    this.fingerprint = 'rating_fp_' + Math.abs(hash).toString(36)
    return this.fingerprint
  }

  async submitRating(ratings: Omit<RatingSubmission, 'fingerprint'>, metadata: any = {}): Promise<{ success: boolean; message: string }> {
    try {
      // Validate that at least one rating is provided and greater than 0
      const { design, quality, value, overall } = ratings
      const hasValidRating = [design, quality, value, overall].some(rating => rating > 0)
      
      if (!hasValidRating) {
        throw new Error('At least one rating category must be provided')
      }

      // Validate rating values are within range (only check non-zero values)
      const ratingValues = [design, quality, value, overall].filter(rating => rating > 0)
      if (ratingValues.some(rating => rating < 1 || rating > 5)) {
        throw new Error('All ratings must be between 1 and 5')
      }

      const fingerprint = this.generateFingerprint()
      const enhancedMetadata = {
        ...metadata,
        timestamp: new Date().toISOString(),
        url: window.location.href,
        referrer: document.referrer || 'direct'
      }

      const result = await this.makeRequest('/ratings/submit', {
        method: 'POST',
        body: JSON.stringify({ 
          ...ratings,
          fingerprint, 
          metadata: enhancedMetadata 
        }),
      })

      console.log(`Rating submission result:`, result)
      return result
    } catch (error) {
      console.error('Rating submission error:', error)
      throw error
    }
  }

  async updateRating(ratings: Omit<RatingSubmission, 'fingerprint'>, metadata: any = {}): Promise<{ success: boolean; message: string }> {
    try {
      // Validate that at least one rating is provided and greater than 0
      const { design, quality, value, overall } = ratings
      const hasValidRating = [design, quality, value, overall].some(rating => rating > 0)
      
      if (!hasValidRating) {
        throw new Error('At least one rating category must be provided')
      }

      // Validate rating values are within range (only check non-zero values)
      const ratingValues = [design, quality, value, overall].filter(rating => rating > 0)
      if (ratingValues.some(rating => rating < 1 || rating > 5)) {
        throw new Error('All ratings must be between 1 and 5')
      }

      const fingerprint = this.generateFingerprint()
      const enhancedMetadata = {
        ...metadata,
        timestamp: new Date().toISOString(),
        url: window.location.href,
        referrer: document.referrer || 'direct',
        action: 'update'
      }

      const result = await this.makeRequest('/ratings/update', {
        method: 'POST',
        body: JSON.stringify({ 
          ...ratings,
          fingerprint, 
          metadata: enhancedMetadata 
        }),
      })

      console.log(`Rating update result:`, result)
      return result
    } catch (error) {
      console.error('Rating update error:', error)
      throw error
    }
  }

  async submitThumbVote(type: 'up' | 'down', metadata: any = {}): Promise<{ success: boolean; message: string; stats: ThumbStats }> {
    try {
      const fingerprint = this.generateFingerprint()
      const enhancedMetadata = {
        ...metadata,
        timestamp: new Date().toISOString(),
        url: window.location.href,
        referrer: document.referrer || 'direct'
      }

      const result = await this.makeRequest('/ratings/thumb-vote', {
        method: 'POST',
        body: JSON.stringify({ 
          type,
          fingerprint, 
          metadata: enhancedMetadata 
        }),
      })

      console.log(`Thumb vote result:`, result)
      return result
    } catch (error) {
      console.error('Thumb vote error:', error)
      throw error
    }
  }

  async getRatingStats(): Promise<RatingStats> {
    try {
      return await this.makeRequest('/ratings/stats')
    } catch (error) {
      console.error('Rating stats error:', error)
      throw error
    }
  }

  async getThumbStats(): Promise<ThumbStats> {
    try {
      return await this.makeRequest('/ratings/thumb-stats')
    } catch (error) {
      console.error('Thumb stats error:', error)
      throw error
    }
  }

  async getUserRatingStatus(): Promise<UserRatingStatus> {
    try {
      const fingerprint = this.generateFingerprint()
      return await this.makeRequest(`/ratings/user-status/${fingerprint}`)
    } catch (error) {
      console.error('User rating status error:', error)
      throw error
    }
  }

  // Get the current fingerprint (useful for debugging)
  getCurrentFingerprint(): string {
    return this.generateFingerprint()
  }
}

export const ratingService = new RatingService()