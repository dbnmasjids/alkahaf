-- Fix the folder path for the first audio track
UPDATE audio_tracks 
SET audio_file_url = 'https://pmgwhsdwctqkgyxdacro.supabase.co/storage/v1/object/public/audios/Moulana Ismail Bhayat/240119-huququl-ibad-rights-of-people-by-ml-ismail-bhayat.mp3'
WHERE id = '292b101f-264b-454c-b2a1-eaeb65ab4aa6';