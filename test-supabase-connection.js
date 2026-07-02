// Test script untuk debug Supabase connection dan RLS issues
import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log('Testing Supabase connections...');
console.log('URL configured:', Boolean(supabaseUrl));
console.log('Anon key configured:', Boolean(supabaseAnonKey));
console.log('Service key configured:', Boolean(supabaseServiceKey));

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function testConnection() {
  try {
    console.log('\n1. Testing page_content table read access...');
    const { data: readData, error: readError } = await supabaseAdmin
      .from('page_content')
      .select('*')
      .limit(1);
    
    if (readError) {
      console.error('Read error:', readError);
    } else {
      console.log('Read success:', readData);
    }

    console.log('\n2. Testing page_content table write access...');
    const testData = {
      id: 'test-content',
      content: { test: 'Hello World' },
      updated_at: new Date().toISOString()
    };

    const { data: writeData, error: writeError } = await supabaseAdmin
      .from('page_content')
      .upsert(testData, { onConflict: 'id' });
    
    if (writeError) {
      console.error('Write error:', writeError);
    } else {
      console.log('Write success:', writeData);
    }

    console.log('\n3. Testing cleanup...');
    const { error: deleteError } = await supabaseAdmin
      .from('page_content')
      .delete()
      .eq('id', 'test-content');
    
    if (deleteError) {
      console.error('Delete error:', deleteError);
    } else {
      console.log('Delete success');
    }

  } catch (err) {
    console.error('Connection test failed:', err);
  }
}

testConnection();
