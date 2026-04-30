import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0'

serve(async (req) => {
  try {
    const payload = await req.json();
    console.log("Webhook received:", payload);

    // PiAPI sends { task_id: "...", status: "completed", data: { clips: { "audio_url": "..." } } }
    if (payload.status === "completed" && payload.data?.clips && payload.data.clips.length > 0) {
       const taskId = payload.task_id;
       const audioUrl = payload.data.clips[0].audio_url; 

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
