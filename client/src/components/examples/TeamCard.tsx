import TeamCard from '../TeamCard';

export default function TeamCardExample() {
  return (
    <TeamCard
      name="팀 알파"
      color="#A855F7"
      members={["김철수", "이영희", "박민수"]}
      rank={1}
    />
  );
}
