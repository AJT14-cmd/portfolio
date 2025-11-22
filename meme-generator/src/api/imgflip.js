/**
 * Imgflip API integration
 * 
 * Note: Imgflip API requires free account credentials.
 * Sign up at https://imgflip.com/signup (it's free!)
 * 
 * API Documentation: https://imgflip.com/api
 */

const IMGFLIP_API_URL = 'https://api.imgflip.com/caption_image'

// Get credentials from environment variables or use defaults
// For local development, create a .env file with your credentials
const getCredentials = () => {
  // In Vite, environment variables are accessed via import.meta.env
  const username = import.meta.env.VITE_IMGFLIP_USERNAME || ''
  const password = import.meta.env.VITE_IMGFLIP_PASSWORD || ''
  
  // If no credentials provided, throw a helpful error
  if (!username || !password) {
    throw new Error(
      'Imgflip API credentials required! Please create a .env file with:\n' +
      'VITE_IMGFLIP_USERNAME=your_username\n' +
      'VITE_IMGFLIP_PASSWORD=your_password\n\n' +
      'Get free credentials at: https://imgflip.com/signup'
    )
  }
  
  return { username, password }
}

/**
 * Generate a meme using the Imgflip API
 * @param {string} templateId - The ID of the meme template
 * @param {string} topText - Text to display at the top
 * @param {string} bottomText - Text to display at the bottom
 * @returns {Promise<string>} URL of the generated meme
 */
export async function generateMeme(templateId, topText = '', bottomText = '') {
  try {
    const { username, password } = getCredentials()
    
    const params = new URLSearchParams({
      template_id: templateId,
      username: username,
      password: password,
      text0: topText,
      text1: bottomText,
    })

    const response = await fetch(`${IMGFLIP_API_URL}?${params.toString()}`, {
      method: 'POST',
    })

    const data = await response.json()

    if (!data.success) {
      // Provide more helpful error messages
      if (data.error_message && data.error_message.includes('username/password')) {
        throw new Error(
          'Invalid Imgflip credentials. Please check your .env file.\n' +
          'Get free credentials at: https://imgflip.com/signup'
        )
      }
      throw new Error(data.error_message || 'Failed to generate meme')
    }

    return data.data.url
  } catch (error) {
    // Re-throw with original message if it's already our custom error
    if (error.message.includes('credentials required') || error.message.includes('Invalid Imgflip')) {
      throw error
    }
    throw new Error(`API Error: ${error.message}`)
  }
}

/**
 * Get popular meme templates
 * This is a helper function you can use to fetch templates dynamically
 */
export async function getTemplates() {
  try {
    const response = await fetch('https://api.imgflip.com/get_memes')
    const data = await response.json()

    if (!data.success) {
      throw new Error('Failed to fetch templates')
    }

    return data.data.memes
  } catch (error) {
    throw new Error(`API Error: ${error.message}`)
  }
}

