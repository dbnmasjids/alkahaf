import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { folderName } = await req.json()

    if (!folderName) {
      return new Response(
        JSON.stringify({ error: 'Folder name is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    console.log(`Creating folder: ${folderName}`)

    // Create a placeholder file in the folder to ensure it exists
    // This is necessary because Supabase storage only creates folders when files are uploaded
    const placeholderContent = new Uint8Array([])
    
    const { data, error } = await supabaseClient.storage
      .from('audios')
      .upload(`${folderName}/.placeholder`, placeholderContent, {
        contentType: 'text/plain',
        upsert: true
      })

    if (error) {
      console.error('Error creating folder:', error)
      return new Response(
        JSON.stringify({ error: `Failed to create folder: ${error.message}` }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    console.log('Folder created successfully:', data)

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: `Folder '${folderName}' created successfully`,
        data 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Error in create-speaker-folder function:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})