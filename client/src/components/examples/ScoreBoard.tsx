import ScoreBoard from '../ScoreBoard';

export default function ScoreBoardExample() {
  const teams = [
    { id: '1', name: '팀 알파', color: '#A855F7', members: ['김철수', '이영희'] },
    { id: '2', name: '팀 베타', color: '#06B6D4', members: ['박민수', '정수진'] },
    { id: '3', name: '팀 감마', color: '#F59E0B', members: ['최영수', '한지민'] },
  ];

  const scores = [
    { teamId: '1', game1: 6, game2: 5, game3: 6 },
    { teamId: '2', game1: 5, game2: 6, game3: 5 },
    { teamId: '3', game1: 4, game2: 4, game3: 4 },
  ];

  return <ScoreBoard teams={teams} scores={scores} />;
}
