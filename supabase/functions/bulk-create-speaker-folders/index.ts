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
    console.log('=== BULK CREATE SPEAKER FOLDERS FUNCTION STARTED ===')
    
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    console.log('Supabase client created successfully')

    console.log('Starting bulk speaker folder creation...')

    // Get all speakers from speakers table
    const { data: speakers, error: speakersError } = await supabaseClient
      .from('speakers')
      .select('*')
      .eq('is_active', true)
      .order('name')

    if (speakersError) {
      throw new Error(`Failed to fetch speakers: ${speakersError.message}`)
    }

    // Get all unique speakers from audio_tracks
    const { data: audioTracks, error: audioError } = await supabaseClient
      .from('audio_tracks')
      .select('speaker')

    if (audioError) {
      throw new Error(`Failed to fetch audio tracks: ${audioError.message}`)
    }

    // Get unique speakers from audio tracks
    const audioSpeakers = [...new Set(audioTracks?.map(track => track.speaker) || [])]
    
    // Find speakers in audio_tracks that aren't in speakers table
    const existingSpeakerNames = speakers?.map(s => s.name) || []
    const missingSpeakers = audioSpeakers.filter(speaker => 
      !existingSpeakerNames.includes(speaker)
    )

    console.log(`Found ${speakers?.length || 0} speakers in speakers table`)
    console.log(`Found ${audioSpeakers.length} unique speakers in audio tracks`)
    console.log(`Missing speakers to add: ${missingSpeakers.length}`)

    // Add missing speakers to speakers table
    const newSpeakers = []
    for (const speakerName of missingSpeakers) {
      const sanitizedName = speakerName
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim()

      const initials = speakerName
        .split(' ')
        .map(word => word.charAt(0).toUpperCase())
        .join('')
        .substring(0, 3)

      const { data: newSpeaker, error: insertError } = await supabaseClient
        .from('speakers')
        .insert({
          name: speakerName,
          specialty: 'Speaker',
          initials,
          color: 'blue',
          folder_name: sanitizedName,
          is_active: true
        })
        .select()
        .single()

      if (insertError) {
        console.error(`Failed to insert speaker ${speakerName}:`, insertError)
      } else {
        newSpeakers.push(newSpeaker)
        console.log(`Added new speaker: ${speakerName}`)
      }
    }

    // Get updated list of all speakers
    const { data: allSpeakers, error: allSpeakersError } = await supabaseClient
      .from('speakers')
      .select('*')
      .eq('is_active', true)

    if (allSpeakersError) {
      throw new Error(`Failed to fetch updated speakers: ${allSpeakersError.message}`)
    }

    // Create folders for all speakers
    const results = {
      created: [],
      errors: [],
      skipped: []
    }

    const placeholderContent = new Uint8Array([])

    for (const speaker of allSpeakers || []) {
      try {
        console.log(`Creating folder for: ${speaker.name} (${speaker.folder_name})`)
        
        // Create folder by uploading a placeholder file
        const { data, error } = await supabaseClient.storage
          .from('audios')
          .upload(`${speaker.folder_name}/.placeholder`, placeholderContent, {
            contentType: 'text/plain',
            upsert: false // Don't overwrite existing files
          })

        if (error) {
          if (error.message.includes('already exists')) {
            results.skipped.push({
              speaker: speaker.name,
              folderName: speaker.folder_name,
              reason: 'Folder already exists'
            })
          } else {
            results.errors.push({
              speaker: speaker.name,
              folderName: speaker.folder_name,
              error: error.message
            })
          }
        } else {
          results.created.push({
            speaker: speaker.name,
            folderName: speaker.folder_name,
            data
          })
        }
      } catch (error) {
        results.errors.push({
          speaker: speaker.name,
          folderName: speaker.folder_name,
          error: error.message
        })
      }
    }

    console.log('Bulk folder creation completed')
    console.log(`Created: ${results.created.length}`)
    console.log(`Skipped: ${results.skipped.length}`)
    console.log(`Errors: ${results.errors.length}`)

    return new Response(
      JSON.stringify({ 
        success: true,
        message: `Processed ${allSpeakers?.length || 0} speakers`,
        newSpeakersAdded: newSpeakers.length,
        folderResults: results,
        summary: {
          totalSpeakers: allSpeakers?.length || 0,
          foldersCreated: results.created.length,
          foldersSkipped: results.skipped.length,
          errors: results.errors.length
        }
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('=== ERROR IN BULK CREATE FUNCTION ===')
    console.error('Error details:', error)
    console.error('Error message:', error.message)
    console.error('Error stack:', error.stack)
    return new Response(
      JSON.stringify({ 
        error: error.message,
        details: 'Check function logs for more information'
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})