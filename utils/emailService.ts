import { projectId, publicAnonKey } from './supabase/info'

const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-e8630efc`

export interface EmailCollectionResponse {
  success: boolean
  message: string
  isNew: boolean
  error?: string
}

export interface EmailStats {
  total: number
  bySource: {
    voting: number
    donation: number
    general: number
  }
}

export interface EmailExport {
  emails: Array<{
    email: string
    sources: string[]
    createdAt: string
    lastUpdated: string
    metadata: any
  }>
  count: number
}

class EmailService {
  private async makeRequest(endpoint: string, options: RequestInit = {}) {
    const response = await fetch(`${SERVER_URL}${endpoint}`, {
      ...options,
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Network error' }))
      throw new Error(errorData.error || `HTTP ${response.status}`)
    }

    return response.json()
  }

  async collectEmail(
    email: string, 
    source: 'voting' | 'donation' | 'general',
    metadata: any = {}
  ): Promise<EmailCollectionResponse> {
    try {
      const result = await this.makeRequest('/emails/collect', {
        method: 'POST',
        body: JSON.stringify({ email, source, metadata }),
      })

      console.log(`Email collection result for ${email}:`, result)
      return result
    } catch (error) {
      console.error('Email collection error:', error)
      throw error
    }
  }

  async getStats(): Promise<EmailStats> {
    try {
      return await this.makeRequest('/emails/stats')
    } catch (error) {
      console.error('Email stats error:', error)
      throw error
    }
  }

  async exportEmails(): Promise<EmailExport> {
    try {
      return await this.makeRequest('/emails/export')
    } catch (error) {
      console.error('Email export error:', error)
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
}

export const emailService = new EmailService()