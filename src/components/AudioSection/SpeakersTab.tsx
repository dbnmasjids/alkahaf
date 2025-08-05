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
    blue: 'border-slate-400',
    green: 'border-stone-400',
    purple: 'border-neutral-400',
    orange: 'border-slate-400',
    red: 'border-stone-400',
    teal: 'border-neutral-400',
    indigo: 'border-slate-400',
    pink: 'border-stone-400',
    cyan: 'border-neutral-400',
    amber: 'border-slate-400',
    emerald: 'border-stone-400',
    violet: 'border-neutral-400',
    rose: 'border-slate-400',
    sky: 'border-stone-400',
    lime: 'border-neutral-400',
    fuchsia: 'border-slate-400',
    slate: 'border-stone-400',
    stone: 'border-neutral-400',
  };
  return colorMap[color] || 'border-slate-400';
};

const getBackgroundColor = (color: string): string => {
  const colorMap: { [key: string]: string } = {
    blue: 'bg-slate-50/80',
    green: 'bg-stone-50/80',
    purple: 'bg-neutral-50/80',
    orange: 'bg-slate-50/80',
    red: 'bg-stone-50/80',
    teal: 'bg-neutral-50/80',
    indigo: 'bg-slate-50/80',
    pink: 'bg-stone-50/80',
    cyan: 'bg-neutral-50/80',
    amber: 'bg-slate-50/80',
    emerald: 'bg-stone-50/80',
    violet: 'bg-neutral-50/80',
    rose: 'bg-slate-50/80',
    sky: 'bg-stone-50/80',
    lime: 'bg-neutral-50/80',
    fuchsia: 'bg-slate-50/80',
    slate: 'bg-stone-50/80',
    stone: 'bg-neutral-50/80',
  };
  return colorMap[color] || 'bg-slate-50/80';
};

const getOverlayColor = (color: string): string => {
  const colorMap: { [key: string]: string } = {
    blue: 'bg-slate-200/70',
    green: 'bg-stone-200/70',
    purple: 'bg-neutral-200/70',
    orange: 'bg-slate-200/70',
    red: 'bg-stone-200/70',
    teal: 'bg-neutral-200/70',
    indigo: 'bg-slate-200/70',
    pink: 'bg-stone-200/70',
    cyan: 'bg-neutral-200/70',
    amber: 'bg-slate-200/70',
    emerald: 'bg-stone-200/70',
    violet: 'bg-neutral-200/70',
    rose: 'bg-slate-200/70',
    sky: 'bg-stone-200/70',
    lime: 'bg-neutral-200/70',
    fuchsia: 'bg-slate-200/70',
    slate: 'bg-stone-200/70',
    stone: 'bg-neutral-200/70',
  };
  return colorMap[color] || 'bg-slate-200/70';
};

const getGradientColor = (color: string): string => {
  const colorMap: { [key: string]: string } = {
    blue: 'from-slate-500 to-slate-600',
    green: 'from-stone-500 to-stone-600',
    purple: 'from-neutral-500 to-neutral-600',
    orange: 'from-slate-500 to-slate-600',
    red: 'from-stone-500 to-stone-600',
    teal: 'from-neutral-500 to-neutral-600',
    indigo: 'from-slate-500 to-slate-600',
    pink: 'from-stone-500 to-stone-600',
    cyan: 'from-neutral-500 to-neutral-600',
    amber: 'from-slate-500 to-slate-600',
    emerald: 'from-stone-500 to-stone-600',
    violet: 'from-neutral-500 to-neutral-600',
    rose: 'from-slate-500 to-slate-600',
    sky: 'from-stone-500 to-stone-600',
    lime: 'from-neutral-500 to-neutral-600',
    fuchsia: 'from-slate-500 to-slate-600',
    slate: 'from-stone-500 to-stone-600',
    stone: 'from-neutral-500 to-neutral-600',
  };
  return colorMap[color] || 'from-slate-500 to-slate-600';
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
          className={`group hover:shadow-hover transition-all duration-300 cursor-pointer border-2 ${getBorderColor(speaker.color)} ${getBackgroundColor(speaker.color)} hover:border-primary/30 relative overflow-hidden`}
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