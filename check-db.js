

const SUPABASE_URL = 'https://mqivoopdmaukwfxwpqqr.supabase.co';
const ANON_KEY = 'sb_publishable_AIy9zs4048SCncdn7DU54g_HJlzb8D-';

async function checkSong() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/songs?id=eq.a8c6f926-2f71-40f1-bc82-858410ff166a`, {
    headers: {
      'apikey': ANON_KEY,
      'Authorization': `Bearer ${ANON_KEY}`
    }
  });

  const data = await res.json();
  console.log("Song Database Record:", JSON.stringify(data, null, 2));
}

checkSong();
