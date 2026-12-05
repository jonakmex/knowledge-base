export type Part = {
  /** Pieza del comando, tal cual aparece */
  token: string;
  /** Qué hace o qué significa */
  meaning: string;
  /** true si el valor cambia según el caso (nombres, puertos, namespaces...) */
  variable?: boolean;
};

export type Cmd = {
  id: string;
  /** Nombre corto para el cuadro del mapa (máx. ~17 caracteres) */
  short: string;
  title: string;
  /** Texto breve; admite `código` en línea */
  description: string;
  command: string;
  language?: string;
  parts: Part[];
  /** Página y ancla donde vive el comando, p. ej. /docker/imagenes#docker-build */
  page: string;
};

export type FlowNode = {
  id: string;
  cmd: string;
  label: string;
  col: number;
  row: number;
  optional?: boolean;
};

export type FlowEdge = {from: string; to: string; label?: string};

export type Flow = {
  id: string;
  cols: number;
  rows: number;
  nodes: FlowNode[];
  edges: FlowEdge[];
};
