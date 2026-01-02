'use client';

import { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { characters } from '@/data/characters';

interface CharacterSearchProps {
  onSelectCharacter?: (characterId: string) => void;
}

export function CharacterSearch({ onSelectCharacter }: CharacterSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCharacters = useMemo(() => {
    if (!searchQuery.trim()) {
      return [];
    }

    const query = searchQuery.toLowerCase();

    return characters.filter((char) => {
      const matchesName = char.name.toLowerCase().includes(query);
      const matchesNameEn = char.nameEn?.toLowerCase().includes(query);

      return matchesName || matchesNameEn;
    }).slice(0, 20);
  }, [searchQuery]);

  const groupColors: Record<string, string> = {
    hunter: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    troupe: 'bg-red-500/10 text-red-500 border-red-500/20',
    succession: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    mafia: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
    all: 'bg-green-500/10 text-green-500 border-green-500/20',
  };

  const groupLabels: Record<string, string> = {
    hunter: 'ハンター',
    troupe: '幻影旅団',
    succession: '王位継承戦',
    mafia: 'マフィア',
    all: 'その他',
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="キャラクター名で検索..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 pr-10 h-12 text-base bg-background/50 backdrop-blur-sm border-cyan-500/20 focus:border-cyan-500/50"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {searchQuery && (
        <div className="mt-4 space-y-2">
          {filteredCharacters.length === 0 ? (
            <div className="text-center py-8 text-cyan-100/60">
              検索結果が見つかりませんでした
            </div>
          ) : (
            <>
              <div className="text-sm text-cyan-100/60 mb-3">
                {filteredCharacters.length}件の結果
              </div>
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {filteredCharacters.map((character) => (
                  <Card
                    key={character.id}
                    className="cursor-pointer hover:bg-accent/50 transition-colors bg-background/50 backdrop-blur-sm border-cyan-500/20"
                    onClick={() => {
                      onSelectCharacter?.(character.id);
                      setSearchQuery('');
                    }}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <h3 className="font-bold text-lg text-cyan-50">{character.name}</h3>
                            <Badge
                              variant="outline"
                              className={groupColors[character.affiliationGroup] || ''}
                            >
                              {groupLabels[character.affiliationGroup] || character.affiliationGroup}
                            </Badge>
                          </div>
                          {character.nameEn && (
                            <p className="text-sm text-cyan-100/60 mb-1">
                              {character.nameEn}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
