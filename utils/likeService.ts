import { projectId, publicAnonKey } from './supabase/info'

const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-e8630efc`

export interface LikeToggleResponse {
  success: boolean
  isLiked: boolean
  totalLikes: number
  message: string
  error?: string
}

export interface LikeStatus {
  isLiked: boolean
  totalLikes: number
}

export interface LikeStats {
  totalLikes: number
  todayLikes: number
  uniqueUsers: number
}

class LikeService {
  private fingerprint: string | null = null

  private async makeRequest(endpoint: string, options: RequestInit = {}) {
    try {
      console.log(`Making request to: ${SERVER_URL}${endpoint}`)
      
      const response = await fetch(`${SERVER_URL}${endpoint}`, {
        ...options,
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json',
          ...options.headers,
        },
      })

      console.log(`Response status: ${response.status}`)

      if (!response.ok) {
        const errorText = await response.text()
        console.log(`Error response: ${errorText}`)
        
        let errorData
        try {
          errorData = JSON.parse(errorText)
        } catch {
          errorData = { error: `HTTP ${response.status}: ${errorText}` }
        }
        
        throw new Error(errorData.error || `HTTP ${response.status}`)
      }

      const result = await response.json()
      console.log(`Request successful:`, result)
      return result
    } catch (error) {
      console.error(`Request failed for ${endpoint}:`, error)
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
      ctx.fillText('Browser fingerprint', 2, 2)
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
    
    this.fingerprint = 'fp_' + Math.abs(hash).toString(36)
    return this.fingerprint
  }

  async toggleLike(metadata: any = {}): Promise<LikeToggleResponse> {
    try {
      const fingerprint = this.generateFingerprint()
      const enhancedMetadata = {
        ...metadata,
        timestamp: new Date().toISOString(),
        url: window.location.href,
        referrer: document.referrer || 'direct'
      }

      const result = await this.makeRequest('/likes/toggle', {
        method: 'POST',
        body: JSON.stringify({ 
          fingerprint, 
          metadata: enhancedMetadata 
        }),
      })

      console.log(`Like toggle result:`, result)
      return result
    } catch (error) {
      console.error('Like toggle error:', error)
      throw error
    }
  }

  async getLikeStatus(): Promise<LikeStatus> {
    try {
      const fingerprint = this.generateFingerprint()
      return await this.makeRequest(`/likes/status/${fingerprint}`)
    } catch (error) {
      console.error('Like status error:', error)
      throw error
    }
  }

  async getLikeStats(): Promise<LikeStats> {
    try {
      return await this.makeRequest('/likes/stats')
    } catch (error) {
      console.error('Like stats error:', error)
      throw error
    }
  }

  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    try {
      return await this.makeRequest('/health')
    } catch (error) {
      console.error('Health check error:', error)
      throw error
    }
  }

  async initializeDatabase(): Promise<any> {
    try {
      return await this.makeRequest('/init', {
        method: 'POST',
      })
    } catch (error) {
      console.error('Database initialization error:', error)
      throw error
    }
  }

  // Get the current fingerprint (useful for debugging)
  getCurrentFingerprint(): string {
    return this.generateFingerprint()
  }
}

export const likeService = new LikeService()