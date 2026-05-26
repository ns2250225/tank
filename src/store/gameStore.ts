import { create } from 'zustand';
import * as Colyseus from 'colyseus.js';

interface GameState {
  client: Colyseus.Client | null;
  room: Colyseus.Room | null;
  nickname: string;
  setNickname: (name: string) => void;
  connect: (nickname: string) => Promise<void>;
  disconnect: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  client: null,
  room: null,
  nickname: '',
  setNickname: (name) => set({ nickname: name }),
  connect: async (nickname) => {
    try {
      const client = new Colyseus.Client('ws://localhost:3001');
      const room = await client.joinOrCreate('arena', { nickname });
      
      set({ client, room, nickname });
      
      room.onLeave(() => {
        set({ room: null });
      });
    } catch (e) {
      console.error('Failed to connect to game server', e);
      throw e;
    }
  },
  disconnect: () => {
    const { room } = get();
    if (room) {
      room.leave();
    }
    set({ room: null, client: null });
  }
}));