import ScoreBoard from '../ScoreBoard';

export default function ScoreBoardExample() {
  const teams = [
    { id: '1', name: 'A', color: '#A855F7', members: ['배수현_a1b', '배수현_c2d'] },
    { id: '2', name: 'B', color: '#06B6D4', members: ['배수현_e3f', '배수현_g4h'] },
    { id: '3', name: 'C', color: '#F59E0B', members: ['배수현_i5j', '배수현_k6l'] },
  ];

  const scores = [
    { teamId: '1', game1: 45, game2: 52, game3: 48 },
    { teamId: '2', game1: 52, game2: 48, game3: 55 },
    { teamId: '3', game1: 38, game2: 41, game3: 39 },
  ];

  return <ScoreBoard teams={teams} scores={scores} />;
}
