import type { Server, Namespace } from 'socket.io';

let io: Server | Namespace | null = null;

export function registerSocket(server: Server | Namespace) {
  io = server;
}

export function emitAlert(event: string, payload: unknown) {
  if (io) {
    io.emit(event, payload);
  }
}

export function getSocket() {
  if (!io) {
    throw new Error('Socket server not initialized');
  }
  return io;
}
