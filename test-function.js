

const SUPABASE_URL = 'https://mqivoopdmaukwfxwpqqr.supabase.co';
const ANON_KEY = 'sb_publishable_AIy9zs4048SCncdn7DU54g_HJlzb8D-';

async function test() {
  // 1. Login to get JWT
  const loginRes = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: {
      'apikey': ANON_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: 'richardsam76@gmail.com', // The subagent used this email
      password: 'password123' // Default subagent password
    })
  });
  
  const loginData = await loginRes.json();
  const jwt = loginData.access_token;
  console.log('Got JWT?', !!jwt);
  
  if (!jwt) {
      console.log("Login failed:", loginData);
      return;
  }

  // 2. Call Edge Function
  const res = await fetch(`${SUPABASE_URL}/functions/v1/generate-lyrics`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${jwt}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      relationship: 'Friend',
      name: 'Alex',
      occasion: 'Birthday',
      genre: 'Zouk',
      voice: 'Male',
      story: 'Alex is cool',
      language: 'Creole'
    })
  });

  const text = await res.text();
  console.log('Response Status:', res.status);
  console.log('Response Body:', text);
}

test();
