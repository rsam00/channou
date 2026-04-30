

const SUPABASE_URL = 'https://mqivoopdmaukwfxwpqqr.supabase.co';
const ANON_KEY = 'sb_publishable_AIy9zs4048SCncdn7DU54g_HJlzb8D-';

async function checkSong() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/songs?id=eq.5ada4390-e0c5-4d2d-9451-00db90ec2f79`, {
    headers: {
      'apikey': ANON_KEY,
      'Authorization': `Bearer ${ANON_KEY}`
    }
  });

  const data = await res.json();
  console.log("Song Database Record:", JSON.stringify(data, null, 2));
}

checkSong();
