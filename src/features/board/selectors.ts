/**
 * Seletores do quadro — ETAPA 2 (sua)
 * ------------------------------------------------------------------
 * STUBS. Estas são as assinaturas que a UI chama hoje (nomes da spec §7.4).
 * Enquanto não forem implementadas, devolvem valores vazios e o quadro aparece
 * vazio. Requisitos completos: docs/etapa-2-requisitos.md.
 *
 * Você é livre para mudar o desenho (ex.: fábricas `makeSelect…`), desde que
 * ajuste os call sites listados no documento de requisitos.
 */
import type { RootState } from '@/store';
import type { Card, ColumnId } from './types';

export interface ColumnCount {
  /** Cards na coluna, ignorando a busca. */
  total: number;
  /** Cards visíveis com a busca atual (igual a `total` sem busca). */
  filtered: number;
}

const EMPTY_CARDS: Card[] = [];
const EMPTY_COUNTS: Record<ColumnId, ColumnCount> = {
  todo: { total: 0, filtered: 0 },
  doing: { total: 0, filtered: 0 },
  done: { total: 0, filtered: 0 },
};

/** Cards da coluna, na ordem, ignorando a busca. */
export const selectColumnCards = (_state: RootState, _columnId: ColumnId): Card[] => {
  const column = _state.board.columns[_columnId];
  if (!column) return EMPTY_CARDS;
  const cards = column.reduce((acc: Card[], id) => {
    const card = _state.board.cards[id];
    if (card) acc.push(card);
    return acc;
  }, []);
  return cards;
};

/** Cards da coluna que correspondem à busca (sem acento e sem caixa), na ordem. */
export const selectFilteredColumnCards = (_state: RootState, _columnId: ColumnId): Card[] => {
  const column = _state.board.columns[_columnId];
  if (!column) return EMPTY_CARDS;
  return selectColumnCards(_state, _columnId);
};

/** Total e filtrado por coluna. */
export const selectColumnCounts = (_state: RootState): Record<ColumnId, ColumnCount> => {
  if (!_state.board.columns) return EMPTY_COUNTS;

  return {
    todo: {
      total: selectColumnCards(_state, 'todo').length,
      filtered: selectFilteredColumnCards(_state, 'todo').length,
    },
    doing: {
      total: selectColumnCards(_state, 'doing').length,
      filtered: selectFilteredColumnCards(_state, 'doing').length,
    },
    done: {
      total: selectColumnCards(_state, 'done').length,
      filtered: selectFilteredColumnCards(_state, 'done').length,
    },
  };
};

/** true quando há termo de busca (ignorando espaços). */
export const selectIsFiltering = (_state: RootState): boolean => {
  const searchTerm = _state.filter.query.trim();
  return !!searchTerm;
};

export const selectCardById = (_state: RootState, _id: string): Card | undefined =>
  _state.board.cards[_id];
