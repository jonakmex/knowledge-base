import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import {getCommand} from '@site/src/data/commands';
import {inline} from '../inline';
import styles from './styles.module.css';

type Props = {id: string; showTitle?: boolean; hideDescription?: boolean};

/** Descripción, bloque copiable y, justo debajo, el desglose pieza por pieza. */
export default function CommandView({id, showTitle = false, hideDescription = false}: Props): React.JSX.Element {
  const cmd = getCommand(id);
  const hasVariable = cmd.parts.some((p) => p.variable);
  return (
    <div className={styles.view}>
      {showTitle && <h4 className={styles.title}>{cmd.title}</h4>}
      {!hideDescription && <p>{inline(cmd.description)}</p>}
      <CodeBlock language={cmd.language ?? 'bash'}>{cmd.command}</CodeBlock>
      <div className={styles.anatomy}>
        <div className={styles.anatomyTitle}>Desglose del comando</div>
        <table>
          <thead>
            <tr>
              <th>Pieza</th>
              <th>Qué significa</th>
            </tr>
          </thead>
          <tbody>
            {cmd.parts.map((p, i) => (
              <tr key={i} className={p.variable ? styles.variable : undefined}>
                <td>
                  <code>{p.token}</code>
                </td>
                <td>{inline(p.meaning)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {hasVariable && (
          <p className={styles.legend}>
            <span className={styles.swatch} /> Resaltado: valor que cambia según tu caso.
          </p>
        )}
      </div>
    </div>
  );
}
