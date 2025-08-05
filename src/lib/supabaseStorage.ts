import { supabase } from "@/integrations/supabase/client";

export const uploadFile = async (
  file: File,
  bucket: string,
  folder?: string
): Promise<{ url: string; fileName: string }> => {
  // Generate unique filename
  const fileExt = file.name.split('.').pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
  const filePath = folder ? `${folder}/${fileName}` : fileName;

  // Upload file to Supabase storage
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(filePath, file);

  if (error) {
    throw new Error(`Upload failed: ${error.message}`);
  }

  // Get public URL
  const { data: urlData } = supabase.storage
    .from(bucket)
    .getPublicUrl(data.path);

  return {
    url: urlData.publicUrl,
    fileName: file.name
  };
};

export const createSpeakerFolder = async (folderName: string): Promise<boolean> => {
  try {
    const { error } = await supabase.functions.invoke('create-speaker-folder', {
      body: { folderName }
    });
    
    return !error;
  } catch (error) {
    console.error('Failed to create speaker folder:', error);
    return false;
  }
};

export const sanitizeFolderName = (name: string): string => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .trim();
};

export const getFileSize = (file: File): number => {
  return Number((file.size / (1024 * 1024)).toFixed(2));
};

export const validatePDFFile = (file: File): boolean => {
  return file.type === 'application/pdf' && file.size <= 50 * 1024 * 1024; // 50MB limit
};

export const validateAudioFile = (file: File): boolean => {
  const allowedTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg'];
  return allowedTypes.includes(file.type) && file.size <= 100 * 1024 * 1024; // 100MB limit
};