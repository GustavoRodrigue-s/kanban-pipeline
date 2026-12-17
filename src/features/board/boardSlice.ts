/**
 * boardSlice — ETAPA 1 (sua): TDD invertido
 * ------------------------------------------------------------------
 * Aqui estão só os TIPOS e as ASSINATURAS das actions. Os corpos estão vazios.
 * A especificação é a suíte em tests/unit/boardSlice.test.ts: implemente até
 * ficar verde, SEM alterar os testes.
 *
 * A UI já despacha estas actions — o quadro "ganha vida" quando você terminar.
 *
 * Regras (spec §2.2 e §7.3):
 *  - cardAdded: gera id (crypto.randomUUID) e datas no `prepare`; aplica trim no
 *    título; insere no TOPO da coluna.
 *  - cardUpdated: aplica `changes` e atualiza `updatedAt` (createdAt não muda).
 *  - cardDeleted: remove e guarda { card, index } em `lastDeleted`.
 *  - cardDeleteUndone: restaura `lastDeleted` na posição original.
 *  - cardMoved: `toIndex` é a posição FINAL do card na coluna de destino
 *    (mesma semântica do arrayMove). Mesma coluna = reordenação.
 *  - boardHydrated: substitui o estado (vem da persistência).
 *
 * Pode trocar o formato interno (ex.: createEntityAdapter) desde que os testes
 * continuem verdes e as assinaturas abaixo se mantenham — a UI depende delas.
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { BoardState, Card, CardChanges, CardDraft, ColumnId } from './types';

export const initialBoardState: BoardState = {
  cards: {},
  columns: { todo: [], doing: [], done: [] },
};

export const boardSlice = createSlice({
  name: 'board',
  initialState: initialBoardState,
  reducers: {
    cardAdded: {
      reducer(_state, _action: PayloadAction<Card>) {
        _state.cards[_action.payload.id] = _action.payload;

        const column = _state.columns[_action.payload.columnId];
        column.unshift(_action.payload.id);
      },
      prepare(_draft: CardDraft): { payload: Card } {
        // TODO(Etapa 1): gerar id, datas e aplicar trim
        const newCard: Card = {
          id: crypto.randomUUID(),
          title: _draft.title.trim(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          columnId: _draft.columnId,
          description: _draft.description ?? '',
        };

        return { payload: newCard };
      },
    },
    cardUpdated(_state, _action: PayloadAction<{ id: string; changes: CardChanges }>) {
      // TODO(Etapa 1)
      const { id, changes } = _action.payload;
      const card = _state.cards[id];
      if (card) {
        _state.cards[id] = { ...card, ...changes, updatedAt: new Date().toISOString() };
      }
    },
    cardDeleted(_state, _action: PayloadAction<{ id: string }>) {
      // TODO(Etapa 1)
      const { id } = _action.payload;
      const card = _state.cards[id];
      if (card) {
        const column = _state.columns[card.columnId];
        const index = column.indexOf(id);
        if (index !== -1) {
          column.splice(index, 1);
        }
        delete _state.cards[id];
        _state.lastDeleted = { card, index };
      }
    },
    cardDeleteUndone(_state) {
      // TODO(Etapa 1)
      if (_state.lastDeleted) {
        const card = _state.lastDeleted.card;
        const cardIndex = _state.lastDeleted.index;
        const column = _state.columns[card.columnId];
        const index = column.indexOf(card.id);
        if (index === -1) {
          _state.cards[card.id] = card;
          column.splice(cardIndex, 0, card.id);
          delete _state.lastDeleted;
        }
      }
    },
    cardMoved(_state, _action: PayloadAction<{ id: string; toColumn: ColumnId; toIndex: number }>) {
      // TODO(Etapa 1)
      const { id, toColumn, toIndex } = _action.payload;
      const card = _state.cards[id];
      if (card) {
        const fromColumn = _state.columns[card.columnId];
        const fromIndex = fromColumn.indexOf(id);
        if (fromIndex !== -1) {
          fromColumn.splice(fromIndex, 1);
        }
        const targetColumn = _state.columns[toColumn];
        targetColumn.splice(toIndex, 0, id);
        _state.cards[id] = { ...card, columnId: toColumn, updatedAt: new Date().toISOString() };
      }
    },
    boardHydrated(_state, _action: PayloadAction<BoardState>) {
      // TODO(Etapa 1)
      _state.cards = _action.payload.cards;
      _state.columns = _action.payload.columns;
      _state.lastDeleted = _action.payload.lastDeleted;
    },
  },
});

export const { cardAdded, cardUpdated, cardDeleted, cardDeleteUndone, cardMoved, boardHydrated } =
  boardSlice.actions;
export const boardReducer = boardSlice.reducer;
