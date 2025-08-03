import { Hono } from 'npm:hono'
import { cors } from 'npm:hono/cors'
import { logger } from 'npm:hono/logger'
import * as kv from './kv_store.tsx'

const app = new Hono()

// Apply CORS and logging middleware
app.use('*', cors({
  origin: '*',
  allowHeaders: ['*'],
  allowMethods: ['*'],
}))
app.use('*', logger(console.log))

// Email collection endpoint
app.post('/make-server-e8630efc/emails/collect', async (c) => {
  try {
    const { email, source, metadata = {} } = await c.req.json()

    if (!email || !source) {
      return c.json({ error: 'Email and source are required' }, 400)
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return c.json({ error: 'Invalid email format' }, 400)
    }

    // Check if email already exists
    const existingEmail = await kv.get(`email:${email}`)
    if (existingEmail) {
      // Update the existing entry with new source if different
      const existing = JSON.parse(existingEmail)
      if (!existing.sources.includes(source)) {
        existing.sources.push(source)
        existing.lastUpdated = new Date().toISOString()
        await kv.set(`email:${email}`, JSON.stringify(existing))
      }
      return c.json({ 
        success: true, 
        message: 'Email updated',
        isNew: false 
      })
    }

    // Store new email entry
    const emailData = {
      email,
      sources: [source],
      metadata,
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString()
    }

    await kv.set(`email:${email}`, JSON.stringify(emailData))

    // Update counters
    const totalCount = await kv.get('email:total_count')
    const newTotal = totalCount ? parseInt(totalCount) + 1 : 1
    await kv.set('email:total_count', newTotal.toString())

    const sourceCount = await kv.get(`email:source_count:${source}`)
    const newSourceCount = sourceCount ? parseInt(sourceCount) + 1 : 1
    await kv.set(`email:source_count:${source}`, newSourceCount.toString())

    console.log(`Email collection success: ${email} from ${source}`)

    return c.json({ 
      success: true, 
      message: 'Email collected successfully',
      isNew: true 
    })

  } catch (error) {
    console.log(`Email collection error: ${error}`)
    return c.json({ error: 'Internal server error during email collection' }, 500)
  }
})

// Get email collection statistics
app.get('/make-server-e8630efc/emails/stats', async (c) => {
  try {
    const totalCount = await kv.get('email:total_count') || '0'
    const votingCount = await kv.get('email:source_count:voting') || '0'
    const donationCount = await kv.get('email:source_count:donation') || '0'
    const generalCount = await kv.get('email:source_count:general') || '0'

    return c.json({
      total: parseInt(totalCount),
      bySource: {
        voting: parseInt(votingCount),
        donation: parseInt(donationCount),
        general: parseInt(generalCount)
      }
    })

  } catch (error) {
    console.log(`Email stats error: ${error}`)
    return c.json({ error: 'Error retrieving email statistics' }, 500)
  }
})

// Get all collected emails (for export)
app.get('/make-server-e8630efc/emails/export', async (c) => {
  try {
    const emails = await kv.getByPrefix('email:')
    const emailList = emails
      .filter(item => item.key !== 'email:total_count' && !item.key.startsWith('email:source_count:'))
      .map(item => {
        const data = JSON.parse(item.value)
        return {
          email: data.email,
          sources: data.sources,
          createdAt: data.createdAt,
          lastUpdated: data.lastUpdated,
          metadata: data.metadata
        }
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    return c.json({ emails: emailList, count: emailList.length })

  } catch (error) {
    console.log(`Email export error: ${error}`)
    return c.json({ error: 'Error exporting email list' }, 500)
  }
})

// Like tracking endpoints
app.post('/make-server-e8630efc/likes/toggle', async (c) => {
  try {
    const { fingerprint, metadata = {} } = await c.req.json()
    console.log(`Like toggle request for fingerprint: ${fingerprint}`)

    if (!fingerprint) {
      return c.json({ error: 'Browser fingerprint is required' }, 400)
    }

    // Initialize total count if it doesn't exist
    let totalCount = await kv.get('like:total_count')
    if (!totalCount) {
      console.log('Initializing like:total_count to 2847 during toggle')
      await kv.set('like:total_count', '2847')
      totalCount = '2847'
    }

    // Check if user has already liked
    const existingLike = await kv.get(`like:${fingerprint}`)
    const isCurrentlyLiked = !!existingLike

    if (isCurrentlyLiked) {
      // Remove like
      await kv.del(`like:${fingerprint}`)
      
      // Decrement total count (but keep minimum at 2847)
      const currentTotal = parseInt(totalCount)
      const newTotal = Math.max(2847, currentTotal - 1)
      await kv.set('like:total_count', newTotal.toString())

      console.log(`Like removed for fingerprint: ${fingerprint}, new total: ${newTotal}`)
      return c.json({ 
        success: true, 
        isLiked: false,
        totalLikes: newTotal,
        message: 'Like removed'
      })

    } else {
      // Add like
      const likeData = {
        fingerprint,
        metadata,
        createdAt: new Date().toISOString(),
        userAgent: c.req.header('User-Agent') || 'unknown'
      }

      await kv.set(`like:${fingerprint}`, JSON.stringify(likeData))

      // Increment total count
      const currentTotal = parseInt(totalCount)
      const newTotal = currentTotal + 1
      await kv.set('like:total_count', newTotal.toString())

      console.log(`Like added for fingerprint: ${fingerprint}, new total: ${newTotal}`)
      return c.json({ 
        success: true, 
        isLiked: true,
        totalLikes: newTotal,
        message: 'Like added'
      })
    }

  } catch (error) {
    console.log(`Like toggle error: ${error}`)
    console.log(`Error stack: ${error.stack}`)
    return c.json({ error: 'Internal server error during like toggle' }, 500)
  }
})

// Get like status for a specific fingerprint
app.get('/make-server-e8630efc/likes/status/:fingerprint', async (c) => {
  try {
    const fingerprint = c.req.param('fingerprint')
    console.log(`Checking like status for fingerprint: ${fingerprint}`)
    
    if (!fingerprint) {
      return c.json({ error: 'Fingerprint parameter is required' }, 400)
    }

    const existingLike = await kv.get(`like:${fingerprint}`)
    let totalCount = await kv.get('like:total_count')
    
    // Initialize total count if it doesn't exist
    if (!totalCount) {
      console.log('Initializing like:total_count to 2847 during status check')
      await kv.set('like:total_count', '2847')
      totalCount = '2847'
    }

    const result = {
      isLiked: !!existingLike,
      totalLikes: Math.max(parseInt(totalCount), 2847) // Ensure minimum display count
    }

    console.log('Like status result:', result)
    return c.json(result)

  } catch (error) {
    console.log(`Like status error: ${error}`)
    console.log(`Error stack: ${error.stack}`)
    
    // Return default values instead of error
    return c.json({
      isLiked: false,
      totalLikes: 2847
    })
  }
})

// Get total like statistics
app.get('/make-server-e8630efc/likes/stats', async (c) => {
  try {
    console.log('Fetching like statistics...')
    
    // Initialize total count if it doesn't exist
    let totalCount = await kv.get('like:total_count')
    if (!totalCount) {
      console.log('Initializing like:total_count to 2847')
      await kv.set('like:total_count', '2847')
      totalCount = '2847'
    }

    // Get all like entries
    const allLikes = await kv.getByPrefix('like:')
    console.log(`Found ${allLikes.length} items with 'like:' prefix`)
    
    const likeEntries = allLikes.filter(item => 
      item.key !== 'like:total_count' && item.key.startsWith('like:') && !item.key.includes('_count')
    )
    console.log(`Filtered to ${likeEntries.length} actual like entries`)

    // Calculate today's likes
    const today = new Date().toISOString().split('T')[0]
    const todayLikes = likeEntries.filter(item => {
      try {
        const data = JSON.parse(item.value)
        return data.createdAt && data.createdAt.startsWith(today)
      } catch (e) {
        console.log(`Error parsing like entry ${item.key}: ${e}`)
        return false
      }
    }).length

    const result = {
      totalLikes: parseInt(totalCount),
      todayLikes,
      uniqueUsers: likeEntries.length
    }

    console.log('Like stats result:', result)
    return c.json(result)

  } catch (error) {
    console.log(`Like stats error: ${error}`)
    console.log(`Error stack: ${error.stack}`)
    
    // Return default values instead of error to prevent frontend crashes
    return c.json({
      totalLikes: 2847,
      todayLikes: 0,
      uniqueUsers: 0
    })
  }
})

// Health check endpoint
app.get('/make-server-e8630efc/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Initialize database values endpoint
app.post('/make-server-e8630efc/init', async (c) => {
  try {
    console.log('Initializing database values...')
    
    // Initialize like count if it doesn't exist
    const existingLikeCount = await kv.get('like:total_count')
    if (!existingLikeCount) {
      await kv.set('like:total_count', '2847')
      console.log('Initialized like:total_count to 2847')
    }
    
    // Initialize email count if it doesn't exist
    const existingEmailCount = await kv.get('email:total_count')
    if (!existingEmailCount) {
      await kv.set('email:total_count', '0')
      console.log('Initialized email:total_count to 0')
    }

    // Initialize rating counters and sums if they don't exist
    const categories = ['design', 'quality', 'value', 'overall']
    const defaultValues = { design: 4.7, quality: 4.9, value: 4.3, overall: 4.6 }
    
    for (const category of categories) {
      const countKey = `rating:${category}_count`
      const sumKey = `rating:${category}_sum`
      
      const existingCount = await kv.get(countKey)
      const existingSum = await kv.get(sumKey)
      
      if (!existingCount || !existingSum) {
        await kv.set(countKey, '100')
        await kv.set(sumKey, (defaultValues[category] * 100).toString())
        console.log(`Initialized ${category} rating values`)
      }
    }

    // Initialize thumb vote counts if they don't exist
    const existingUpCount = await kv.get('thumb:up_count')
    const existingDownCount = await kv.get('thumb:down_count')
    
    if (!existingUpCount) {
      await kv.set('thumb:up_count', '2654')
      console.log('Initialized thumb:up_count to 2654')
    }
    if (!existingDownCount) {
      await kv.set('thumb:down_count', '193')
      console.log('Initialized thumb:down_count to 193')
    }

    return c.json({
      success: true,
      message: 'Database initialized successfully',
      likeCount: await kv.get('like:total_count'),
      emailCount: await kv.get('email:total_count'),
      thumbsUp: await kv.get('thumb:up_count'),
      thumbsDown: await kv.get('thumb:down_count')
    })

  } catch (error) {
    console.log(`Database initialization error: ${error}`)
    return c.json({ error: 'Error initializing database' }, 500)
  }
})

// Rating system endpoints
app.post('/make-server-e8630efc/ratings/submit', async (c) => {
  try {
    const { design, quality, value, overall, fingerprint, metadata = {} } = await c.req.json()
    console.log(`Rating submission for fingerprint: ${fingerprint}`)

    if (!fingerprint) {
      return c.json({ error: 'Fingerprint is required' }, 400)
    }

    // Validate that at least one rating field is provided and greater than 0
    const ratings = { design, quality, value, overall }
    const validRatings = Object.entries(ratings).filter(([_, rating]) => rating > 0)
    
    if (validRatings.length === 0) {
      return c.json({ error: 'At least one rating field must be provided' }, 400)
    }

    // Validate rating values (1-5) for provided ratings
    for (const [key, rating] of validRatings) {
      if (rating < 1 || rating > 5) {
        return c.json({ error: `${key} rating must be between 1 and 5` }, 400)
      }
    }

    // Check if user has already rated
    const existingRating = await kv.get(`rating:${fingerprint}`)
    if (existingRating) {
      return c.json({ 
        success: false, 
        message: 'You have already submitted a rating for this product. Use the update endpoint to modify your rating.' 
      }, 400)
    }

    // Store rating data
    const ratingData = {
      design,
      quality,
      value,
      overall,
      fingerprint,
      metadata,
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
      userAgent: c.req.header('User-Agent') || 'unknown'
    }

    await kv.set(`rating:${fingerprint}`, JSON.stringify(ratingData))

    // Update rating counters and sums
    const categories = ['design', 'quality', 'value', 'overall']
    for (const category of categories) {
      const countKey = `rating:${category}_count`
      const sumKey = `rating:${category}_sum`
      
      const currentCount = await kv.get(countKey) || '0'
      const currentSum = await kv.get(sumKey) || '0'
      
      await kv.set(countKey, (parseInt(currentCount) + 1).toString())
      await kv.set(sumKey, (parseFloat(currentSum) + ratings[category]).toString())
    }

    // Update total rating count
    const totalCount = await kv.get('rating:total_count') || '0'
    await kv.set('rating:total_count', (parseInt(totalCount) + 1).toString())

    console.log(`Rating submitted successfully for fingerprint: ${fingerprint}`)
    return c.json({ 
      success: true, 
      message: 'Rating submitted successfully' 
    })

  } catch (error) {
    console.log(`Rating submission error: ${error}`)
    return c.json({ error: 'Internal server error during rating submission' }, 500)
  }
})

// Update existing rating
app.post('/make-server-e8630efc/ratings/update', async (c) => {
  try {
    const { design, quality, value, overall, fingerprint, metadata = {} } = await c.req.json()
    console.log(`Rating update for fingerprint: ${fingerprint}`)

    if (!fingerprint) {
      return c.json({ error: 'Fingerprint is required' }, 400)
    }

    // Validate that at least one rating field is provided and greater than 0
    const newRatings = { design, quality, value, overall }
    const validRatings = Object.entries(newRatings).filter(([_, rating]) => rating > 0)
    
    if (validRatings.length === 0) {
      return c.json({ error: 'At least one rating field must be provided' }, 400)
    }

    // Validate rating values (1-5) for provided ratings
    for (const [key, rating] of validRatings) {
      if (rating < 1 || rating > 5) {
        return c.json({ error: `${key} rating must be between 1 and 5` }, 400)
      }
    }

    // Check if user has a previous rating to update
    const existingRating = await kv.get(`rating:${fingerprint}`)
    if (!existingRating) {
      return c.json({ 
        success: false, 
        message: 'No existing rating found. Use the submit endpoint to create a new rating.' 
      }, 400)
    }

    // Parse existing rating data
    const existingData = JSON.parse(existingRating)
    const oldRatings = {
      design: existingData.design,
      quality: existingData.quality,
      value: existingData.value,
      overall: existingData.overall
    }

    // Update rating data
    const updatedRatingData = {
      ...existingData,
      design,
      quality,
      value,
      overall,
      metadata: { ...existingData.metadata, ...metadata },
      lastUpdated: new Date().toISOString()
    }

    await kv.set(`rating:${fingerprint}`, JSON.stringify(updatedRatingData))

    // Update rating counters and sums by removing old values and adding new ones
    const categories = ['design', 'quality', 'value', 'overall']
    for (const category of categories) {
      const sumKey = `rating:${category}_sum`
      const currentSum = await kv.get(sumKey) || '0'
      
      // Remove old rating and add new rating
      const oldRating = oldRatings[category] || 0
      const newRating = newRatings[category] || 0
      const updatedSum = parseFloat(currentSum) - oldRating + newRating
      
      await kv.set(sumKey, updatedSum.toString())
    }

    console.log(`Rating updated successfully for fingerprint: ${fingerprint}`)
    return c.json({ 
      success: true, 
      message: 'Rating updated successfully' 
    })

  } catch (error) {
    console.log(`Rating update error: ${error}`)
    return c.json({ error: 'Internal server error during rating update' }, 500)
  }
})

// Submit thumb vote
app.post('/make-server-e8630efc/ratings/thumb-vote', async (c) => {
  try {
    const { type, fingerprint, metadata = {} } = await c.req.json()
    console.log(`Thumb vote ${type} for fingerprint: ${fingerprint}`)

    if (!fingerprint || !type || !['up', 'down'].includes(type)) {
      return c.json({ error: 'Valid fingerprint and type (up/down) are required' }, 400)
    }

    // Check if user has already voted
    const existingVote = await kv.get(`thumb:${fingerprint}`)
    if (existingVote) {
      return c.json({ 
        success: false, 
        message: 'You have already voted on this product' 
      }, 400)
    }

    // Store thumb vote data
    const voteData = {
      type,
      fingerprint,
      metadata,
      createdAt: new Date().toISOString(),
      userAgent: c.req.header('User-Agent') || 'unknown'
    }

    await kv.set(`thumb:${fingerprint}`, JSON.stringify(voteData))

    // Update thumb counters
    const upCountKey = 'thumb:up_count'
    const downCountKey = 'thumb:down_count'
    
    if (type === 'up') {
      const currentCount = await kv.get(upCountKey) || '2654'
      await kv.set(upCountKey, (parseInt(currentCount) + 1).toString())
    } else {
      const currentCount = await kv.get(downCountKey) || '193'
      await kv.set(downCountKey, (parseInt(currentCount) + 1).toString())
    }

    // Get updated stats
    const upCount = parseInt(await kv.get(upCountKey) || '2654')
    const downCount = parseInt(await kv.get(downCountKey) || '193')
    const totalVotes = upCount + downCount
    const recommendationPercentage = Math.round((upCount / totalVotes) * 100)

    console.log(`Thumb vote ${type} submitted successfully for fingerprint: ${fingerprint}`)
    return c.json({ 
      success: true, 
      message: 'Vote submitted successfully',
      stats: {
        thumbsUp: upCount,
        thumbsDown: downCount,
        totalVotes,
        recommendationPercentage
      }
    })

  } catch (error) {
    console.log(`Thumb vote error: ${error}`)
    return c.json({ error: 'Internal server error during thumb vote' }, 500)
  }
})

// Get rating statistics
app.get('/make-server-e8630efc/ratings/stats', async (c) => {
  try {
    console.log('Fetching rating statistics...')
    
    // Initialize default values if they don't exist
    const categories = ['design', 'quality', 'value', 'overall']
    const defaultValues = { design: 4.7, quality: 4.9, value: 4.3, overall: 4.6 }
    
    const stats = {}
    let totalRatings = 0

    for (const category of categories) {
      const countKey = `rating:${category}_count`
      const sumKey = `rating:${category}_sum`
      
      let count = await kv.get(countKey)
      let sum = await kv.get(sumKey)
      
      if (!count || !sum) {
        // Initialize with default values
        count = '100'
        sum = (defaultValues[category] * 100).toString()
        await kv.set(countKey, count)
        await kv.set(sumKey, sum)
      }
      
      const rating = parseFloat(sum) / parseInt(count)
      stats[category] = Math.round(rating * 10) / 10 // Round to 1 decimal
      
      if (category === 'overall') {
        totalRatings = parseInt(count)
      }
    }

    // Calculate average rating
    const avgRating = (stats.design + stats.quality + stats.value + stats.overall) / 4
    
    const result = {
      ...stats,
      totalRatings,
      averageRating: Math.round(avgRating * 10) / 10
    }

    console.log('Rating stats result:', result)
    return c.json(result)

  } catch (error) {
    console.log(`Rating stats error: ${error}`)
    
    // Return default values on error
    return c.json({
      design: 4.7,
      quality: 4.9,
      value: 4.3,
      overall: 4.6,
      totalRatings: 100,
      averageRating: 4.6
    })
  }
})

// Get thumb vote statistics
app.get('/make-server-e8630efc/ratings/thumb-stats', async (c) => {
  try {
    console.log('Fetching thumb vote statistics...')
    
    // Initialize if they don't exist
    let upCount = await kv.get('thumb:up_count')
    let downCount = await kv.get('thumb:down_count')
    
    if (!upCount) {
      upCount = '2654'
      await kv.set('thumb:up_count', upCount)
    }
    if (!downCount) {
      downCount = '193'
      await kv.set('thumb:down_count', downCount)
    }
    
    const thumbsUp = parseInt(upCount)
    const thumbsDown = parseInt(downCount)
    const totalVotes = thumbsUp + thumbsDown
    const recommendationPercentage = Math.round((thumbsUp / totalVotes) * 100)

    const result = {
      thumbsUp,
      thumbsDown,
      totalVotes,
      recommendationPercentage
    }

    console.log('Thumb stats result:', result)
    return c.json(result)

  } catch (error) {
    console.log(`Thumb stats error: ${error}`)
    
    // Return default values on error
    return c.json({
      thumbsUp: 2654,
      thumbsDown: 193,
      totalVotes: 2847,
      recommendationPercentage: 93
    })
  }
})

// Get user rating status
app.get('/make-server-e8630efc/ratings/user-status/:fingerprint', async (c) => {
  try {
    const fingerprint = c.req.param('fingerprint')
    console.log(`Checking rating status for fingerprint: ${fingerprint}`)
    
    if (!fingerprint) {
      return c.json({ error: 'Fingerprint parameter is required' }, 400)
    }

    const existingRating = await kv.get(`rating:${fingerprint}`)
    const existingThumbVote = await kv.get(`thumb:${fingerprint}`)
    
    let userRatings = null
    let userThumbVote = null
    
    if (existingRating) {
      const ratingData = JSON.parse(existingRating)
      userRatings = {
        design: ratingData.design,
        quality: ratingData.quality,
        value: ratingData.value,
        overall: ratingData.overall
      }
    }
    
    if (existingThumbVote) {
      const thumbData = JSON.parse(existingThumbVote)
      userThumbVote = thumbData.type
    }

    const result = {
      hasRated: !!existingRating,
      hasVotedThumbs: !!existingThumbVote,
      userRatings,
      userThumbVote
    }

    console.log('User rating status result:', result)
    return c.json(result)

  } catch (error) {
    console.log(`User rating status error: ${error}`)
    
    // Return default values on error
    return c.json({
      hasRated: false,
      hasVotedThumbs: false,
      userRatings: null,
      userThumbVote: null
    })
  }
})

// Start the server
Deno.serve(app.fetch)