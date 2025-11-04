import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://alwjuqmnsxhwggtjkdlz.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFsd2p1cW1uc3hod2dndGprZGx6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2NjY0OTQsImV4cCI6MjA3NzI0MjQ5NH0.vjOqcavFsZY8zGMIrOsPnboI2lSWRdYiY9EO3kkiP0M'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
