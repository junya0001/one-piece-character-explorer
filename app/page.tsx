'use client';

import { useState, useRef, useEffect } from 'react';
import { characters } from '@/data/characters';
import { CharacterCard } from '@/components/character-card';
import { EpisodeSlider } from '@/components/episode-slider';
import { AffiliationTabs } from '@/components/affiliation-tabs';
import { CharacterSearch } from '@/components/character-search';
import { AffiliationGroup } from '@/types/character';
import { BookMarked } from 'lucide-react';

export default function Home() {
  const [currentEpisode, setCurrentEpisode] = useState(350);
  const [activeTab, setActiveTab] = useState<AffiliationGroup>('all');
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(null);
  const characterRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const filteredCharacters = characters.filter((character) => {
    if (activeTab === 'all') return true;
    return character.affiliationGroup === activeTab;
  });

  useEffect(() => {
    if (selectedCharacterId && characterRefs.current[selectedCharacterId]) {
      const element = characterRefs.current[selectedCharacterId];
      const yOffset = -100;
      const y = element!.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({ top: y, behavior: 'smooth' });

      element!.classList.add('ring-2', 'ring-cyan-400', 'ring-offset-2', 'ring-offset-black');
      setTimeout(() => {
        element!.classList.remove('ring-2', 'ring-cyan-400', 'ring-offset-2', 'ring-offset-black');
      }, 2000);

      setSelectedCharacterId(null);
    }
  }, [selectedCharacterId]);

  const handleSelectCharacter = (characterId: string) => {
    const character = characters.find((c) => c.id === characterId);
    if (character) {
      setActiveTab(character.affiliationGroup);
      setTimeout(() => {
        setSelectedCharacterId(characterId);
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-neutral-900">
      <div className="max-w-7xl mx-auto px-4 py-6 pb-40 sm:px-6">
        <header className="mb-8 text-center space-y-3">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookMarked className="w-8 h-8 text-cyan-400" />
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-cyan-50">
              HUNTER×HUNTER
            </h1>
          </div>
          <p className="text-lg text-cyan-100/80">
            キャラクター時系列図鑑
          </p>
          <p className="text-sm text-cyan-200/60">
            王位継承戦編（340話〜400話）
          </p>
        </header>

        <div className="mb-8">
          <CharacterSearch onSelectCharacter={handleSelectCharacter} />
        </div>

        <AffiliationTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCharacters.map((character) => (
            <div
              key={character.id}
              ref={(el) => {
                characterRefs.current[character.id] = el;
              }}
              className="transition-all duration-300"
            >
              <CharacterCard
                character={character}
                episode={currentEpisode}
              />
            </div>
          ))}
        </div>

        {filteredCharacters.filter(c =>
          c.statusByEpisode.some(s =>
            currentEpisode >= s.episodeRange[0] &&
            currentEpisode <= s.episodeRange[1]
          )
        ).length === 0 && (
          <div className="text-center py-12 text-cyan-100/60">
            この話数では表示できるキャラクターがいません
          </div>
        )}
      </div>

      <EpisodeSlider
        episode={currentEpisode}
        onEpisodeChange={setCurrentEpisode}
      />
    </div>
  );
}
