import GameRankings from '../GameRankings';

export default function GameRankingsExample() {
  const teams = [
    { id: '1', name: 'A', color: '#A855F7', members: ['배수현_a1b'] },
    { id: '2', name: 'B', color: '#06B6D4', members: ['배수현_e3f'] },
    { id: '3', name: 'C', color: '#F59E0B', members: ['배수현_i5j'] },
  ];

  const scores = [
    { teamId: '1', game1: 45, game2: 52, game3: 48 },
    { teamId: '2', game1: 52, game2: 48, game3: 55 },
    { teamId: '3', game1: 38, game2: 41, game3: 39 },
  ];

  return <GameRankings teams={teams} scores={scores} />;
}
