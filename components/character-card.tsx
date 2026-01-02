'use client';

import { Character, getCharacterStatusAtEpisode } from '@/types/character';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Zap, Skull } from 'lucide-react';

interface CharacterCardProps {
  character: Character;
  episode: number;
}

export function CharacterCard({ character, episode }: CharacterCardProps) {
  const status = getCharacterStatusAtEpisode(character, episode);

  if (!status) {
    return null;
  }

  const getStatusColor = () => {
    if (status.tags?.includes('復活')) return 'bg-zinc-900/80 border-emerald-500/50 shadow-emerald-500/20';
    if (status.status === 'DEAD') return 'bg-zinc-900/80 border-red-500/50 shadow-red-500/20';
    if (status.status === 'ENGAGED') return 'bg-zinc-900/80 border-orange-500/50 shadow-orange-500/20';
    if (status.tags?.includes('警護中')) return 'bg-zinc-900/80 border-cyan-500/50 shadow-cyan-500/20';
    return 'bg-zinc-900/60 border-zinc-700/50';
  };

  const getStatusBadgeColor = () => {
    if (status.tags?.includes('復活')) return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50';
    if (status.status === 'DEAD') return 'bg-red-500/20 text-red-300 border-red-500/50';
    if (status.status === 'ENGAGED') return 'bg-orange-500/20 text-orange-300 border-orange-500/50';
    if (status.tags?.includes('警護中')) return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50';
    return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50';
  };

  const getStatusText = () => {
    if (status.tags?.includes('復活')) return '死亡→復活';
    const statusMap: Record<string, string> = {
      'ALIVE': '生存',
      'DEAD': '死亡',
      'UNKNOWN': '不明',
      'ENGAGED': '交戦中'
    };
    return statusMap[status.status] || status.status;
  };

  return (
    <Card className={`transition-all duration-300 hover:shadow-xl border-2 ${getStatusColor()}`}>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center justify-between">
          <span className="text-cyan-50">{character.name}</span>
          {status.status === 'DEAD' && status.tags?.some(tag => tag.includes('復活')) && (
            <Skull className="w-5 h-5 text-red-400" />
          )}
        </CardTitle>
        {character.nameEn && (
          <p className="text-xs text-cyan-100/50">{character.nameEn}</p>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <div className={`font-semibold text-sm px-3 py-1.5 rounded-md border inline-block ${getStatusBadgeColor()}`}>
            {getStatusText()}
          </div>

          {status.location && (
            <div className="flex items-start gap-2 text-sm text-cyan-100/70">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-cyan-400" />
              <span>{status.location}</span>
            </div>
          )}

          {status.ability && (
            <div className="flex items-start gap-2 text-sm text-cyan-100/70">
              <Zap className="w-4 h-4 mt-0.5 flex-shrink-0 text-cyan-400" />
              <span>{status.ability}</span>
            </div>
          )}
        </div>

        {status.tags && status.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {status.tags.map((tag, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs bg-zinc-800/60 text-cyan-200/80 border-zinc-700/50 border">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
