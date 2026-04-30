import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { relationship, name, occasion, genre, voice, story, language } = await req.json()
    const apiKey = Deno.env.get('GEMINI_API_KEY')

    if (!apiKey) {
      throw new Error('Missing Gemini API Key')
    }

    const prompt = `You are an expert, authentic songwriter.
Write a deeply emotional and culturally authentic song for the following context:
- Recipient: ${name} (${relationship})
- Occasion: ${occasion}
- Genre: ${genre} (Ensure the rhythm, vocabulary, and cultural tone matches this style)
- Voice: ${voice}
- Qualities/Story: ${story}
- Language: ${language}

REQUIREMENTS:
1. Provide ONLY the lyrics. Do not include any introductory or concluding text (e.g., "Here is your song:").
2. Use clear structural tags like [Verse 1], [Chorus], [Verse 2], [Bridge], [Outro].
3. Ensure the song flows rhythmically according to the ${genre} genre.
4. The song MUST be written entirely in ${language}.
5. Write exactly 2 Verses, 1 Chorus (repeated once), 1 Bridge, and 1 Outro.
`

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
        }
      })
    })

    const data = await response.json()
    
    if (!response.ok) {
      throw new Error(data.error?.message || 'Failed to generate lyrics')
    }

    const lyrics = data.candidates[0].content.parts[0].text

    return new Response(
      JSON.stringify({ lyrics }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    )
  }
})
