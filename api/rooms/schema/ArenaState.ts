import { Schema, type, MapSchema } from '@colyseus/schema';

export class Player extends Schema {
  @type('string') id: string;
  @type('string') nickname: string;
  @type('number') x: number;
  @type('number') y: number;
  @type('number') rotation: number;
  @type('number') hp: number;
  @type('number') maxHp: number;
  @type('number') level: number;
  @type('number') exp: number;
  @type('number') kills: number;
  
  constructor(id: string, nickname: string, x: number, y: number) {
    super();
    this.id = id;
    this.nickname = nickname;
    this.x = x;
    this.y = y;
    this.rotation = 0;
    this.hp = 100;
    this.maxHp = 100;
    this.level = 1;
    this.exp = 0;
    this.kills = 0;
  }
}

export class Resource extends Schema {
  @type('string') id: string;
  @type('number') x: number;
  @type('number') y: number;
  @type('number') value: number;
  
  constructor(id: string, x: number, y: number, value: number) {
    super();
    this.id = id;
    this.x = x;
    this.y = y;
    this.value = value;
  }
}

export class ArenaState extends Schema {
  @type({ map: Player }) players = new MapSchema<Player>();
  @type({ map: Resource }) resources = new MapSchema<Resource>();
}
