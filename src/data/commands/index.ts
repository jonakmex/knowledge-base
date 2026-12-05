import type {Cmd} from '../types';
import {dockerCommands} from './docker';
import {kubernetesCommands} from './kubernetes';
import {helmCommands} from './helm';

const all: Cmd[] = [...dockerCommands, ...kubernetesCommands, ...helmCommands];

export const commands: Record<string, Cmd> = Object.fromEntries(all.map((c) => [c.id, c]));

export function getCommand(id: string): Cmd {
  const c = commands[id];
  if (!c) throw new Error(`Comando desconocido: ${id}`);
  return c;
}
