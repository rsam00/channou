import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { song_id, lyrics, genre } = await req.json()
    const piapiKey = Deno.env.get('PIAPI_KEY')
    
    // The webhook URL needs to point to your deployed suno-webhook Edge Function
    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? ''
    const webhookUrl = `${supabaseUrl}/functions/v1/suno-webhook`

    if (!piapiKey) {
      throw new Error('Missing PiAPI Key')
    }

    // Call PiAPI Unified API endpoint for Udio
    const response = await fetch("https://api.piapi.ai/api/v1/task", {
      method: 'POST',
      headers: {
        'x-api-key': piapiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "music-u",
        task_type: "generate_music",
        input: {
          lyrics: lyrics,
          gpt_description_prompt: genre,
          lyrics_type: "user",
          seed: -1
        },
        config: {
          service_mode: "public",
          webhook_config: {
            endpoint: webhookUrl
          }
        }
      })
    });

    const textData = await response.text();
    console.log("PIAPI RESPONSE STATUS:", response.status);
    console.log("PIAPI RESPONSE BODY:", textData);
    const data = JSON.parse(textData);
    
    if (data.code !== 200 || !data.data?.task_id) {
       console.error("PIAPI REJECTED REQUEST:", data);
       throw new Error(data.message || 'Failed to start PiAPI task');
    }

    const taskId = data.data.task_id;

    // Save the task_id to the database so the webhook knows which song it belongs to
    // We initialize a Supabase client using the service role key to bypass RLS
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    const { error: updateError } = await supabase
      .from('songs')
      .update({ piapi_task_id: taskId })
      .eq('id', song_id);

    if (updateError) {
      console.error("Error saving task ID:", updateError);
    }

    return new Response(
      JSON.stringify({ success: true, task_id: taskId }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    console.error("GENERATE AUDIO ERROR:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    )
  }
})
