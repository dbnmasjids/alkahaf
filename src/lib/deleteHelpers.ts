import { supabase } from "@/integrations/supabase/client";

export const deleteFileFromStorage = async (bucket: string, filePath: string) => {
  const { error } = await supabase.storage
    .from(bucket)
    .remove([filePath]);
  
  if (error) {
    throw new Error(`Failed to delete file: ${error.message}`);
  }
};

export const deleteWelfareProject = async (id: string, imageUrl?: string) => {
  // Delete from database
  const { error } = await supabase
    .from('welfare_projects')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(`Failed to delete project: ${error.message}`);
  }

  // Delete image from storage if exists
  if (imageUrl) {
    try {
      const path = imageUrl.split('/').pop();
      if (path) {
        await deleteFileFromStorage('posters', path);
      }
    } catch (storageError) {
      console.warn('Failed to delete image:', storageError);
    }
  }
};

export const deleteArticle = async (id: string, pdfUrl: string) => {
  // Delete from database
  const { error } = await supabase
    .from('articles')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(`Failed to delete article: ${error.message}`);
  }

  // Delete PDF from storage
  try {
    const path = pdfUrl.split('/').pop();
    if (path) {
      await deleteFileFromStorage('articles', path);
    }
  } catch (storageError) {
    console.warn('Failed to delete PDF:', storageError);
  }
};

export const deletePublication = async (id: string, pdfUrl: string) => {
  // Delete from database
  const { error } = await supabase
    .from('publications')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(`Failed to delete publication: ${error.message}`);
  }

  // Delete PDF from storage
  try {
    const path = pdfUrl.split('/').pop();
    if (path) {
      await deleteFileFromStorage('ebooks', path);
    }
  } catch (storageError) {
    console.warn('Failed to delete PDF:', storageError);
  }
};

export const deleteAudioTrack = async (id: string, audioUrl: string) => {
  // Delete from database
  const { error } = await supabase
    .from('audio_tracks')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(`Failed to delete audio track: ${error.message}`);
  }

  // Delete audio from storage
  try {
    const path = audioUrl.split('/').pop();
    if (path) {
      await deleteFileFromStorage('audios', path);
    }
  } catch (storageError) {
    console.warn('Failed to delete audio file:', storageError);
  }
};

export const deleteNotice = async (id: string, posterUrl: string) => {
  // Delete from database
  const { error } = await supabase
    .from('notices')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(`Failed to delete notice: ${error.message}`);
  }

  // Delete poster from storage if it's a Supabase URL
  try {
    if (posterUrl.includes('supabase.co')) {
      const path = posterUrl.split('/').pop();
      if (path) {
        await deleteFileFromStorage('posters', path);
      }
    }
  } catch (storageError) {
    console.warn('Failed to delete poster:', storageError);
  }
};