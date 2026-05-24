import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://jedfhdxbkntarqkjjwzg.supabase.co';
const supabaseAnonKey = 'sb_publishable_jeVEpmR5MnY5BwzpK3ckug_p-Z1GjPh';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});