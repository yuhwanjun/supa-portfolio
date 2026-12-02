import * as migration_20261202_114042_initial from './20261202_114042_initial';
import * as migration_20261202_124704_burger_menu from './20261202_124704_burger_menu';

export const migrations = [
  {
    up: migration_20261202_114042_initial.up,
    down: migration_20261202_114042_initial.down,
    name: '20261202_114042_initial',
  },
  {
    up: migration_20261202_124704_burger_menu.up,
    down: migration_20261202_124704_burger_menu.down,
    name: '20261202_124704_burger_menu'
  },
];
