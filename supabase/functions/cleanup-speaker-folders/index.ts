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
    console.log('=== FOLDER CLEANUP FUNCTION STARTED ===')
    
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    console.log('Supabase client created successfully')

    // Get all files in the audios bucket
    const { data: allFiles, error: listError } = await supabaseClient.storage
      .from('audios')
      .list('', {
        limit: 1000,
        sortBy: { column: 'name', order: 'asc' }
      })

    if (listError) {
      throw new Error(`Failed to list files: ${listError.message}`)
    }

    console.log(`Found ${allFiles?.length || 0} items in audios bucket`)

    // Get all speakers from database
    const { data: speakers, error: speakersError } = await supabaseClient
      .from('speakers')
      .select('*')
      .eq('is_active', true)
      .order('name')

    if (speakersError) {
      throw new Error(`Failed to fetch speakers: ${speakersError.message}`)
    }

    console.log(`Found ${speakers?.length || 0} speakers in database`)

    // Create mapping of folder names to proper sanitized names
    const folderMapping = new Map()
    const properFolderNames = new Set()
    
    speakers?.forEach(speaker => {
      properFolderNames.add(speaker.folder_name)
    })

    // Find folders that need to be mapped to proper names
    const existingFolders = allFiles?.filter(item => item.name !== '.emptyFolderPlaceholder') || []
    const results = {
      duplicates: [],
      mappings: [],
      kept: [],
      errors: []
    }

    for (const folder of existingFolders) {
      const folderName = folder.name
      
      // Check if this folder name matches a proper sanitized name
      if (properFolderNames.has(folderName)) {
        results.kept.push(folderName)
        continue
      }

      // Try to find the speaker this folder belongs to
      const matchingSpeaker = speakers?.find(speaker => {
        // Try exact match first
        if (speaker.folder_name === folderName) return true
        
        // Try case-insensitive match
        if (speaker.name.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '-') === folderName.toLowerCase()) {
          return true
        }
        
        // Try partial match
        const speakerWords = speaker.name.toLowerCase().split(' ')
        const folderWords = folderName.toLowerCase().replace(/-/g, ' ').split(' ')
        return speakerWords.some(word => folderWords.includes(word))
      })

      if (matchingSpeaker) {
        results.mappings.push({
          oldName: folderName,
          newName: matchingSpeaker.folder_name,
          speakerName: matchingSpeaker.name
        })
      } else {
        results.duplicates.push(folderName)
      }
    }

    console.log('Cleanup analysis completed')
    console.log(`Kept folders: ${results.kept.length}`)
    console.log(`Folders to map: ${results.mappings.length}`)
    console.log(`Duplicate folders: ${results.duplicates.length}`)

    return new Response(
      JSON.stringify({ 
        success: true,
        message: `Analyzed ${existingFolders.length} folders`,
        results,
        speakers: speakers?.map(s => ({ name: s.name, folder_name: s.folder_name })),
        totalSpeakers: speakers?.length || 0
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('=== ERROR IN CLEANUP FUNCTION ===')
    console.error('Error details:', error)
    return new Response(
      JSON.stringify({ 
        error: error.message,
        details: 'Check function logs for more information'
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})