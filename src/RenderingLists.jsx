// How to generate a list of items from an array
const people = [
  'Creola Katherine Johnson: mathematician',
  'Mario José Molina-Pasquel Henríquez: chemist',
  'Mohammad Abdus Salam: physicist',
  'Percy Lavon Julian: chemist',
  'Subrahmanyan Chandrasekhar: astrophysicist',
];
export function List() {
  const lisItems = people.map((person) => <li>{person}</li>);
  return <ul>{lisItems}</ul>;
}
