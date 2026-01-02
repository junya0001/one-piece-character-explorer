'use client';

import { Slider } from '@/components/ui/slider';
import { BookOpen } from 'lucide-react';

interface EpisodeSliderProps {
  episode: number;
  onEpisodeChange: (episode: number) => void;
  min?: number;
  max?: number;
}

export function EpisodeSlider({
  episode,
  onEpisodeChange,
  min = 340,
  max = 400,
}: EpisodeSliderProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-zinc-950/95 backdrop-blur-sm border-t border-cyan-500/30 shadow-[0_-4px_20px_rgba(6,182,212,0.15)] z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              <span className="text-sm font-medium text-cyan-100">話数</span>
            </div>
            <div className="text-2xl font-bold text-cyan-400">
              {episode}
              <span className="text-sm font-normal text-cyan-200/60 ml-1">話</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-cyan-200/60 w-8 text-right">{min}</span>
            <Slider
              value={[episode]}
              onValueChange={(values) => onEpisodeChange(values[0])}
              min={min}
              max={max}
              step={1}
              className="flex-1"
            />
            <span className="text-xs text-cyan-200/60 w-8">{max}</span>
          </div>

          <div className="text-xs text-center text-cyan-200/60">
            王位継承戦編
          </div>
        </div>
      </div>
    </div>
  );
}
