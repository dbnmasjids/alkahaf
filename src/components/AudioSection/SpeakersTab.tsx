import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Card, CardContent } from "@/components/ui/card";

interface Speaker {
  id: string;
  name: string;
  specialty: string;
  initials: string;
  color: string;
  folder_name: string;
  is_active: boolean;
  tracks?: number;
  image?: string;
}

interface SpeakersTabProps {
  onSpeakerClick: (speaker: Speaker) => void;
  speakerImage?: string;
}

const getBorderColor = (color: string): string => {
  const colorMap: { [key: string]: string } = {
    blue: 'border-blue-500',
    green: 'border-green-500',
    purple: 'border-purple-500',
    orange: 'border-orange-500',
    red: 'border-red-500',
    teal: 'border-teal-500',
    indigo: 'border-indigo-500',
    pink: 'border-pink-500',
    cyan: 'border-cyan-500',
    amber: 'border-amber-500',
    emerald: 'border-emerald-500',
    violet: 'border-violet-500',
    rose: 'border-rose-500',
    sky: 'border-sky-500',
    lime: 'border-lime-500',
    fuchsia: 'border-fuchsia-500',
    slate: 'border-slate-500',
    stone: 'border-stone-500',
  };
  return colorMap[color] || 'border-gray-500';
};

const getBackgroundColor = (color: string): string => {
  const colorMap: { [key: string]: string } = {
    blue: 'bg-blue-50',
    green: 'bg-green-50',
    purple: 'bg-purple-50',
    orange: 'bg-orange-50',
    red: 'bg-red-50',
    teal: 'bg-teal-50',
    indigo: 'bg-indigo-50',
    pink: 'bg-pink-50',
    cyan: 'bg-cyan-50',
    amber: 'bg-amber-50',
    emerald: 'bg-emerald-50',
    violet: 'bg-violet-50',
    rose: 'bg-rose-50',
    sky: 'bg-sky-50',
    lime: 'bg-lime-50',
    fuchsia: 'bg-fuchsia-50',
    slate: 'bg-slate-50',
    stone: 'bg-stone-50',
  };
  return colorMap[color] || 'bg-gray-50';
};

const getOverlayColor = (color: string): string => {
  const colorMap: { [key: string]: string } = {
    blue: 'bg-blue-200/80',
    green: 'bg-green-200/80',
    purple: 'bg-purple-200/80',
    orange: 'bg-orange-200/80',
    red: 'bg-red-200/80',
    teal: 'bg-teal-200/80',
    indigo: 'bg-indigo-200/80',
    pink: 'bg-pink-200/80',
    cyan: 'bg-cyan-200/80',
    amber: 'bg-amber-200/80',
    emerald: 'bg-emerald-200/80',
    violet: 'bg-violet-200/80',
    rose: 'bg-rose-200/80',
    sky: 'bg-sky-200/80',
    lime: 'bg-lime-200/80',
    fuchsia: 'bg-fuchsia-200/80',
    slate: 'bg-slate-200/80',
    stone: 'bg-stone-200/80',
  };
  return colorMap[color] || 'bg-gray-200/80';
};

const getGradientColor = (color: string): string => {
  const colorMap: { [key: string]: string } = {
    blue: 'from-blue-600 to-blue-700',
    green: 'from-green-600 to-green-700',
    purple: 'from-purple-600 to-purple-700',
    orange: 'from-orange-600 to-orange-700',
    red: 'from-red-600 to-red-700',
    teal: 'from-teal-600 to-teal-700',
    indigo: 'from-indigo-600 to-indigo-700',
    pink: 'from-pink-600 to-pink-700',
    cyan: 'from-cyan-600 to-cyan-700',
    amber: 'from-amber-600 to-amber-700',
    emerald: 'from-emerald-600 to-emerald-700',
    violet: 'from-violet-600 to-violet-700',
    rose: 'from-rose-600 to-rose-700',
    sky: 'from-sky-600 to-sky-700',
    lime: 'from-lime-600 to-lime-700',
    fuchsia: 'from-fuchsia-600 to-fuchsia-700',
    slate: 'from-slate-600 to-slate-700',
    stone: 'from-stone-600 to-stone-700',
  };
  return colorMap[color] || 'from-gray-600 to-gray-700';
};

const SpeakersTab: React.FC<SpeakersTabProps> = ({ onSpeakerClick, speakerImage }) => {
  const [speakers, setSpeakers] = useState<Speaker[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSpeakersWithTrackCounts();
  }, []);

  const loadSpeakersWithTrackCounts = async () => {
    try {
      setIsLoading(true);
      
      // Get speakers from database
      const { data: speakersData, error: speakersError } = await supabase
        .from('speakers')
        .select('*')
        .eq('is_active', true)
        .order('name');

      if (speakersError) {
        console.error('Error loading speakers:', speakersError);
        toast.error('Failed to load speakers');
        return;
      }

      // Get track counts for each speaker
      const speakersWithCounts = await Promise.all(
        (speakersData || []).map(async (speaker) => {
          const { count } = await supabase
            .from('audio_tracks')
            .select('*', { count: 'exact', head: true })
            .eq('speaker', speaker.name);

          return {
            ...speaker,
            tracks: count || 0,
            image: speakerImage
          };
        })
      );

      setSpeakers(speakersWithCounts);
    } catch (error) {
      console.error('Error loading speakers with track counts:', error);
      toast.error('Failed to load speakers');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-card rounded-lg p-6 animate-pulse">
            <div className="w-16 h-16 bg-muted rounded-full mx-auto mb-4"></div>
            <div className="h-4 bg-muted rounded w-3/4 mx-auto mb-2"></div>
            <div className="h-3 bg-muted rounded w-1/2 mx-auto mb-2"></div>
            <div className="h-3 bg-muted rounded w-1/4 mx-auto"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {speakers.map((speaker) => (
        <Card 
          key={speaker.id} 
          className={`group hover:shadow-hover transition-all duration-300 cursor-pointer border-[3px] ${getBorderColor(speaker.color)} ${getBackgroundColor(speaker.color)} hover:border-primary/30 relative overflow-hidden`}
          onClick={() => onSpeakerClick(speaker)}
        >
          {speaker.image && (
            <div className="absolute inset-0">
              <img 
                src={speaker.image} 
                alt={speaker.name}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 ${getOverlayColor(speaker.color)}`} />
            </div>
          )}
          <CardContent className="p-4 relative z-10">
            <div className={`flex items-center justify-center w-12 h-12 bg-gradient-to-br ${getGradientColor(speaker.color)} rounded-lg mb-3 text-white font-bold text-sm shadow-md ring-2 ring-white/20`}>
              {speaker.initials}
            </div>
            <h3 className="font-semibold text-foreground mb-1 text-sm font-poppins">{speaker.name}</h3>
            <p className="text-xs text-muted-foreground mb-2 font-poppins">{speaker.specialty || 'Islamic Scholar'}</p>
            <p className="text-xs text-muted-foreground font-poppins">{speaker.tracks || 0} tracks</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default SpeakersTab;