import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import {getCommand} from '@site/src/data/commands';
import type {Flow, FlowNode, Tool} from '@site/src/data/types';
import CommandView from '../CommandView';
import {inline} from '../inline';
import styles from './styles.module.css';

const W = 136;
const H = 76;
const GX = 52;
const GY = 56;
const PAD = 10;

const TOOL_LABEL: Record<Tool, string> = {docker: 'Docker', kubernetes: 'Kubernetes', helm: 'Helm'};

const pos = (n: FlowNode) => ({x: PAD + n.col * (W + GX), y: PAD + n.row * (H + GY)});

function route(a: FlowNode, b: FlowNode) {
  const pa = pos(a);
  const pb = pos(b);
  if (a.row === b.row) {
    const x1 = pa.x + W;
    const x2 = pb.x;
    const y = pa.y + H / 2;
    return {d: `M${x1} ${y} L${x2} ${y}`, lx: (x1 + x2) / 2, ly: y - 6, anchor: 'middle' as const};
  }
  if (a.col === b.col) {
    const x = pa.x + W / 2;
    return {d: `M${x} ${pa.y + H} L${x} ${pb.y}`, lx: x + 8, ly: (pa.y + H + pb.y) / 2 + 4, anchor: 'start' as const};
  }
  const x1 = pa.x + W / 2;
  const y1 = pa.y + H;
  const y2 = pb.y + H / 2;
  const x2 = pb.x;
  return {d: `M${x1} ${y1} L${x1} ${y2} L${x2} ${y2}`, lx: (x1 + x2) / 2, ly: y2 - 6, anchor: 'middle' as const};
}

export default function ProcessMap({flow}: {flow: Flow}): React.JSX.Element {
  const [selected, setSelected] = useState<string | null>(null);
  const width = PAD * 2 + flow.cols * W + (flow.cols - 1) * GX;
  const height = PAD * 2 + flow.rows * H + (flow.rows - 1) * GY;
  const byId = Object.fromEntries(flow.nodes.map((n) => [n.id, n]));
  const current = flow.nodes.find((n) => n.id === selected);
  const tools = Array.from(new Set(flow.nodes.map((n) => n.tool).filter(Boolean))) as Tool[];

  return (
    <div className={styles.wrapper}>
      <div className={styles.scroll}>
        <div className={styles.map} style={{width, height}}>
          <svg width={width} height={height} className={styles.svg} aria-hidden="true">
            <defs>
              <marker id={`arrow-${flow.id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" className={styles.arrowHead} />
              </marker>
            </defs>
            {flow.edges.map((e, i) => {
              const r = route(byId[e.from], byId[e.to]);
              return (
                <g key={i}>
                  <path d={r.d} className={styles.edge} markerEnd={`url(#arrow-${flow.id})`} />
                  {e.label && (
                    <text x={r.lx} y={r.ly} textAnchor={r.anchor} className={styles.edgeLabel}>
                      {e.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
          {flow.nodes.map((n) => {
            const p = pos(n);
            const cmd = n.cmd ? getCommand(n.cmd) : undefined;
            const cls = [
              styles.node,
              n.optional ? styles.optional : '',
              n.tool ? styles[n.tool] : '',
              selected === n.id ? styles.active : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <button
                key={n.id}
                type="button"
                className={cls}
                style={{left: p.x, top: p.y, width: W, height: H}}
                aria-pressed={selected === n.id}
                onClick={() => setSelected(selected === n.id ? null : n.id)}>
                <span className={styles.label}>{n.label}</span>
                {cmd ? <code className={styles.short}>{cmd.short}</code> : <span className={styles.sub}>{n.sub}</span>}
              </button>
            );
          })}
        </div>
      </div>
      {tools.length > 0 && (
        <p className={styles.legend}>
          {tools.map((t) => (
            <span key={t} className={`${styles.chip} ${styles[t]}`}>
              {TOOL_LABEL[t]}
            </span>
          ))}
        </p>
      )}
      <p className={styles.hint}>
        Haz clic en un paso para ver el detalle. Los cuadros punteados son pasos opcionales.
      </p>
      {current && (
        <div className={styles.panel}>
          {current.cmd ? (
            <>
              <div className={styles.panelHeader}>
                <code>{getCommand(current.cmd).short}</code>
                <Link to={getCommand(current.cmd).page}>Ver en la página →</Link>
              </div>
              <CommandView id={current.cmd} showTitle />
            </>
          ) : (
            <>
              <div className={styles.panelHeader}>
                <strong>{current.label}</strong>
                {current.to && <Link to={current.to}>Ver el mapa detallado →</Link>}
              </div>
              <p>{inline(current.summary ?? '')}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
