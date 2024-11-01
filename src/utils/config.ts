import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.supabase_project_url || ''//'https://mxlforyqwytpxdqsujqd.supabase.co'
const supabaseKey = process.env.SUPABASE_KEY || ''
export const supabasePublicBucket = process.env.SUPABASE_PUBLIC_BUCKET || ''

const supabase_project_url = 'https://dtdiwxmfcapudlqpycla.supabase.co'
const supabase_public_api_key = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZGl3eG1mY2FwdWRscXB5Y2xhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzAxMjI3NDUsImV4cCI6MjA0NTY5ODc0NX0.mU-PA3VblFB3gtbJj-_9IRKs__vgpKmT-BEVjVnB2Jc'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZGl3eG1mY2FwdWRscXB5Y2xhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzAxMjI3NDUsImV4cCI6MjA0NTY5ODc0NX0.mU-PA3VblFB3gtbJj-_9IRKs__vgpKmT-BEVjVnB2Jc'
const SUPABASE_PUBLIC_BUCKET = 'public_bucket'
const db_password = '95abir3323@'
export const storage_base_path = process.env.STORAGE_BASE_PATH || 'https://dtdiwxmfcapudlqpycla.supabase.co/storage/v1/object/public/'

export const supabase = createClient(supabase_project_url, supabase_public_api_key)