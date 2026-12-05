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

export type Tool = 'docker' | 'kubernetes' | 'helm';

export type FlowNode = {
  id: string;
  /** Comando que se muestra al hacer clic. Si falta, el nodo es una fase con `to` */
  cmd?: string;
  label: string;
  /** Texto del cuadro cuando no hay comando */
  sub?: string;
  /** Fase: página o ancla del mapa detallado */
  to?: string;
  summary?: string;
  tool?: Tool;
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
