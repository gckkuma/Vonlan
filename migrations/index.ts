import * as migration_20261231_054636_initial from './20261231_054636_initial';

export const migrations = [
  {
    up: migration_20261231_054636_initial.up,
    down: migration_20261231_054636_initial.down,
    name: '20261231_054636_initial'
  },
];
