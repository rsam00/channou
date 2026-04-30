const SUPABASE_URL = 'https://mqivoopdmaukwfxwpqqr.supabase.co';
const ANON_KEY = 'sb_publishable_AIy9zs4048SCncdn7DU54g_HJlzb8D-';

async function testAudio() {
  console.log("Calling generate-audio...");
  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/generate-audio`, {
      method: 'POST',
      headers: {
        'apikey': ANON_KEY,
        'Authorization': `Bearer ${ANON_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        song_id: 'a8c6f926-2f71-40f1-bc82-858410ff166a',
        lyrics: '[Verse]\nHello world',
        genre: 'pop'
      })
    });

    const data = await res.json();
    console.log("Response:", data);
  } catch (e) {
    console.error("Error:", e);
  }
}

testAudio();
