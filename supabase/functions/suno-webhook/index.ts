import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0'

serve(async (req) => {
  try {
    const payload = await req.json();
    // Log exactly what PiAPI sends us
    console.log("WEBHOOK RECEIVED PAYLOAD:", JSON.stringify(payload, null, 2));

    // Handle both possible PiAPI Unified API response structures
    if (payload.data?.status === "completed") {
       const taskId = payload.data.task_id;
       
       // Try direct audio_url, then try inside the songs array
       let audioUrl = payload.data?.output?.audio_url;
       if (!audioUrl && payload.data?.output?.songs && payload.data.output.songs.length > 0) {
         audioUrl = payload.data.output.songs[0].audio_url;
       }
       
       console.log("EXTRACTED AUDIO URL:", audioUrl);

       if (audioUrl) {
          const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? ''
          const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
          const supabase = createClient(supabaseUrl, supabaseServiceKey)

          const { error } = await supabase
            .from('songs')
            .update({ 
               audio_url: audioUrl,
               status: 'completed'
            })
            .eq('piapi_task_id', taskId);

          if (error) {
            console.error("Error updating database:", error);
            throw error;
          }
       }
    }

    return new Response(JSON.stringify({ success: true }), { status: 200 })
  } catch (err) {
    console.error("Webhook error:", err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 })
  }
});
