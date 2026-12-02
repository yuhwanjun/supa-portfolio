import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
if (!url || !key) {
  console.error('Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local.');
  process.exit(1);
}

const client = createClient(url, key, { auth: { persistSession: false } });
const { error } = await client.storage.listBuckets();
if (error) {
  console.error('Supabase Storage connection failed:', error.message);
  process.exit(1);
}
console.log('Supabase Storage responded successfully.');
