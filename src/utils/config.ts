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

export const supabaseMain = createClient(supabase_project_url, supabase_public_api_key)
export const supabase = createClient(supabase_project_url, supabase_public_api_key)

// export const supabase = new Proxy(supabaseMain, {
//     get(target, prop) {
//         const originalFunction = target[prop as keyof typeof target];
//         if (typeof originalFunction === 'function') {
//             // Return a wrapped version of the function
//             return async (...args: any[]) => {
//                 //   preExecution(); // Run the pre-execution logic
//                 console.log("Pre ex . . .\n\n")



//                 const result = await (originalFunction as Function).apply(target, args)(); // Call the original function
                
//                 console.log(result, "post ex . . .\n\n")


//                 return result
//             };
//         }
//         // If it's not a function, just return the property as is
//         return originalFunction;
//     },
// });