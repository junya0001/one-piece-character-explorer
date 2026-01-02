export type StatusType = 'ALIVE' | 'DEAD' | 'UNKNOWN' | 'ENGAGED';

export type CharacterStatus = {
  episodeRange: [number, number];
  status: StatusType;
  location?: string;
  ability?: string;
  killer?: string;
  tags?: string[];
};

export type AffiliationGroup = 'all' | 'succession' | 'troupe' | 'mafia' | 'hunter';

export type Character = {
  id: string;
  name: string;
  nameEn?: string;
  affiliationGroup: AffiliationGroup;
  statusByEpisode: CharacterStatus[];
};

export function getCharacterStatusAtEpisode(
  character: Character,
  episode: number
): CharacterStatus | null {
  for (const status of character.statusByEpisode) {
    const [start, end] = status.episodeRange;
    if (episode >= start && episode <= end) {
      return status;
    }
  }
  return null;
}
