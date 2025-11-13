import TeamCard from '../TeamCard';

export default function TeamCardExample() {
  return (
    <TeamCard
      name="A"
      color="#A855F7"
      members={["배수현_a1b", "배수현_c2d", "배수현_e3f"]}
      rank={1}
    />
  );
}
