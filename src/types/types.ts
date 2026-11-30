export enum StorageName {
  Players = 'players',
  Winners = 'winners',
  Prizes = 'prizes',
  WheelColor = 'wheel_color',
  SpinDuration = 'spin_duration',
}

export interface Player {
  id: string;
  name: string;
}

export interface Winner extends Player {
  prize: string;
}