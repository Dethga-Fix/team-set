import Team from '../src/Team';

class Character {
  constructor(name) {
    this.name = name;
  }
}

test('should add character to team', () => {
  const team = new Team();
  const character = new Character('Лучник');
  team.add(character);
  expect(team.toArray()).toContain(character);
});

test('should throw error when adding duplicate character', () => {
  const team = new Team();
  const character = new Character('Лучник');
  team.add(character);
  expect(() => team.add(character)).toThrow('Character already exists in the team');
});

test('should add multiple characters with addAll', () => {
  const team = new Team();
  const char1 = new Character('Лучник');
  const char2 = new Character('Маг');
  team.addAll(char1, char2);
  expect(team.toArray()).toEqual([char1, char2]);
});

test('should not add duplicates with addAll', () => {
  const team = new Team();
  const char1 = new Character('Лучник');
  team.add(char1);
  team.addAll(char1, new Character('Маг'));
  expect(team.toArray().length).toBe(2);
});

test('toArray should return array from Set', () => {
  const team = new Team();
  const char1 = new Character('Лучник');
  team.add(char1);
  expect(Array.isArray(team.toArray())).toBe(true);
});