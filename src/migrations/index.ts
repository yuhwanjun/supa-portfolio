import * as migration_20261202_114042_initial from './20261202_114042_initial';

export const migrations = [
  {
    up: migration_20261202_114042_initial.up,
    down: migration_20261202_114042_initial.down,
    name: '20261202_114042_initial'
  },
];
